<?php

// Met des tentatives de notification en concurrence pour vérifier la coordination du job par les verrous
// et l’état d’intention.

namespace Tests\Feature;

use App\Models\Contact;
use Illuminate\Foundation\Testing\DatabaseMigrations;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Symfony\Component\Process\Process;
use Tests\TestCase;

class SubmissionNotificationConcurrencyTest extends TestCase
{
    use DatabaseMigrations;

    public function test_two_workers_processing_the_same_intent_are_serialized_and_send_once(): void
    {
        $contact = Contact::factory()->create();
        $token = Str::lower(Str::random(16));
        $directory = sys_get_temp_dir();
        $firstSending = $directory.DIRECTORY_SEPARATOR.'notification-'.$token.'-sending';
        $secondStarted = $directory.DIRECTORY_SEPARATOR.'notification-'.$token.'-second-started';
        $releaseFirst = $directory.DIRECTORY_SEPARATOR.'notification-'.$token.'-release';
        $firstDone = $directory.DIRECTORY_SEPARATOR.'notification-'.$token.'-first-done';
        $secondDone = $directory.DIRECTORY_SEPARATOR.'notification-'.$token.'-second-done';

        $childScript = <<<'PHP'
$base = getcwd();
require $base.'/vendor/autoload.php';
$testingEnvironment = Tests\Support\TestDatabaseGuard::assertTestingEnvironmentFile($base.'/.env.testing');
$environmentKeys = ['APP_ENV', 'DB_CONNECTION', 'DB_HOST', 'DB_PORT', 'DB_DATABASE', 'DB_USERNAME', 'DB_PASSWORD', 'DB_URL', 'DATABASE_URL', 'DB_SOCKET'];
$processEnvironment = [];
foreach ($environmentKeys as $key) {
    $value = getenv($key);
    $processEnvironment[$key] = $value === false ? '' : $value;
}
Tests\Support\TestDatabaseGuard::assertProcessOverridesSafe($processEnvironment, $testingEnvironment['DB_PASSWORD']);
putenv('APP_ENV=testing');
putenv('DB_PASSWORD='.$testingEnvironment['DB_PASSWORD']);
$_ENV['APP_ENV'] = 'testing';
$_SERVER['APP_ENV'] = 'testing';
$_ENV['DB_PASSWORD'] = $testingEnvironment['DB_PASSWORD'];
$_SERVER['DB_PASSWORD'] = $testingEnvironment['DB_PASSWORD'];
$app = require $base.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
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
$mailer = Mockery::mock(Illuminate\Contracts\Mail\Mailer::class);
if ($argv[1] === 'first') {
    $mailer->shouldReceive('send')->once()->andReturnUsing(function () use ($argv): void {
        file_put_contents($argv[2], 'entered');
        $deadline = microtime(true) + 20;
        while (! is_file($argv[3]) && microtime(true) < $deadline) {
            usleep(1000);
        }
        if (! is_file($argv[3])) {
            throw new RuntimeException('Test synchronization timed out.');
        }
        file_put_contents($argv[6], 'accepted');
    });
} else {
    $mailer->shouldNotReceive('send');
    file_put_contents($argv[4], 'started');
}
Illuminate\Support\Facades\Mail::swap($mailer);
(new App\Jobs\SendSubmissionEmail('contact-admin', (int) $argv[7]))->handle();
file_put_contents($argv[8], 'done');
PHP;

        $accepted = $firstDone.'.accepted';
        $firstWorker = new Process([
            PHP_BINARY,
            '-r',
            $childScript,
            'first',
            $firstSending,
            $releaseFirst,
            $secondStarted,
            $firstDone,
            $accepted,
            (string) $contact->id,
            $firstDone,
        ], base_path(), ['APP_ENV' => 'testing']);
        $secondWorker = new Process([
            PHP_BINARY,
            '-r',
            $childScript,
            'second',
            $firstSending,
            $releaseFirst,
            $secondStarted,
            $secondDone,
            $accepted,
            (string) $contact->id,
            $secondDone,
        ], base_path(), ['APP_ENV' => 'testing']);
        $firstWorker->setTimeout(30);
        $secondWorker->setTimeout(30);

        $firstCompleted = false;
        $secondCompleted = false;
        $firstExitCode = null;
        $firstError = '';
        $secondExitCode = null;
        $secondError = '';
        try {
            $firstWorker->start();
            $this->waitForFile($firstSending, $firstWorker);
            $secondWorker->start();
            $this->waitForFile($secondStarted, $secondWorker);

            $deadline = microtime(true) + 10;
            $secondWorkerWaitingOnSubmission = false;
            while (microtime(true) < $deadline) {
                $processes = DB::select('SHOW FULL PROCESSLIST');
                foreach ($processes as $process) {
                    $query = strtolower((string) ($process->Info ?? ''));
                    if (str_contains($query, 'contacts') && str_contains($query, 'for update')) {
                        $secondWorkerWaitingOnSubmission = true;
                        break 2;
                    }
                }
                usleep(10_000);
            }

            $this->assertTrue($secondWorkerWaitingOnSubmission, 'Le second worker doit attendre le verrou du dossier.');
        } finally {
            file_put_contents($releaseFirst, 'release');
            if ($firstWorker->isStarted()) {
                $firstWorker->wait();
            }
            if ($secondWorker->isStarted()) {
                $secondWorker->wait();
            }
            $firstCompleted = is_file($firstDone);
            $secondCompleted = is_file($secondDone);
            $firstExitCode = $firstWorker->getExitCode();
            $firstError = $firstWorker->isStarted() ? $firstWorker->getErrorOutput() : '';
            $secondExitCode = $secondWorker->getExitCode();
            $secondError = $secondWorker->isStarted() ? $secondWorker->getErrorOutput() : '';
            foreach ([$firstSending, $secondStarted, $releaseFirst, $firstDone, $accepted, $secondDone] as $path) {
                if (is_file($path)) {
                    unlink($path);
                }
            }
        }

        $this->assertSame(0, $firstExitCode, $firstError);
        $this->assertSame(0, $secondExitCode, $secondError);
        $this->assertTrue($firstCompleted);
        $this->assertTrue($secondCompleted);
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

    private function waitForFile(string $path, Process $process): void
    {
        $deadline = microtime(true) + 10;
        while (! is_file($path) && microtime(true) < $deadline && $process->isRunning()) {
            usleep(10_000);
        }

        $this->assertFileExists($path, $process->getErrorOutput());
    }
}
