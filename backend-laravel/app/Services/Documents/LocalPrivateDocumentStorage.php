<?php

namespace App\Services\Documents;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class LocalPrivateDocumentStorage implements DocumentStorage
{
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
}
