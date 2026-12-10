<?php

// Modèle Eloquent ClubJoin. Les attributs assignables, conversions et relations ci-dessous définissent le
// passage des colonnes SQL aux traitements PHP.

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ClubJoin extends Model
{
    use HasFactory;

    protected $fillable = ['reference', 'club', 'prenom', 'nom', 'email', 'whatsapp', 'annee_etudes', 'campus', 'motivations', 'competences', 'consent', 'consent_at', 'consent_version', 'payload'];

    // Déclare les conversions Eloquent utilisées à la lecture et à l’écriture. Les appels métier
    // manipulent ainsi les types PHP attendus pour les colonnes déclarées.
    protected function casts(): array
    {
        return ['motivations' => 'array', 'consent' => 'boolean', 'consent_at' => 'immutable_datetime', 'payload' => 'array'];
    }
}
