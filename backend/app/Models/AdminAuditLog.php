<?php

// Modèle Eloquent AdminAuditLog. Les attributs assignables, conversions et relations ci-dessous définissent le
// passage des colonnes SQL aux traitements PHP.

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AdminAuditLog extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'admin_id',
        'action',
        'resource_type',
        'resource_id',
        'ip_address',
        'created_at',
    ];

    // Déclare les conversions Eloquent utilisées à la lecture et à l’écriture. Les appels métier
    // manipulent ainsi les types PHP attendus pour les colonnes déclarées.
    protected function casts(): array
    {
        return [
            'admin_id' => 'integer',
            'created_at' => 'immutable_datetime',
        ];
    }
}
