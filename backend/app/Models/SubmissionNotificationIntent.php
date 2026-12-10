<?php

// Modèle Eloquent SubmissionNotificationIntent. Les attributs assignables, conversions et relations ci-dessous
// définissent le passage des colonnes SQL aux traitements PHP.

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SubmissionNotificationIntent extends Model
{
    public const STATE_PENDING = 'pending';

    public const STATE_SENT = 'sent';

    public const STATE_FAILED = 'failed';

    protected $fillable = [
        'dossier_type',
        'dossier_id',
        'notification_type',
        'state',
        'sent_at',
    ];

    // Déclare les conversions Eloquent utilisées à la lecture et à l’écriture. Les appels métier
    // manipulent ainsi les types PHP attendus pour les colonnes déclarées.
    protected function casts(): array
    {
        return [
            'dossier_id' => 'integer',
            'sent_at' => 'immutable_datetime',
        ];
    }
}
