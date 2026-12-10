<?php

// Sérialisation des données de dossier pour l’API admin. Fixe la projection publique du modèle interne pour
// ce niveau de détail.

namespace App\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Arr;

/** @property array<string, mixed> $resource */
class SubmissionDetailResource extends JsonResource
{
    private const FIELDS = [
        'reference', 'type', 'createdAt', 'status', 'statusHistory', 'parcours', 'prenom', 'nom', 'email', 'telephone', 'rgpdChecked',
        'adminNote', 'motivation', 'dateNaissance', 'genre', 'nationalite', 'paysResidence', 'telephoneParent', 'campus',
        'diplome', 'anneeDiplome', 'programmesSelectionnes', 'niveauxSelectionnes', 'sources', 'files', 'sourcePage',
        'fullName', 'programme', 'internat', 'niveauEtudes', 'objet', 'message', 'consent', 'club', 'whatsapp',
        'anneeEtudes', 'motivations', 'competences', 'pays', 'profile', 'ville', 'source', 'sujet',
        'urgence', 'contactPref', 'prog', 'rentree', 'niveau',
    ];

    // Projette les champs selon le contrat JSON consommé par l’administration.
    public function toArray(Request $request): array
    {
        return Arr::only($this->resource, self::FIELDS);
    }
}
