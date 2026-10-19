<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    use HasFactory;

    protected $fillable = ['reference', 'prenom', 'nom', 'email', 'telephone', 'objet', 'message', 'consent', 'consent_at', 'consent_version', 'payload'];

    protected function casts(): array
    {
        return ['consent' => 'boolean', 'consent_at' => 'immutable_datetime', 'payload' => 'array'];
    }
}
