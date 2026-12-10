<?php

// Traitement asynchrone des notifications. À partir du type et de l’identifiant transmis par la file, relit le
// dossier, arbitre l’intention persistée et effectue l’envoi.

namespace App\Jobs;

use App\Models\Application;
use App\Models\Contact;
use App\Models\PreRegistration;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Mail\Message;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use RuntimeException;
use Throwable;

class SendSubmissionEmail implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    // Le worker borne les tentatives et espace les reprises après les premiers échecs.
    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [60, 300];

    public function __construct(
        public string $kind,
        public int $submissionId,
    ) {}

    // Traite une tentative en verrouillant le dossier et l’intention. L’état enregistré après l’appel
    // SMTP contrôle le comportement des reprises.
    public function handle(): void
    {
        $missingSubmission = false;
        $failure = null;

        // Le verrou du dossier précède celui de l’intention. Il empêche une suppression du dossier
        // pendant la tentative. Une intention déjà marquée sent court-circuite un deuxième envoi.
        DB::transaction(function () use (&$missingSubmission, &$failure): void {
            $submission = $this->findSubmission(lockForUpdate: true);
            if ($submission === null) {
                $missingSubmission = true;

                return;
            }

            // Un ancien job peut arriver sans intention créée par le dispatcher. La contrainte
            // d’unicité laisse l’intention existante en place et le job la relit sous verrou.
            $dossierType = $this->dossierType($submission);
            DB::table('submission_notification_intents')->insertOrIgnore([
                'dossier_type' => $dossierType,
                'dossier_id' => $this->submissionId,
                'notification_type' => $this->kind,
                'state' => 'pending',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $intent = DB::table('submission_notification_intents')
                ->where('dossier_type', $dossierType)
                ->where('dossier_id', $this->submissionId)
                ->where('notification_type', $this->kind)
                ->lockForUpdate()
                ->first();

            if ($intent === null || $intent->state === 'sent') {
                return;
            }

            $details = $this->messageDetails($submission);

            // Les échecs sont enregistrés avant de relancer l’exception hors de la transaction.
            // Ainsi, le worker peut réessayer et l’état failed reste visible en base entre les essais.
            try {
                $this->assertMailConfiguration($details['recipient'], $details['administrator']);
            } catch (Throwable $exception) {
                $this->markNotificationFailed($dossierType);
                $failure = $exception;

                return;
            }

            // La transaction reste ouverte pendant SMTP. Une interruption après acceptation
            // du courriel et avant le commit peut laisser l’issue de livraison incertaine.
            try {
                Mail::send($details['view'], $details['data'], function (Message $message) use ($details): void {
                    $message->to($details['recipient'], $details['recipient_name'])
                        ->subject($details['subject']);
                });
            } catch (Throwable) {
                $this->markNotificationFailed($dossierType);
                $failure = new RuntimeException('Échec de livraison du courriel via SMTP.');

                return;
            }

            DB::table('submission_notification_intents')
                ->where('dossier_type', $dossierType)
                ->where('dossier_id', $this->submissionId)
                ->where('notification_type', $this->kind)
                ->update([
                    'state' => 'sent',
                    'sent_at' => now(),
                    'updated_at' => now(),
                ]);
        }, attempts: 3);

        if ($missingSubmission) {
            Log::warning('email.submission_missing', [
                'kind' => $this->kind,
                'submission_id' => $this->submissionId,
            ]);
            $this->delete();

            return;
        }

        if ($failure !== null) {
            throw $failure;
        }
    }

    // Le worker appelle cette méthode lorsque le job échoue définitivement. La trace reprend
    // les identifiants utiles au diagnostic sans reproduire le corps ni le destinataire du courriel.
    public function failed(Throwable $exception): void
    {
        $context = [
            'kind' => $this->kind,
            'submission_id' => $this->submissionId,
            'exception_class' => $exception::class,
        ];

        try {
            $reference = $this->findSubmission()?->getAttribute('reference');
            if (is_string($reference) && $reference !== '') {
                $context['reference'] = $reference;
            }
        } catch (Throwable) {
            // Keep the failure log safe and useful if the database is unavailable.
        }

        Log::error('email.delivery_failed', $context);
    }

    // Retrouve le modèle correspondant à la notification et peut verrouiller sa ligne si le traitement
    // l’exige.
    private function findSubmission(bool $lockForUpdate = false): ?Model
    {
        $query = match ($this->kind) {
            'contact-admin' => Contact::query(),
            'pre-registration-admin', 'pre-registration-confirmation' => PreRegistration::query(),
            'application-admin', 'application-confirmation' => Application::query(),
            default => throw new RuntimeException('Type de notification inconnu.'),
        };

        if ($lockForUpdate) {
            $query->lockForUpdate();
        }

        return $query->find($this->submissionId);
    }

    // Convertit le modèle Eloquent en discriminant persistant utilisé dans les intentions.
    private function dossierType(Model $submission): string
    {
        return match (true) {
            $submission instanceof Contact => 'contact',
            $submission instanceof PreRegistration => 'pre_registration',
            $submission instanceof Application => 'application',
            default => throw new RuntimeException('Type de notification inconnu.'),
        };
    }

    // Reporte l’échec sur l’intention correspondante tout en préservant le résultat d’un envoi déjà
    // marqué comme réussi.
    private function markNotificationFailed(string $dossierType): void
    {
        DB::table('submission_notification_intents')
            ->where('dossier_type', $dossierType)
            ->where('dossier_id', $this->submissionId)
            ->where('notification_type', $this->kind)
            ->update([
                'state' => 'failed',
                'updated_at' => now(),
            ]);
    }

    /**
     * @return array{
     *     recipient: string,
     *     recipient_name: string,
     *     view: string,
     *     subject: string,
     *     data: array<string, mixed>,
     *     administrator: bool
     * }
     */
    private function messageDetails(Model $submission): array
    {
        if ($submission instanceof Contact && $this->kind === 'contact-admin') {
            return [
                'recipient' => (string) config('daara.admin_notification_email'),
                'recipient_name' => 'Admin Daara',
                'view' => 'emails.contact-admin',
                'subject' => 'Nouveau message de contact : '.$submission->reference,
                'data' => [
                    'reference' => $submission->reference,
                    'prenom' => $submission->prenom,
                    'nom' => $submission->nom,
                    'email' => $submission->email,
                    'objet' => $submission->objet,
                    'message' => $submission->message,
                ],
                'administrator' => true,
            ];
        }

        if ($submission instanceof PreRegistration
            && in_array($this->kind, ['pre-registration-admin', 'pre-registration-confirmation'], true)) {
            $administrator = $this->kind === 'pre-registration-admin';

            return [
                'recipient' => $administrator ? (string) config('daara.admin_notification_email') : $submission->email,
                'recipient_name' => $administrator ? 'Admin Daara' : ($submission->prenom ?: 'Candidat'),
                'view' => $administrator ? 'emails.pre-registration-admin' : 'emails.candidate-confirmation',
                'subject' => $administrator
                    ? 'Nouvelle préinscription reçue : '.$submission->reference
                    : 'Confirmation de votre candidature - Daara Taysiroul Hassir',
                'data' => $administrator
                    ? [
                        'reference' => $submission->reference,
                        'fullName' => $submission->full_name,
                        'prenom' => $submission->prenom,
                        'nom' => $submission->nom,
                        'email' => $submission->email,
                        'programme' => $submission->programme,
                    ]
                    : ['reference' => $submission->reference, 'prenom' => $submission->prenom],
                'administrator' => $administrator,
            ];
        }

        if ($submission instanceof Application
            && in_array($this->kind, ['application-admin', 'application-confirmation'], true)) {
            $administrator = $this->kind === 'application-admin';

            return [
                'recipient' => $administrator ? (string) config('daara.admin_notification_email') : $submission->email,
                'recipient_name' => $administrator ? 'Admin Daara' : ($submission->prenom ?: 'Candidat'),
                'view' => $administrator ? 'emails.application-admin' : 'emails.candidate-confirmation',
                'subject' => $administrator
                    ? 'Nouvelle candidature reçue : '.$submission->reference
                    : 'Confirmation de votre candidature - Daara Taysiroul Hassir',
                'data' => $administrator
                    ? [
                        'reference' => $submission->reference,
                        'prenom' => $submission->prenom,
                        'nom' => $submission->nom,
                        'parcours' => $submission->parcours,
                        'file_count' => $submission->files()->count(),
                    ]
                    : ['reference' => $submission->reference, 'prenom' => $submission->prenom],
                'administrator' => $administrator,
            ];
        }

        throw new RuntimeException('Le type de notification ne correspond pas à la soumission.');
    }

    // Vérifie le destinataire et les paramètres attendus pour le transport Brevo avant de remettre le message au
    // mailer.
    private function assertMailConfiguration(string $recipient, bool $administrator): void
    {
        $smtp = (array) config('mail.mailers.smtp', []);
        $host = trim((string) ($smtp['host'] ?? ''));
        $port = filter_var($smtp['port'] ?? null, FILTER_VALIDATE_INT);
        $username = trim((string) ($smtp['username'] ?? ''));
        $password = trim((string) ($smtp['password'] ?? ''));
        $scheme = strtolower(trim((string) ($smtp['scheme'] ?? '')));
        $smtpUrl = trim((string) ($smtp['url'] ?? ''));
        $sender = trim((string) config('mail.from.address'));

        $validSmtp = config('mail.default') === 'smtp'
            && strtolower($host) === 'smtp-relay.brevo.com'
            && is_int($port) && $port >= 1 && $port <= 65535
            && (($port === 587 && $scheme === 'smtp') || ($port === 465 && $scheme === 'smtps'))
            && $smtpUrl === ''
            && $this->isConfiguredSecret($username)
            && $this->isConfiguredSecret($password)
            && filter_var($sender, FILTER_VALIDATE_EMAIL) !== false;

        if (! $validSmtp) {
            throw new RuntimeException('Configuration SMTP absente ou invalide.');
        }

        if (filter_var($recipient, FILTER_VALIDATE_EMAIL) === false) {
            throw new RuntimeException($administrator
                ? 'Destinataire administratif absent ou invalide.'
                : 'Adresse destinataire absente ou invalide.');
        }
    }

    private function isConfiguredSecret(string $value): bool
    {
        return $value !== ''
            && strtolower($value) !== 'null'
            && ! str_starts_with($value, '__')
            && ! str_ends_with($value, '__');
    }
}
