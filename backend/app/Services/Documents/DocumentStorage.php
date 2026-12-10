<?php

// Contrat des opérations sur les documents privés. Les appelants utilisent ces opérations sans connaître
// l’implémentation de disque sélectionnée par le conteneur.

namespace App\Services\Documents;

use Illuminate\Http\UploadedFile;

interface DocumentStorage
{
    // Orchestre le dépôt à partir de la requête validée. Construit ensuite la réponse métier attendue par
    // le formulaire appelant.
    public function store(UploadedFile $file, string $path): bool;

    public function delete(string $path): bool;

    public function exists(string $path): bool;

    /** @return resource|false */
    public function readStream(string $path): mixed;
}
