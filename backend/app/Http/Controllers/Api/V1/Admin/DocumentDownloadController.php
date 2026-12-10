<?php

// Contrôleur HTTP DocumentDownloadController. Reçoit la requête Laravel et transforme le résultat des
// traitements en contrat de réponse pour le client.

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminAuditLog;
use App\Models\ApplicationFile;
use App\Models\User;
use App\Services\Documents\DocumentStorage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\HeaderUtils;
use Symfony\Component\HttpFoundation\StreamedResponse;

class DocumentDownloadController extends Controller
{
    public function __construct(private readonly DocumentStorage $documents) {}

    // Contrôle la permission et l’association dossier–pièce, puis ouvre un flux privé. La réponse force le
    // téléchargement et journalise l’accès.
    public function download(string $reference, int $fileId, Request $request): JsonResponse|StreamedResponse
    {
        $admin = $request->user();
        abort_unless($admin instanceof User, 401);

        $file = ApplicationFile::query()
            ->whereKey($fileId)
            ->whereHas('application', fn ($query) => $query->where('reference', $reference))
            ->first();

        abort_if($file === null, 404);

        if (! $admin->can_download_documents) {
            $this->audit($admin, 'download_denied', (string) $file->getKey(), $request);

            return response()->json([
                'success' => false,
                'error' => 'Accès refusé.',
                'details' => (object) [],
            ], 403);
        }

        // Ouvre le contenu après les contrôles de permission et d’appartenance, pour le transmettre en flux.
        $stream = $this->documents->readStream($file->storage_path);

        if (! is_resource($stream)) {
            $this->audit($admin, 'download_failed_missing', (string) $file->getKey(), $request);

            return $this->unavailable();
        }

        $context = hash_init('sha256');
        hash_update_stream($context, $stream);
        $actualHash = hash_final($context);
        $expectedHash = strtolower($file->sha256);

        if (! preg_match('/\A[a-f0-9]{64}\z/', $expectedHash) || ! hash_equals($expectedHash, $actualHash) || ! rewind($stream)) {
            fclose($stream);
            $this->audit($admin, 'download_failed_integrity', (string) $file->getKey(), $request);

            return $this->unavailable();
        }

        $this->audit($admin, 'download', (string) $file->getKey(), $request);

        $filename = basename(str_replace('\\', '/', $file->original_name));
        $filename = preg_replace('/[\x00-\x1F\x7F]/', '', $filename) ?? '';
        $filename = trim($filename, ' .');
        $filename = $filename !== '' ? $filename : 'document';
        $asciiFilename = preg_replace('/[^A-Za-z0-9._-]/', '_', Str::ascii($filename)) ?: 'document';
        $contentDisposition = HeaderUtils::makeDisposition('attachment', $filename, $asciiFilename);
        $mimeType = preg_match('/\A[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+\z/i', $file->mime_type) === 1
            ? $file->mime_type
            : 'application/octet-stream';

        return response()->stream(function () use ($stream): void {
            try {
                fpassthru($stream);
            } finally {
                fclose($stream);
            }
        }, 200, [
            'Content-Type' => $mimeType,
            'Content-Disposition' => $contentDisposition,
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    // Conserve la trace de l’action avec son acteur et la ressource visée. Les appels donnent le nom de
    // l’événement selon le résultat du traitement.
    private function audit(User $admin, string $action, string $fileId, Request $request): void
    {
        AdminAuditLog::query()->create([
            'admin_id' => $admin->getKey(),
            'action' => $action,
            'resource_type' => 'application_file',
            'resource_id' => $fileId,
            'ip_address' => $request->ip(),
            'created_at' => now(),
        ]);
    }

    // Construit la réponse publique commune aux cas où la pièce ne peut pas être servie.
    private function unavailable(): JsonResponse
    {
        return response()->json([
            'success' => false,
            'error' => 'Fichier indisponible.',
            'details' => (object) [],
        ], 404);
    }
}
