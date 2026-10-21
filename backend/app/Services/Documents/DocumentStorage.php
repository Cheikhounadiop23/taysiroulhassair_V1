<?php

namespace App\Services\Documents;

use Illuminate\Http\UploadedFile;

interface DocumentStorage
{
    public function store(UploadedFile $file, string $path): bool;

    public function delete(string $path): bool;

    public function exists(string $path): bool;

    /** @return resource|false */
    public function readStream(string $path): mixed;
}
