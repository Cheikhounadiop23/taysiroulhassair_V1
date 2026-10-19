<?php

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
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use RuntimeException;
use Throwable;

class SendSubmissionEmail implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [60, 300];

    public function __construct(
        public string $kind,
        public int $submissionId,
    ) {}

    public function handle(): void
    {
        $submission = $this->findSubmission();
        if ($submission === null) {
            Log::warning('email.submission_missing', [
                'kind' => $this->kind,
                'submission_id' => $this->submissionId,
            ]);
            $this->delete();

            return;
        }

        $details = $this->messageDetails($submission);
        $this->assertMailConfiguration($details['recipient'], $details['administrator']);

        try {
            Mail::send($details['view'], $details['data'], function (Message $message) use ($details): void {
                $message->to($details['recipient'], $details['recipient_name'])
                    ->subject($details['subject']);
            });
        } catch (Throwable) {
            throw new RuntimeException('Échec de livraison du courriel via SMTP.');
        }
    }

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

    private function findSubmission(): ?Model
    {
        return match ($this->kind) {
            'contact-admin' => Contact::query()->find($this->submissionId),
            'pre-registration-admin', 'pre-registration-confirmation' => PreRegistration::query()->find($this->submissionId),
            'application-admin', 'application-confirmation' => Application::query()->find($this->submissionId),
            default => throw new RuntimeException('Type de notification inconnu.'),
        };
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
