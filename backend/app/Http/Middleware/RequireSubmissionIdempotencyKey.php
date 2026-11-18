<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use JsonException;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

class RequireSubmissionIdempotencyKey
{
    private const TABLE = 'submission_idempotency_keys';

    public function handle(Request $request, Closure $next): Response
    {
        $rawKey = trim((string) $request->header('Idempotency-Key', ''));
        if ($rawKey === '') {
            return $next($request);
        }

        $key = strtolower($rawKey);
        if (strlen($rawKey) !== 36 || ! Str::isUuid($key)) {
            return $this->errorResponse('Invalid Idempotency-Key UUID.', 422);
        }

        $route = $request->route()?->uri() ?? $request->path();

        try {
            $requestHash = $this->requestHash($request);
        } catch (Throwable) {
            return $this->errorResponse('La requête ne peut pas être identifiée de façon sûre.', 400);
        }

        try {
            return $this->claimAndHandle($request, $next, $key, $requestHash, $route);
        } catch (SubmissionRolledBack $rolledBack) {
            return $rolledBack->response;
        }
    }

    private function claimAndHandle(Request $request, Closure $next, string $key, string $requestHash, string $route): Response
    {
        return DB::transaction(function () use ($request, $next, $key, $requestHash, $route): Response {
            $claimed = false;
            for ($attempt = 0; $attempt < 3; $attempt++) {
                $existing = DB::table(self::TABLE)
                    ->where('idempotency_key', $key)
                    ->where('route', $route)
                    ->lockForUpdate()
                    ->first();

                if ($existing !== null) {
                    if (Carbon::parse($existing->expires_at)->lessThanOrEqualTo(now())) {
                        DB::table(self::TABLE)->where('id', $existing->id)->delete();

                        continue;
                    }

                    return $this->replayOrConflict($existing, $requestHash);
                }

                $now = now();
                $claimed = DB::table(self::TABLE)->insertOrIgnore([
                    'idempotency_key' => $key,
                    'route' => $route,
                    'request_hash' => $requestHash,
                    'response_status' => null,
                    'response_body' => null,
                    'expires_at' => $now->copy()->addHours(24),
                    'created_at' => $now,
                    'updated_at' => $now,
                ]) === 1;

                if ($claimed) {
                    break;
                }
            }

            if (! $claimed) {
                return $this->errorResponse('Cette clé de soumission est déjà en cours de traitement.', 409, ['Retry-After' => '1']);
            }

            // Laravel renders an exception into a response before it reaches
            // this point, so a failure after the dossier was written arrives
            // as a 5xx and not as a throw. Without an explicit rollback the
            // dossier would be committed while the client, told to retry,
            // creates it a second time. The claimed key goes with it.
            $response = $next($request);
            if ($response->getStatusCode() >= 500) {
                throw new SubmissionRolledBack($response);
            }

            // A 4xx wrote nothing worth undoing, and committing keeps the
            // rate limiter's hit, which lives in the same database.
            if ($response->getStatusCode() < 200 || $response->getStatusCode() >= 300) {
                DB::table(self::TABLE)->where('idempotency_key', $key)->where('route', $route)->delete();

                return $response;
            }

            $body = $response->getContent();
            try {
                $decoded = json_decode($body, true, 512, JSON_THROW_ON_ERROR);
            } catch (JsonException) {
                throw new SubmissionRolledBack($this->errorResponse('La réponse de soumission ne peut pas être rejouée.', 500));
            }

            if (! is_array($decoded) || ! is_string($decoded['reference'] ?? null)) {
                throw new SubmissionRolledBack($this->errorResponse('La réponse de soumission ne peut pas être rejouée.', 500));
            }

            $replayBody = json_encode(['reference' => $decoded['reference']], JSON_THROW_ON_ERROR);
            DB::table(self::TABLE)->where('idempotency_key', $key)->where('route', $route)->update([
                'response_status' => $response->getStatusCode(),
                'response_body' => $replayBody,
                'updated_at' => now(),
            ]);

            return $response;
        }, 3);
    }

    /** @param array<string, mixed> $headers */
    private function errorResponse(string $message, int $status, array $headers = []): Response
    {
        return response()->json([
            'success' => false,
            'error' => $message,
            'details' => (object) [],
        ], $status, $headers);
    }

    private function replayOrConflict(object $existing, string $requestHash): Response
    {
        if (! hash_equals((string) $existing->request_hash, $requestHash)) {
            return $this->errorResponse('Cette clé de soumission a déjà été utilisée avec un contenu différent.', 409);
        }

        if (! is_string($existing->response_body) || ! is_numeric($existing->response_status)) {
            return $this->errorResponse('Cette clé de soumission est déjà en cours de traitement.', 409, ['Retry-After' => '1']);
        }

        return response($existing->response_body, (int) $existing->response_status)
            ->header('Content-Type', 'application/json');
    }

    private function requestHash(Request $request): string
    {
        $canonical = json_encode([
            'method' => $request->method(),
            'route' => $request->route()?->uri() ?? $request->path(),
            'data' => $this->normalize($request->all()),
        ], JSON_THROW_ON_ERROR | JSON_INVALID_UTF8_SUBSTITUTE | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        $applicationKey = (string) config('app.key');

        return hash_hmac('sha256', $canonical, $applicationKey);
    }

    private function normalize(mixed $value): mixed
    {
        if ($value instanceof UploadedFile) {
            $path = $value->getRealPath();
            $sha256 = is_string($path) ? hash_file('sha256', $path) : false;

            return [
                'upload' => true,
                'name' => $value->getClientOriginalName(),
                'mime' => $value->getMimeType(),
                'size' => $value->getSize(),
                'sha256' => is_string($sha256) ? $sha256 : null,
                'error' => $value->getError(),
            ];
        }

        if (is_array($value)) {
            if (! array_is_list($value)) {
                ksort($value);
            }

            foreach ($value as $key => $item) {
                $value[$key] = $this->normalize($item);
            }
        }

        return $value;
    }
}
