<?php

// Modèle Eloquent Contact. Les attributs assignables, conversions et relations ci-dessous définissent le passage
// des colonnes SQL aux traitements PHP.

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    use HasFactory;

    protected $fillable = ['reference', 'prenom', 'nom', 'email', 'telephone', 'objet', 'message', 'consent', 'consent_at', 'consent_version', 'payload'];

    // Déclare les conversions Eloquent utilisées à la lecture et à l’écriture. Les appels métier
    // manipulent ainsi les types PHP attendus pour les colonnes déclarées.
    protected function casts(): array
    {
        return ['consent' => 'boolean', 'consent_at' => 'immutable_datetime', 'payload' => 'array'];
    }
}
