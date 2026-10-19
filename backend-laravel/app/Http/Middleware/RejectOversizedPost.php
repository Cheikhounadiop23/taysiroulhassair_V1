<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RejectOversizedPost
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->isMethod('POST') && $request->is('api/v1/applications')) {
            $contentLength = (int) $request->server('CONTENT_LENGTH', 0);
            $maximum = $this->bytes((string) ini_get('post_max_size'));

            if ($maximum > 0 && $contentLength > $maximum) {
                return response()->json([
                    'success' => false,
                    'error' => 'Requête trop volumineuse. Réduisez la taille totale des pièces jointes.',
                    'details' => (object) [],
                ], 413);
            }
        }

        return $next($request);
    }

    private function bytes(string $value): int
    {
        $value = trim($value);
        if ($value === '' || $value === '0') {
            return 0;
        }

        $number = (float) $value;
        $unit = strtolower(substr($value, -1));

        return (int) ($number * match ($unit) {
            'g' => 1024 ** 3,
            'm' => 1024 ** 2,
            'k' => 1024,
            default => 1,
        });
    }
}
