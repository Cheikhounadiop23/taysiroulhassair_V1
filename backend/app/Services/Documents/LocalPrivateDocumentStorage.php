<?php

// Adaptateur du disque privé Laravel. Transforme un fichier reçu en contenu stocké et permet aux appels
// autorisés d’ouvrir ou retirer ce contenu.

namespace App\Services\Documents;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use League\Flysystem\UnableToReadFile;
use RuntimeException;

class LocalPrivateDocumentStorage implements DocumentStorage
{
    // Orchestre le dépôt à partir de la requête validée. Construit ensuite la réponse métier attendue par
    // le formulaire appelant.
    public function store(UploadedFile $file, string $path): bool
    {
        $realPath = $file->getRealPath();
        if ($realPath === false) {
            throw new RuntimeException('Le fichier temporaire est indisponible.');
        }

        $stream = fopen($realPath, 'rb');
        if (! is_resource($stream)) {
            throw new RuntimeException('Le flux temporaire du fichier est indisponible.');
        }

        try {
            return Storage::disk('private')->writeStream($path, $stream);
        } finally {
            fclose($stream);
        }
    }

    public function delete(string $path): bool
    {
        return Storage::disk('private')->delete($path);
    }

    public function exists(string $path): bool
    {
        return Storage::disk('private')->exists($path);
    }

    /** @return resource|false */
    public function readStream(string $path): mixed
    {
        if (
            $path === ''
            || str_starts_with($path, '/')
            || str_contains($path, '\\')
            || preg_match('/(?:^|\/)\.{1,2}(?:\/|$)|[\x00-\x1F\x7F]/', $path) === 1
        ) {
            return false;
        }

        $disk = Storage::disk('private');
        $root = realpath($disk->path(''));
        $resolvedPath = realpath($disk->path($path));

        if ($root === false || $resolvedPath === false || ! is_file($resolvedPath) || ! is_readable($resolvedPath)) {
            return false;
        }

        $rootPrefix = rtrim($root, DIRECTORY_SEPARATOR).DIRECTORY_SEPARATOR;
        $comparisonRoot = DIRECTORY_SEPARATOR === '\\' ? strtolower($rootPrefix) : $rootPrefix;
        $comparisonPath = DIRECTORY_SEPARATOR === '\\' ? strtolower($resolvedPath) : $resolvedPath;

        if (! str_starts_with($comparisonPath, $comparisonRoot)) {
            return false;
        }

        try {
            return $disk->readStream($path);
        } catch (UnableToReadFile) {
            return false;
        }
    }
}
