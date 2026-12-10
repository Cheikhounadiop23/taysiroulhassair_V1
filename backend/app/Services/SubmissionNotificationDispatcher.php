<?php

// Composant métier SubmissionNotificationDispatcher. Les points d’entrée ci-dessous relient les données
// validées aux opérations persistantes nécessaires à ce traitement.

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
    // Déduit le type métier, réserve une seule intention par dossier et type de courriel, puis programme le job
    // après validation de la transaction.
    public function dispatch(string $notificationType, Model $submission): void
    {
        $dossierType = match (true) {
            $submission instanceof Contact => 'contact',
            $submission instanceof PreRegistration => 'pre_registration',
            $submission instanceof Application => 'application',
            default => throw new InvalidArgumentException('Type de dossier non pris en charge.'),
        };

        // Regroupe les opérations SQL de ce bloc. Les effets externes, comme le disque et le SMTP, suivent leurs
        // propres règles de reprise.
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
