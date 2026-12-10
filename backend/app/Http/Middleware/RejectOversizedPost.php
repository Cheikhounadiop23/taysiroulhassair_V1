<?php

// Composant du pipeline HTTP RejectOversizedPost. Décide si et avec quelles garanties la requête poursuit son
// chemin vers le contrôleur.

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RejectOversizedPost
{
    // Point d’entrée appelé par Laravel. Les premières vérifications établissent si le traitement peut
    // avancer dans le contexte courant.
    public function handle(Request $request, Closure $next): Response
    {
        $maximum = $this->maximumFor($request);
        if ($maximum === null) {
            return $next($request);
        }

        $contentLength = max(0, (int) $request->server('CONTENT_LENGTH', 0));
        if ($contentLength > $maximum || $this->measuredBodyBytes($request) > $maximum) {
            return response()->json([
                'success' => false,
                'error' => 'Requête trop volumineuse. Réduisez la taille des données envoyées.',
                'details' => (object) [],
            ], 413);
        }

        return $next($request);
    }

    // Choisit le plafond applicable à partir du type de contenu réellement annoncé.
    private function maximumFor(Request $request): ?int
    {
        if (! $request->isMethod('POST')) {
            return null;
        }

        // Matched on the route name, not the path: every submission route is
        // registered twice, under /api/v1 and under the legacy /api prefix.
        $name = (string) $request->route()?->getName();
        $pattern = '/^api\.(?:v1|legacy)\.(contacts|pre-registrations|club-joins|applications)\.store$/';
        if (preg_match($pattern, $name, $matches) !== 1) {
            return null;
        }

        $isApplicationMultipart = $matches[1] === 'applications'
            && str_contains(strtolower((string) $request->header('Content-Type')), 'multipart/form-data');

        return (int) config($isApplicationMultipart
            ? 'daara.input_limits.multipart_body_bytes'
            : 'daara.input_limits.json_body_bytes');
    }

    // Détermine la taille disponible pour le contrôle en utilisant les informations de la requête.
    private function measuredBodyBytes(Request $request): int
    {
        $contentType = strtolower((string) $request->header('Content-Type'));
        if (! str_contains($contentType, 'multipart/form-data')) {
            return strlen($request->getContent());
        }

        $parsedInputBytes = strlen(http_build_query($request->request->all()));
        $uploadedBytes = 0;
        foreach ($request->allFiles() as $fileOrFiles) {
            foreach (is_array($fileOrFiles) ? $fileOrFiles : [$fileOrFiles] as $file) {
                $uploadedBytes += max(0, (int) $file->getSize());
                $parsedInputBytes += strlen($file->getClientOriginalName()) + 1024;
            }
        }

        $rawBytes = strlen($request->getContent());

        return max($rawBytes, $parsedInputBytes + $uploadedBytes);
    }
}
