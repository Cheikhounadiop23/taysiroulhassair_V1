<?php

// Fixe la garantie de rejeu et ses limites. Compare les références, les lignes persistées et, selon le
// cas, les fichiers et la concurrence.

namespace Tests\Feature;

use App\Services\SubmissionNotificationDispatcher;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schedule;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;
use Symfony\Component\Process\Process;
use Tests\TestCase;

class SubmissionIdempotencyTest extends TestCase
{
    use RefreshDatabase;

    // Prépare le contexte commun au scénario avant l’action vérifiée. PHPUnit appelle cette méthode pour
    // chaque test de la classe.
    protected function setUp(): void
    {
        parent::setUp();

        config(['daara.consent_version' => 'test-consent-v1']);
    }

    // Une seconde soumission identique doit renvoyer la première référence. Le nombre
    // de lignes garantit qu’un rejeu HTTP ne s’accompagne pas d’un second dépôt.
    public function test_same_key_and_same_content_returns_the_original_response_without_duplicate_submission(): void
    {
        $key = (string) Str::uuid();
        $payload = $this->contactPayload();

        $first = $this->postJson('/api/v1/contacts', $payload, ['Idempotency-Key' => $key]);
        $replay = $this->postJson('/api/v1/contacts', $payload, ['Idempotency-Key' => $key]);

        $first->assertOk();
        $replay->assertOk()->assertExactJson(['reference' => $first->json('reference')]);
        $this->assertDatabaseCount('contacts', 1);
        $this->assertDatabaseCount('submission_idempotency_keys', 1);
        $stored = DB::table('submission_idempotency_keys')->where('idempotency_key', strtolower($key))->first();
        $this->assertNotNull($stored);
        $this->assertMatchesRegularExpression('/^[a-f0-9]{64}$/', $stored->request_hash);
        $this->assertSame('api/v1/contacts', $stored->route);
        $this->assertSame(['reference' => $first->json('reference')], json_decode($stored->response_body, true, 512, JSON_THROW_ON_ERROR));
        $this->assertStringNotContainsString('idempotency@example.test', $stored->request_hash.$stored->response_body);
        $this->assertStringNotContainsString('Question de test', $stored->request_hash.$stored->response_body);
        $expiration = $stored->expires_at;
        $this->assertEqualsWithDelta(now()->addHours(24)->timestamp, strtotime((string) $expiration), 2);
    }

    public function test_same_club_join_key_and_content_replays_without_duplicate_submission(): void
    {
        $key = (string) Str::uuid();
        $payload = [
            'club' => 'Robotique',
            'prenom' => 'Fatou',
            'nom' => 'Ndiaye',
            'email' => 'fatou@example.test',
            'whatsapp' => null,
            'anneeEtudes' => 'Licence 1',
            'campus' => 'Touba',
            'motivations' => ['Apprendre'],
            'competences' => null,
            'consent' => true,
        ];

        $first = $this->postJson('/api/v1/club-joins', $payload, ['Idempotency-Key' => $key]);
        $replay = $this->postJson('/api/v1/club-joins', $payload, ['Idempotency-Key' => $key]);

        $first->assertOk()->assertJsonStructure(['id', 'reference', 'createdAt']);
        $replay->assertOk()->assertExactJson(['reference' => $first->json('reference')]);
        $this->assertDatabaseCount('club_joins', 1);
        $this->assertDatabaseCount('submission_idempotency_keys', 1);
    }

    public function test_same_key_can_be_used_once_per_route(): void
    {
        $key = (string) Str::uuid();

        $this->postJson('/api/v1/contacts', $this->contactPayload(), ['Idempotency-Key' => $key])->assertOk();
        $this->postJson('/api/v1/pre-registrations', [
            'email' => 'route-scope@example.test',
            'consent' => true,
        ], ['Idempotency-Key' => $key])->assertOk();

        $this->assertDatabaseCount('contacts', 1);
        $this->assertDatabaseCount('pre_registrations', 1);
        $this->assertDatabaseCount('submission_idempotency_keys', 2);
        $this->assertSame(
            ['api/v1/contacts', 'api/v1/pre-registrations'],
            DB::table('submission_idempotency_keys')->where('idempotency_key', strtolower($key))->orderBy('route')->pluck('route')->all(),
        );
        $scopedUniqueColumns = collect(DB::select('SHOW INDEX FROM submission_idempotency_keys'))
            ->where('Key_name', 'submission_idempotency_route_key_unique')
            ->sortBy('Seq_in_index')
            ->pluck('Column_name')
            ->all();
        $this->assertSame(['route', 'idempotency_key'], $scopedUniqueColumns);
    }

