<?php

// Exerce le job de messagerie avec un transport contrôlé. Couvre le choix du destinataire et du gabarit
// ainsi que les échecs de configuration et de livraison.

namespace Tests\Feature;

use App\Jobs\SendSubmissionEmail;
use App\Models\Application;
use App\Models\Contact;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Mail\Message;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;
use Mockery;
use RuntimeException;
use Symfony\Component\Mime\Email;
use Tests\TestCase;

class SendSubmissionEmailTest extends TestCase
{
    use RefreshDatabase;

    // Prépare le contexte commun au scénario avant l’action vérifiée. PHPUnit appelle cette méthode pour
    // chaque test de la classe.
    protected function setUp(): void
    {
        parent::setUp();

        config([
            'daara.admin_notification_email' => 'admin@example.test',
            'mail.default' => 'smtp',
            'mail.mailers.smtp.host' => 'smtp-relay.brevo.com',
            'mail.mailers.smtp.port' => 587,
            'mail.mailers.smtp.scheme' => 'smtp',
            'mail.mailers.smtp.username' => 'test-smtp-user',
            'mail.mailers.smtp.password' => 'test-smtp-password',
            'mail.from.address' => 'sender@example.test',
        ]);
    }

    public function test_queue_payload_contains_only_notification_kind_and_submission_id(): void
    {
        $application = Application::factory()->create([
            'email' => 'candidate-private@example.test',
            'telephone' => 'PHONE-SENTINEL-123',
            'payload' => ['motivation' => 'MOTIVATION-SENTINEL-456'],
        ]);

        Queue::connection('database')->push(new SendSubmissionEmail('application-confirmation', $application->id));
        $payload = (string) DB::table('jobs')->value('payload');

        $this->assertNotSame('', $payload);
        foreach (['candidate-private@example.test', 'PHONE-SENTINEL-123', 'MOTIVATION-SENTINEL-456'] as $privateValue) {
            $this->assertStringNotContainsString($privateValue, $payload);
        }
        $this->assertStringContainsString('application-confirmation', $payload);
        $this->assertStringContainsString((string) $application->id, $payload);
    }

    public function test_valid_admin_notification_renders_the_template_with_only_required_fields(): void
    {
        $contact = Contact::factory()->create([
            'prenom' => 'Awa',
            'nom' => 'Ba',
            'email' => 'candidate@example.test',
            'telephone' => 'PHONE-SENTINEL-789',
            'objet' => 'Question',
            'message' => 'MESSAGE-SENTINEL-123',
            'payload' => ['motivation' => 'MOTIVATION-SENTINEL-456'],
        ]);
        $sentTo = null;
        $rendered = '';

        Mail::shouldReceive('send')
            ->once()
            ->with(
                'emails.contact-admin',
                Mockery::on(function (array $data) use ($contact): bool {
                    $this->assertSame([
                        'reference' => $contact->reference,
                        'prenom' => 'Awa',
                        'nom' => 'Ba',
                        'email' => 'candidate@example.test',
                        'objet' => 'Question',
                        'message' => 'MESSAGE-SENTINEL-123',
                    ], $data);

                    return true;
                }),
                Mockery::on(function (callable $callback) use (&$sentTo, $contact): bool {
                    $message = new Message(new Email);
                    $callback($message);
                    $sentTo = $message->getTo()[0]->getAddress();

                    return $message->getSubject() === 'Nouveau message de contact : '.$contact->reference;
                }),
            )
            ->andReturnUsing(function (string $view, array $data) use (&$rendered): void {
                $rendered = view($view, $data)->render();
            });

        (new SendSubmissionEmail('contact-admin', $contact->id))->handle();

        $this->assertSame('admin@example.test', $sentTo);
        $this->assertStringContainsString($contact->reference, $rendered);
        $this->assertStringContainsString('MESSAGE-SENTINEL-123', $rendered);
        $this->assertStringNotContainsString('PHONE-SENTINEL-789', $rendered);
        $this->assertStringNotContainsString('MOTIVATION-SENTINEL-456', $rendered);
    }

