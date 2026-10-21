<?php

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

    protected function casts(): array
    {
        return [
            'dossier_id' => 'integer',
            'sent_at' => 'immutable_datetime',
        ];
    }
}