    public function test_same_key_with_different_content_is_rejected_without_creating_a_second_submission(): void
    {
        $key = (string) Str::uuid();
        $this->postJson('/api/v1/contacts', $this->contactPayload(), ['Idempotency-Key' => $key])->assertOk();

        $this->postJson('/api/v1/contacts', $this->contactPayload('Different question'), ['Idempotency-Key' => $key])
            ->assertConflict();

        $this->assertDatabaseCount('contacts', 1);
        $this->assertDatabaseCount('submission_idempotency_keys', 1);
    }

    // Change le contenu de la pièce pour vérifier que la clé ne permet le rejeu
    // que si le fichier reçu est identique, au-delà de ses caractéristiques affichées.
    public function test_uploaded_file_content_is_included_in_the_idempotency_fingerprint(): void
    {
        Storage::fake('private');
        $key = (string) Str::uuid();
        $payload = [
            'parcours' => 'Licence',
            'prenom' => 'Awa',
            'nom' => 'Ba',
            'email' => 'application-idempotency@example.test',
            'telephone' => '+221700000000',
            'motivation' => 'Motivation suffisamment longue pour la candidature.',
            'rgpdChecked' => 'true',
            'files' => [UploadedFile::fake()->createWithContent('identity.pdf', "%PDF-1.4\nOriginal\n%%EOF")],
        ];
        $headers = [
            'Accept' => 'application/json',
            'Content-Type' => 'multipart/form-data; boundary=test-boundary',
            'Idempotency-Key' => $key,
        ];

        $this->post('/api/v1/applications', $payload, $headers)->assertOk();
        $payload['files'] = [UploadedFile::fake()->createWithContent('identity.pdf', "%PDF-1.4\nChanged\n%%EOF")];

        $this->post('/api/v1/applications', $payload, $headers)->assertConflict();
        $this->assertDatabaseCount('applications', 1);
        $this->assertDatabaseCount('submission_idempotency_keys', 1);
    }

    public function test_new_key_with_identical_content_creates_a_new_submission(): void
    {
        $payload = $this->contactPayload();
        $first = $this->postJson('/api/v1/contacts', $payload, ['Idempotency-Key' => (string) Str::uuid()]);
        $second = $this->postJson('/api/v1/contacts', $payload, ['Idempotency-Key' => (string) Str::uuid()]);

        $first->assertOk();
        $second->assertOk();
        $this->assertNotSame($first->json('reference'), $second->json('reference'));
        $this->assertDatabaseCount('contacts', 2);
        $this->assertDatabaseCount('submission_idempotency_keys', 2);
    }

