<?php

// Envoie des fichiers synthétiques à l’API pour vérifier la validation multipart, les métadonnées et le
// résultat sur le stockage privé.

namespace Tests\Feature;

use App\Models\Application;
use App\Models\ApplicationFile;
use App\Services\Documents\DocumentStorage;
use Illuminate\Database\Events\QueryExecuted;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Mockery;
use RuntimeException;
use Tests\TestCase;

class ApplicationDocumentsTest extends TestCase
{
    use RefreshDatabase;

    // Prépare le contexte commun au scénario avant l’action vérifiée. PHPUnit appelle cette méthode pour
    // chaque test de la classe.
    protected function setUp(): void
    {
        parent::setUp();
        config(['daara.consent_version' => 'test-consent-v1']);
        Storage::fake('private');
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_pdf_is_stored_privately_with_generated_path_and_verified_metadata(): void
    {
        $file = $this->pdf('identity.pdf');

        $response = $this->post('/api/v1/applications', $this->payload(['files' => [$file]]), $this->multipartHeaders());

        $response->assertOk()->assertJsonStructure(['id', 'reference', 'createdAt', 'files' => [['docKey', 'originalName', 'contentType', 'size']]]);
        $this->assertSame('identity.pdf', $response->json('files.0.originalName'));
        $this->assertSame('application/pdf', $response->json('files.0.contentType'));
        $this->assertSame((int) filesize($file->getRealPath()), $response->json('files.0.size'));

        $record = ApplicationFile::query()->sole();
        $this->assertSame('identity.pdf', $record->original_name);
        $this->assertSame('application/pdf', $record->mime_type);
        $this->assertSame(hash_file('sha256', $file->getRealPath()), $record->sha256);
        // No expiry by default: the data owner keeps the attachments without a
        // time limit. See test_a_configured_retention_sets_an_expiry.
        $this->assertNull($record->expires_at);
        $this->assertStringStartsWith('applications/'.$response->json('reference').'/', $record->storage_path);
        $this->assertStringNotContainsString('identity.pdf', $record->storage_path);
        Storage::disk('private')->assertExists($record->storage_path);
        $this->assertDatabaseHas('applications', ['reference' => $response->json('reference')]);
    }

    public function test_a_configured_retention_sets_an_expiry(): void
    {
        config(['daara.document_retention_months' => 6]);

        $this->post('/api/v1/applications', $this->payload(['files' => [$this->pdf('identity.pdf')]]), $this->multipartHeaders())
            ->assertOk();

        $record = ApplicationFile::query()->sole();
        $this->assertNotNull($record->expires_at);
        $this->assertSame(
            now()->addMonths(6)->startOfDay()->toDateString(),
            $record->expires_at->startOfDay()->toDateString(),
        );
    }

    public function test_documented_legacy_file_field_is_accepted(): void
    {
        $response = $this->post('/api/v1/applications', $this->payload([
            'fichier_cv' => [$this->pdf('cv.pdf')],
        ]), $this->multipartHeaders());

        $response->assertOk()->assertJsonCount(1, 'files');
        $this->assertDatabaseCount('application_files', 1);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_rejects_forbidden_type_spoofed_content_empty_files_and_double_extensions(): void
    {
        $this->post('/api/v1/applications', $this->payload(['files' => [$this->file('payload.txt', 'not a document')]]), $this->multipartHeaders())
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['files']]]);

