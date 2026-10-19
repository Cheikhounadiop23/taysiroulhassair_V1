<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ClubJoin extends Model
{
    use HasFactory;

    protected $fillable = ['reference', 'club', 'prenom', 'nom', 'email', 'whatsapp', 'annee_etudes', 'campus', 'motivations', 'competences', 'consent', 'consent_at', 'consent_version', 'payload'];

    protected function casts(): array
    {
        return ['motivations' => 'array', 'consent' => 'boolean', 'consent_at' => 'immutable_datetime', 'payload' => 'array'];
    }
}