    public function test_expired_key_can_be_reused_as_a_new_submission(): void
    {
        $key = (string) Str::uuid();
        $first = $this->postJson('/api/v1/contacts', $this->contactPayload(), ['Idempotency-Key' => $key]);
        $first->assertOk();

        DB::table('submission_idempotency_keys')
            ->where('idempotency_key', $key)
            ->update(['expires_at' => now()->subSecond()]);

        $second = $this->postJson('/api/v1/contacts', $this->contactPayload('After expiration'), ['Idempotency-Key' => $key]);

        $second->assertOk();
        $this->assertNotSame($first->json('reference'), $second->json('reference'));
        $this->assertDatabaseCount('contacts', 2);
        $this->assertDatabaseCount('submission_idempotency_keys', 1);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_non_uuid_idempotency_key_is_rejected(): void
    {
        $this->postJson('/api/v1/contacts', $this->contactPayload(), ['Idempotency-Key' => 'not-an-uuid'])
            ->assertUnprocessable()
            ->assertJsonStructure(['error']);

        $this->postJson('/api/v1/contacts', $this->contactPayload(), ['Idempotency-Key' => str_repeat('a', 37)])
            ->assertUnprocessable()
            ->assertJsonStructure(['error']);

        $this->assertDatabaseCount('contacts', 0);
        $this->assertDatabaseCount('submission_idempotency_keys', 0);
    }

    public function test_cors_preflight_allows_the_idempotency_key_header(): void
    {
        $response = $this->call('OPTIONS', '/api/v1/contacts', [], [], [], [
            'HTTP_ORIGIN' => 'http://localhost:3000',
            'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
            'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'content-type,idempotency-key',
        ]);

        $response->assertNoContent();
        $allowedHeaders = strtolower((string) $response->headers->get('Access-Control-Allow-Headers'));
        $this->assertStringContainsString('idempotency-key', $allowedHeaders);
    }

    // Exécute la commande dans le contexte préparé et vérifie son code de retour, utilisé également par les
    // scripts d’exploitation.
    public function test_expired_idempotency_records_are_pruned_hourly(): void
    {
        $key = (string) Str::uuid();
        $this->postJson('/api/v1/contacts', $this->contactPayload(), ['Idempotency-Key' => $key])->assertOk();
        DB::table('submission_idempotency_keys')
            ->where('idempotency_key', strtolower($key))
            ->update(['expires_at' => now()->subSecond()]);

        $this->artisan('app:prune-idempotency-keys')->assertExitCode(0);
        $this->assertDatabaseCount('submission_idempotency_keys', 0);

        $event = collect(Schedule::events())->first(
            fn (object $event): bool => str_contains((string) $event->command, 'app:prune-idempotency-keys'),
        );
        $this->assertNotNull($event);
        $this->assertSame('0 * * * *', $event->expression);
    }

    // Force un échec après l’écriture initiale, avant la réponse de succès. Ce point
    // vérifie la coordination entre rollback SQL et compensation du stockage privé.
    public function test_a_failure_after_the_dossier_is_created_rolls_it_back_so_the_retry_creates_exactly_one(): void
    {
        Storage::fake('private');
        $key = (string) Str::uuid();
        $payload = [
            'parcours' => 'Licence',
            'prenom' => 'Awa',
            'nom' => 'Ba',
            'email' => 'application-failure@example.test',
            'telephone' => '+221700000000',
            'motivation' => 'Motivation suffisamment longue pour la candidature.',
            'rgpdChecked' => 'true',
            'files' => [UploadedFile::fake()->createWithContent('identity.pdf', "%PDF-1.4\nIdentity\n%%EOF")],
        ];
        $headers = [
            'Accept' => 'application/json',
            'Content-Type' => 'multipart/form-data; boundary=test-boundary',
            'Idempotency-Key' => $key,
        ];

        // The application and its file are written, then queuing the
        // notification fails: the client receives a 500 and keeps its key.
        $this->mock(SubmissionNotificationDispatcher::class)
            ->shouldReceive('dispatch')
            ->andThrow(new RuntimeException('Queue unavailable.'));

        $this->post('/api/v1/applications', $payload, $headers)->assertStatus(500);

        $this->assertDatabaseCount('applications', 0);
        $this->assertDatabaseCount('application_files', 0);
        $this->assertDatabaseCount('submission_idempotency_keys', 0);
        $this->assertSame([], Storage::disk('private')->allFiles());

        $this->app->instance(SubmissionNotificationDispatcher::class, $this->app->build(SubmissionNotificationDispatcher::class));

        $retry = $this->post('/api/v1/applications', $payload, $headers);

        $retry->assertOk();
        $this->assertDatabaseCount('applications', 1);
        $this->assertDatabaseCount('application_files', 1);
        $this->assertCount(1, Storage::disk('private')->allFiles());
        $this->post('/api/v1/applications', $payload, $headers)
            ->assertOk()
            ->assertExactJson(['reference' => $retry->json('reference')]);
        $this->assertDatabaseCount('applications', 1);
    }

    // Met le même dépôt en concurrence. Les deux réponses doivent converger vers
    // la même référence et la base doit conserver un seul dossier.
    public function test_concurrent_requests_with_the_same_key_create_one_submission_and_replay_one_reference(): void
    {
        config(['database.connections.idempotency_cleanup' => config('database.connections.mysql')]);
        $cleanup = DB::connection('idempotency_cleanup');
        $initialJobId = (int) ($cleanup->table('jobs')->max('id') ?? 0);
        $key = (string) Str::uuid();
        $email = 'concurrent-'.Str::lower(Str::random(12)).'@example.test';
        $token = (string) Str::uuid();
        $readyA = sys_get_temp_dir().DIRECTORY_SEPARATOR.'idempotency-'.$token.'-a.ready';
        $readyB = sys_get_temp_dir().DIRECTORY_SEPARATOR.'idempotency-'.$token.'-b.ready';
        $go = sys_get_temp_dir().DIRECTORY_SEPARATOR.'idempotency-'.$token.'.go';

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
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$request = Illuminate\Http\Request::create('/api/v1/contacts', 'POST', [], [], [], [
    'HTTP_ACCEPT' => 'application/json',
    'CONTENT_TYPE' => 'application/json',
    'HTTP_IDEMPOTENCY_KEY' => $argv[3],
], json_encode([
    'prenom' => 'Awa',
    'nom' => 'Ba',
    'email' => $argv[4],
    'message' => 'Concurrent request',
    'consent' => true,
], JSON_THROW_ON_ERROR));
file_put_contents($argv[1], 'ready');
$deadline = microtime(true) + 20;
while (! is_file($argv[2]) && microtime(true) < $deadline) {
    usleep(1000);
}
if (! is_file($argv[2])) {
    exit(10);
}
$response = $kernel->handle($request);
$kernel->terminate($request, $response);
echo json_encode([
    'status' => $response->getStatusCode(),
    'body' => json_decode($response->getContent(), true, 512, JSON_THROW_ON_ERROR),
], JSON_THROW_ON_ERROR);
PHP;

        $processes = [
            new Process([PHP_BINARY, '-r', $childScript, $readyA, $go, $key, $email], base_path(), ['APP_ENV' => 'testing']),
            new Process([PHP_BINARY, '-r', $childScript, $readyB, $go, $key, $email], base_path(), ['APP_ENV' => 'testing']),
        ];

        foreach ($processes as $process) {
            $process->setTimeout(30);
            $process->start();
        }

        try {
            $deadline = microtime(true) + 20;
            while ((! is_file($readyA) || ! is_file($readyB)) && microtime(true) < $deadline) {
                usleep(10_000);
            }
            $this->assertFileExists($readyA);
            $this->assertFileExists($readyB);
            file_put_contents($go, 'go');

            $results = [];
            foreach ($processes as $process) {
                $process->wait();
                $this->assertSame(0, $process->getExitCode(), $process->getErrorOutput());
                $results[] = json_decode($process->getOutput(), true, 512, JSON_THROW_ON_ERROR);
            }

            $this->assertSame(200, $results[0]['status']);
            $this->assertSame(200, $results[1]['status']);
            $this->assertSame($results[0]['body']['reference'], $results[1]['body']['reference']);
            $this->assertSame(1, $cleanup->table('contacts')->where('email', $email)->count());
            $this->assertSame(1, $cleanup->table('submission_idempotency_keys')->where('idempotency_key', $key)->count());
            $this->assertSame(1, $cleanup->table('jobs')->where('id', '>', $initialJobId)->count());
        } finally {
            $cleanup->table('jobs')->where('id', '>', $initialJobId)->delete();
            $cleanup->table('submission_idempotency_keys')->where('idempotency_key', $key)->delete();
            $cleanup->table('contacts')->where('email', $email)->delete();
            DB::disconnect('idempotency_cleanup');
            foreach ([$readyA, $readyB, $go] as $path) {
                if (is_file($path)) {
                    unlink($path);
                }
            }
            foreach ($processes as $process) {
                if ($process->isRunning()) {
                    $process->stop(1);
                }
            }
        }
    }

    /** @return array<string, mixed> */
    private function contactPayload(string $message = 'Question de test'): array
    {
        return [
            'prenom' => 'Awa',
            'nom' => 'Ba',
            'email' => 'idempotency@example.test',
            'message' => $message,
            'consent' => true,
        ];
    }
}
