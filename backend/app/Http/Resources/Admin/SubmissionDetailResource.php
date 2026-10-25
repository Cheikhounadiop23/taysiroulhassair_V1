<?php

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

    public function toArray(Request $request): array
    {
        return Arr::only($this->resource, self::FIELDS);
    }
}
