<?php

namespace App\Services;

use App\Jobs\SendSubmissionEmail;
use App\Models\Application;
use App\Models\Contact;
use App\Models\PreRegistration;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use InvalidArgumentException;

class SubmissionNotificationDispatcher
{
    public function dispatch(string $notificationType, Model $submission): void
    {
        $dossierType = match (true) {
            $submission instanceof Contact => 'contact',
            $submission instanceof PreRegistration => 'pre_registration',
            $submission instanceof Application => 'application',
            default => throw new InvalidArgumentException('Type de dossier non pris en charge.'),
        };

        DB::transaction(function () use ($notificationType, $dossierType, $submission): void {
            $created = DB::table('submission_notification_intents')->insertOrIgnore([
                'dossier_type' => $dossierType,
                'dossier_id' => $submission->getKey(),
                'notification_type' => $notificationType,
                'state' => 'pending',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            if ($created === 1) {
                SendSubmissionEmail::dispatch($notificationType, (int) $submission->getKey())->afterCommit();
            }
        });
    }
}
