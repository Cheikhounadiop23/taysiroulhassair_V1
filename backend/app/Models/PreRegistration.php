<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PreRegistration extends Model
{
    use HasFactory;

    protected $fillable = ['reference', 'source_page', 'full_name', 'prenom', 'nom', 'email', 'telephone', 'programme', 'campus', 'internat', 'niveau_etudes', 'consent', 'consent_at', 'consent_version', 'payload'];

    protected function casts(): array
    {
        return ['consent' => 'boolean', 'consent_at' => 'immutable_datetime', 'payload' => 'array'];
    }
}
