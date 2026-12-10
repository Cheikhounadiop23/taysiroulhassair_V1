<?php

// Sérialisation des données de dossier pour l’API admin. Fixe la projection publique du modèle interne pour
// ce niveau de détail.

namespace App\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @property array<string, mixed> $resource */
class SubmissionSummaryResource extends JsonResource
{
    // Projette les champs selon le contrat JSON consommé par l’administration.
    public function toArray(Request $request): array
    {
        return [
            'reference' => $this->resource['reference'],
            'type' => $this->resource['type'],
            'createdAt' => $this->resource['created_at'],
            'status' => $this->resource['status'],
            'title' => mb_substr((string) $this->resource['title'], 0, 100),
        ];
    }
}