        $this->post('/api/v1/applications', $this->payload(['files' => [$this->file('spoof.pdf', 'plain text pretending to be a PDF')]]), $this->multipartHeaders())
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['files']]]);

        $this->post('/api/v1/applications', $this->payload(['files' => [$this->file('empty.pdf', '')]]), $this->multipartHeaders())
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['files']]]);

        $this->post('/api/v1/applications', $this->payload(['files' => [$this->pdf('identity.pdf.exe')]]), $this->multipartHeaders())
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['files']]]);

        $this->post('/api/v1/applications', $this->payload(['files' => [$this->pdf('identity.php.pdf')]]), $this->multipartHeaders())
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['files']]]);

        $this->assertDatabaseCount('applications', 0);
        $this->assertDatabaseCount('application_files', 0);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_rejects_individual_file_limit_file_count_and_total_size(): void
    {
        $tooLarge = $this->file('large.pdf', "%PDF-1.4\n".str_repeat('x', (5 * 1024 * 1024) + 1));
        $this->post('/api/v1/applications', $this->payload(['files' => [$tooLarge]]), $this->multipartHeaders())
            ->assertStatus(413);

        $manyFiles = array_map(fn (int $index): UploadedFile => $this->pdf("doc{$index}.pdf"), range(1, 6));
        $this->post('/api/v1/applications', $this->payload(['files' => $manyFiles]), $this->multipartHeaders())
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['files']]]);

        $largeFiles = array_map(
            fn (int $index): UploadedFile => $this->pdf("part{$index}.pdf", 4 * 1024 * 1024 + 100),
            range(1, 5),
        );
        $this->post('/api/v1/applications', $this->payload(['files' => $largeFiles]), $this->multipartHeaders())
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['files']]]);
    }

    public function test_invalid_json_and_php_post_limit_return_clear_400_or_413(): void
    {
        $this->call('POST', '/api/v1/applications', [], [], [], [
            'CONTENT_TYPE' => 'application/json',
            'HTTP_ACCEPT' => 'application/json',
        ], '{invalid')
            ->assertBadRequest()
            ->assertJsonPath('success', false);

        $this->call('POST', '/api/v1/applications', [], [], [], [
            'CONTENT_TYPE' => 'application/json',
            'HTTP_ACCEPT' => 'application/json',
            'CONTENT_LENGTH' => (string) (9 * 1024 * 1024),
        ], '{}')
            ->assertStatus(413)
            ->assertJsonPath('success', false);

        $this->post('/api/v1/applications', $this->payload([
            'sources' => '{invalid',
            'files' => [$this->pdf('document.pdf')],
        ]), $this->multipartHeaders())
            ->assertBadRequest();
    }

    public function test_files_are_removed_when_database_insert_fails_after_storage(): void
    {
        $storage = Mockery::mock(DocumentStorage::class);
        $storage->shouldReceive('store')->once()->andReturnTrue();
        $storage->shouldReceive('delete')->once()->andReturnTrue();
        $this->app->instance(DocumentStorage::class, $storage);

        DB::listen(function (QueryExecuted $query): void {
            if (str_starts_with(strtolower($query->sql), 'insert') && str_contains($query->sql, 'application_files')) {
                throw new RuntimeException('private database insert failure');
            }
        });

        $this->post('/api/v1/applications', $this->payload(['files' => [$this->pdf('document.pdf')]]), $this->multipartHeaders())
            ->assertInternalServerError()
            ->assertDontSee('private database insert failure');

        $this->assertDatabaseCount('applications', 0);
        $this->assertDatabaseCount('application_files', 0);
    }

    // Vérifie la réponse et l’absence en base de l’enregistrement visé. Une réponse correcte seule
    // laisserait passer un effet de bord persistant.
    public function test_purge_command_removes_expired_private_file_and_metadata(): void
    {
        $application = Application::factory()->create();
        $path = 'applications/'.$application->reference.'/expired.pdf';
        Storage::disk('private')->put($path, '%PDF-1.4');
        $file = $application->files()->create([
            'doc_key' => 'expired',
            'storage_path' => $path,
            'original_name' => 'expired.pdf',
            'mime_type' => 'application/pdf',
            'size' => 8,
            'sha256' => hash('sha256', '%PDF-1.4'),
            'expires_at' => now()->subDay(),
        ]);

        $this->artisan('app:purge-expired-documents')->assertExitCode(0);

        $this->assertDatabaseMissing('application_files', ['id' => $file->id]);
        Storage::disk('private')->assertMissing($path);
    }

    /** @param array<string, mixed> $overrides
     * @return array<string, mixed>
     */
    private function payload(array $overrides = []): array
    {
        return array_replace([
            'parcours' => 'Sciences',
            'prenom' => 'Ali',
            'nom' => 'Fall',
            'email' => 'ali@example.test',
            'telephone' => '+221700000003',
            'motivation' => 'Je souhaite poursuivre mes études en sciences.',
            'rgpdChecked' => true,
            'programmesSelectionnes' => '[]',
            'niveauxSelectionnes' => '{}',
            'sources' => '[]',
            'uploadedDocs' => '{}',
        ], $overrides);
    }

    private function pdf(string $name, int $padding = 0): UploadedFile
    {
        return $this->file($name, "%PDF-1.4\n".str_repeat('x', $padding).'\n%%EOF');
    }

    private function file(string $name, string $content): UploadedFile
    {
        return UploadedFile::fake()->createWithContent($name, $content);
    }

    /** @return array<string, string> */
    private function multipartHeaders(): array
    {
        return ['Accept' => 'application/json', 'Content-Type' => 'multipart/form-data; boundary=test-boundary'];
    }

    public function test_accepts_the_exact_multipart_shape_the_web_form_sends(): void
    {
        // ApplicationForm.tsx omits the optional text fields it has no value
        // for and never sends the four JSON array fields at all, so the
        // request shape below is narrower than the one above.
        $response = $this->post('/api/v1/applications', [
            'parcours' => 'Sciences',
            'prenom' => 'Ali',
            'nom' => 'Fall',
            'email' => 'ali@example.test',
            'telephone' => '+221700000003',
            'motivation' => 'Je souhaite poursuivre mes études en sciences.',
            'rgpdChecked' => 'true',
            'files' => [$this->pdf('diplome.pdf'), $this->file('photo.png', base64_decode(
                'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg=='
            ))],
        ], $this->multipartHeaders());

        $response->assertOk();
        $this->assertCount(2, $response->json('files'));
        $this->assertSame('application/pdf', $response->json('files.0.contentType'));
        $this->assertSame('image/png', $response->json('files.1.contentType'));

        $application = Application::query()->where('reference', $response->json('reference'))->sole();
        $this->assertCount(2, $application->files);
        foreach ($application->files as $file) {
            Storage::disk('private')->assertExists($file->storage_path);
        }
    }
}