    public function test_missing_smtp_configuration_throws_instead_of_succeeding_silently(): void
    {
        $contact = Contact::factory()->create();
        config(['mail.default' => 'array']);

        try {
            (new SendSubmissionEmail('contact-admin', $contact->id))->handle();
            $this->fail('Une configuration SMTP absente doit faire échouer le job.');
        } catch (RuntimeException $exception) {
            $this->assertSame('Configuration SMTP absente ou invalide.', $exception->getMessage());
        }
    }

    public function test_invalid_smtp_port_fails_before_attempting_delivery(): void
    {
        $contact = Contact::factory()->create();
        config(['mail.mailers.smtp.port' => 0]);

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('Configuration SMTP absente ou invalide.');
        (new SendSubmissionEmail('contact-admin', $contact->id))->handle();
    }

    public function test_missing_admin_recipient_fails_without_falling_back_to_sender(): void
    {
        $contact = Contact::factory()->create();
        config(['daara.admin_notification_email' => null]);

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('Destinataire administratif absent ou invalide.');
        (new SendSubmissionEmail('contact-admin', $contact->id))->handle();
    }

    public function test_smtp_error_is_sanitized_and_final_failure_log_has_no_personal_data(): void
    {
        $contact = Contact::factory()->create([
            'email' => 'candidate-private@example.test',
            'message' => 'MESSAGE-PRIVATE-SENTINEL',
        ]);
        $job = new SendSubmissionEmail('contact-admin', $contact->id);
        $this->assertSame(3, $job->tries);
        $this->assertSame([60, 300], $job->backoff);

        Mail::shouldReceive('send')->once()->andThrow(new RuntimeException('smtp failure with private details'));

        try {
            $job->handle();
            $this->fail('Une erreur SMTP doit faire échouer et retenter le job.');
        } catch (RuntimeException $exception) {
            $this->assertSame('Échec de livraison du courriel via SMTP.', $exception->getMessage());
            $this->assertNull($exception->getPrevious());

            Log::shouldReceive('error')
                ->once()
                ->with('email.delivery_failed', Mockery::on(function (array $context) use ($contact): bool {
                    $this->assertSame('contact-admin', $context['kind']);
                    $this->assertSame($contact->id, $context['submission_id']);
                    $this->assertSame($contact->reference, $context['reference']);
                    $this->assertSame(RuntimeException::class, $context['exception_class']);
                    $this->assertSame(['kind', 'submission_id', 'exception_class', 'reference'], array_keys($context));

                    return true;
                }));

            $job->failed($exception);
        }
    }

    // Exécute la commande dans le contexte préparé et vérifie son code de retour, utilisé également par les
    // scripts d’exploitation.
    public function test_failed_jobs_exception_and_payload_do_not_contain_personal_data(): void
    {
        $email = 'EMAIL-PRIVATE-SENTINEL@example.test';
        $phone = 'PHONE-PRIVATE-SENTINEL';
        $motivation = 'MOTIVATION-PRIVATE-SENTINEL';
        $application = Application::factory()->create([
            'email' => $email,
            'telephone' => $phone,
            'payload' => ['motivation' => $motivation],
        ]);
        $job = new SendSubmissionEmail('application-admin', $application->id);
        $job->tries = 1;

        Mail::shouldReceive('send')
            ->once()
            ->andThrow(new RuntimeException("SMTP-ERROR-SENTINEL {$email} {$phone} {$motivation}"));

        Queue::connection('database')->push($job);
        $this->artisan('queue:work', [
            'connection' => 'database',
            '--once' => true,
            '--tries' => 1,
            '--stop-when-empty' => true,
        ])->assertExitCode(0);

        $this->assertDatabaseCount('jobs', 0);
        $failedJob = DB::table('failed_jobs')->sole();
        $this->assertStringContainsString('Échec de livraison du courriel via SMTP.', $failedJob->exception);

        foreach ([$email, $phone, $motivation, 'SMTP-ERROR-SENTINEL'] as $privateValue) {
            $this->assertStringNotContainsString($privateValue, $failedJob->exception);
            $this->assertStringNotContainsString($privateValue, $failedJob->payload);
        }
    }

    public function test_missing_submission_is_logged_and_not_retried(): void
    {
        Log::shouldReceive('warning')
            ->once()
            ->with('email.submission_missing', ['kind' => 'contact-admin', 'submission_id' => 999999]);

        (new SendSubmissionEmail('contact-admin', 999999))->handle();
    }
}
