<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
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

    /** @param array<string, mixed> $data */
    public function __construct(
        public string $kind,
        public string $reference,
        public array $data,
    ) {}

    public function handle(): void
    {
        $mailPassword = config('mail.mailers.smtp.password');
        if (! is_string($mailPassword) || trim($mailPassword) === '' || str_starts_with($mailPassword, '__')) {
            Log::info('email.skipped_missing_smtp_credentials', ['kind' => $this->kind, 'reference' => $this->reference]);

            return;
        }

        [$recipient, $recipientName, $view, $subject] = $this->messageDetails();

        try {
            Mail::send($view, $this->data + ['reference' => $this->reference], function (Message $message) use ($recipient, $recipientName, $subject): void {
                $message->to($recipient, $recipientName)->subject($subject);
            });
        } catch (Throwable) {
            throw new RuntimeException('Échec de la livraison d’une notification.');
        }
    }

    public function failed(Throwable $exception): void
    {
        Log::error('email.delivery_failed', [
            'kind' => $this->kind,
            'reference' => $this->reference,
            'exception_class' => $exception::class,
        ]);
    }

    /** @return array{string, string, string, string} */
    private function messageDetails(): array
    {
        if (str_ends_with($this->kind, '-admin')) {
            $recipient = (string) config('daara.admin_notification_email');
            $view = match ($this->kind) {
                'contact-admin' => 'emails.contact-admin',
                'pre-registration-admin' => 'emails.pre-registration-admin',
                default => 'emails.application-admin',
            };
            $subject = match ($this->kind) {
                'contact-admin' => 'Nouveau message de contact : '.(string) ($this->data['objet'] ?? ''),
                'pre-registration-admin' => 'Nouvelle préinscription reçue : '.(string) ($this->data['programme'] ?? ''),
                default => 'Nouvelle candidature reçue : '.$this->reference.' ('.(string) ($this->data['parcours'] ?? '').')',
            };

            return [$recipient, 'Admin Daara', $view, $subject];
        }

        $recipient = (string) ($this->data['email'] ?? '');
        $name = (string) ($this->data['prenom'] ?? 'Candidat');
        $subject = 'Confirmation de votre candidature - Daara Taysiroul Hassir';

        return [$recipient, $name, 'emails.candidate-confirmation', $subject];
    }
}
