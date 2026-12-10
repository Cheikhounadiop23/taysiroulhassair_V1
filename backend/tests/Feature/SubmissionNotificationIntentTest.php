<?php

// Vérifie les intentions persistantes qui rapprochent un dossier d’un type de courriel et évitent les
// mises en file répétées.

namespace Tests\Feature;

use App\Jobs\SendSubmissionEmail;
use App\Models\Contact;
use App\Models\SubmissionNotificationIntent;
use App\Services\SubmissionNotificationDispatcher;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;
use RuntimeException;
use Tests\TestCase;

class SubmissionNotificationIntentTest extends TestCase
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

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_repeated_dispatch_and_job_retry_after_success_do_not_send_a_duplicate(): void
    {
        Queue::fake();
        $contact = Contact::factory()->create();
        $dispatcher = app(SubmissionNotificationDispatcher::class);
        $dispatcher->dispatch('contact-admin', $contact);
        $dispatcher->dispatch('contact-admin', $contact);

        Queue::assertPushed(SendSubmissionEmail::class, 1);
        $this->assertDatabaseCount('submission_notification_intents', 1);

        Mail::shouldReceive('send')->once();
        $job = new SendSubmissionEmail('contact-admin', $contact->id);
        $job->handle();
        $job->handle();

        $this->assertDatabaseHas('submission_notification_intents', [
            'dossier_type' => 'contact',
            'dossier_id' => $contact->id,
            'notification_type' => 'contact-admin',
            'state' => SubmissionNotificationIntent::STATE_SENT,
        ]);
        $this->assertNotNull(SubmissionNotificationIntent::query()->sole()->sent_at);
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_failed_notification_can_be_retried_successfully(): void
    {
        $contact = Contact::factory()->create();
        $attempts = 0;
        Mail::shouldReceive('send')
            ->twice()
            ->andReturnUsing(function () use (&$attempts): void {
                $attempts++;
                if ($attempts === 1) {
                    throw new RuntimeException('synthetic SMTP failure');
                }
            });

        $job = new SendSubmissionEmail('contact-admin', $contact->id);
        try {
            $job->handle();
            $this->fail('Le premier échec SMTP doit rendre le job réessayable.');
        } catch (RuntimeException $exception) {
            $this->assertSame('Échec de livraison du courriel via SMTP.', $exception->getMessage());
        }

        $this->assertDatabaseHas('submission_notification_intents', [
            'dossier_type' => 'contact',
            'dossier_id' => $contact->id,
            'notification_type' => 'contact-admin',
            'state' => SubmissionNotificationIntent::STATE_FAILED,
        ]);

        $job->handle();

        $this->assertDatabaseHas('submission_notification_intents', [
            'dossier_type' => 'contact',
            'dossier_id' => $contact->id,
            'notification_type' => 'contact-admin',
            'state' => SubmissionNotificationIntent::STATE_SENT,
        ]);
    }

    public function test_duplicate_worker_jobs_only_send_once_after_the_first_success(): void
    {
        $contact = Contact::factory()->create();
        $firstWorker = new SendSubmissionEmail('contact-admin', $contact->id);
        $secondWorker = new SendSubmissionEmail('contact-admin', $contact->id);
        Mail::shouldReceive('send')->once();

        $firstWorker->handle();
        $secondWorker->handle();

        $this->assertSame(
            1,
            DB::table('submission_notification_intents')
                ->where('dossier_type', 'contact')
                ->where('dossier_id', $contact->id)
                ->where('notification_type', 'contact-admin')
                ->where('state', 'sent')
                ->count(),
        );
    }

    public function test_purged_submission_and_intent_are_not_recreated_or_sent(): void
    {
        $contact = Contact::factory()->create();
        $dispatcher = app(SubmissionNotificationDispatcher::class);
        $dispatcher->dispatch('contact-admin', $contact);
        DB::table('submission_notification_intents')->delete();
        $contact->delete();

        Log::shouldReceive('warning')
            ->once()
            ->with('email.submission_missing', ['kind' => 'contact-admin', 'submission_id' => $contact->id]);
        Mail::shouldReceive('send')->never();

        (new SendSubmissionEmail('contact-admin', $contact->id))->handle();

        $this->assertDatabaseCount('submission_notification_intents', 0);
    }
}
