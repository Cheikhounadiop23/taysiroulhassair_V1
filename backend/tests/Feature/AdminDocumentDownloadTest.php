<?php

// Vérifie le téléchargement de pièces privées, l’association avec le bon dossier et les refus liés à la
// permission ou à un fichier indisponible.

namespace Tests\Feature;

use App\Models\AdminAuditLog;
use App\Models\Application;
use App\Models\ApplicationFile;
use App\Models\Contact;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminDocumentDownloadTest extends TestCase
{
    use RefreshDatabase;

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_admin_without_download_permission_is_denied_and_audited(): void
    {
        Storage::fake('private');
        $file = $this->createFile('application/private.pdf', 'private.pdf', 'private content');
        $admin = User::factory()->create(['is_admin' => true, 'can_download_documents' => false]);

        $response = $this->withToken($admin->createToken('test')->plainTextToken)
            ->getJson($this->downloadUrl($file));

        $response->assertForbidden();
        $this->assertDatabaseHas('admin_audit_logs', [
            'admin_id' => $admin->id,
            'action' => 'download_denied',
            'resource_type' => 'application_file',
            'resource_id' => (string) $file->id,
        ]);
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_admin_with_permission_receives_a_verified_private_stream_and_safe_headers(): void
    {
        Storage::fake('private');
        $content = 'synthetic document bytes';
        $path = 'applications/APP-DOWNLOAD-OK/document.pdf';
        Storage::disk('private')->put($path, $content);
        $file = $this->createFile($path, 'person@example.test.pdf', $content);
        $admin = User::factory()->create(['is_admin' => true, 'can_download_documents' => true]);

        $response = $this->withHeaders(['Origin' => 'http://localhost:3000'])
            ->withToken($admin->createToken('test')->plainTextToken)
            ->get($this->downloadUrl($file));

        $response->assertOk()->assertStreamedContent($content);
        $response->assertHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
        $response->assertHeader('Access-Control-Expose-Headers', 'Content-Disposition');
        $this->assertStringStartsWith('attachment;', (string) $response->headers->get('Content-Disposition'));
        $this->assertStringContainsString('person_example.test.pdf', (string) $response->headers->get('Content-Disposition'));
        $response->assertHeader('Content-Type', 'application/pdf');
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $this->assertDatabaseHas('admin_audit_logs', [
            'admin_id' => $admin->id,
            'action' => 'download',
            'resource_type' => 'application_file',
            'resource_id' => (string) $file->id,
        ]);
        $this->assertStringNotContainsString('person@example.test.pdf', AdminAuditLog::query()->sole()->toJson());
    }

    public function test_download_exposes_content_disposition_to_cross_origin_frontends(): void
    {
        Storage::fake('private');
        $content = 'synthetic PDF test file';
        $path = 'applications/APP-CORS-DOWNLOAD/document.pdf';
        Storage::disk('private')->put($path, $content);
        $file = $this->createFile($path, 'synthetic.pdf', $content);
        $admin = User::factory()->create(['is_admin' => true, 'can_download_documents' => true]);

        $this->withHeaders(['Origin' => 'http://localhost:3000'])
            ->withToken($admin->createToken('test')->plainTextToken)
            ->get($this->downloadUrl($file))
            ->assertOk()
            ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:3000')
            ->assertHeader('Access-Control-Expose-Headers', 'Content-Disposition');
    }

    public function test_download_rejects_a_storage_path_that_traverses_outside_the_private_disk(): void
    {
        Storage::fake('private');
        $root = Storage::disk('private')->path('');
        $outsidePath = dirname(rtrim($root, '\\/')).DIRECTORY_SEPARATOR.'traversal-'.uniqid('', true).'.pdf';
        file_put_contents($outsidePath, 'outside private disk');

        try {
            $file = $this->createFile('../'.basename($outsidePath), 'outside.pdf', 'outside private disk');
            $admin = User::factory()->create(['is_admin' => true, 'can_download_documents' => true]);

            $response = $this->withToken($admin->createToken('test')->plainTextToken)
                ->getJson($this->downloadUrl($file));

            $response->assertNotFound()->assertJsonPath('error', 'Fichier indisponible.');
            $this->assertStringNotContainsString($outsidePath, $response->getContent());
        } finally {
            if (is_file($outsidePath)) {
                unlink($outsidePath);
            }
        }
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_missing_or_modified_files_return_a_generic_error_without_exposing_storage_paths(): void
    {
        Storage::fake('private');
        $missing = $this->createFile('applications/APP-MISSING/missing.pdf', 'missing.pdf', 'expected bytes');
        $modifiedPath = 'applications/APP-MODIFIED/modified.pdf';
        Storage::disk('private')->put($modifiedPath, 'different bytes');
        $modified = $this->createFile($modifiedPath, 'modified.pdf', 'expected bytes');
        $admin = User::factory()->create(['is_admin' => true, 'can_download_documents' => true]);
        $token = $admin->createToken('test')->plainTextToken;

        $this->withToken($token)->getJson($this->downloadUrl($missing))
            ->assertNotFound()
            ->assertJsonPath('error', 'Fichier indisponible.')
            ->assertDontSee($missing->storage_path);

        $this->withToken($token)->getJson($this->downloadUrl($modified))
            ->assertNotFound()
            ->assertJsonPath('error', 'Fichier indisponible.')
            ->assertDontSee($modified->storage_path);

        $this->assertDatabaseHas('admin_audit_logs', [
            'action' => 'download_failed_missing',
            'resource_id' => (string) $missing->id,
        ]);
        $this->assertDatabaseHas('admin_audit_logs', [
            'action' => 'download_failed_integrity',
            'resource_id' => (string) $modified->id,
        ]);
    }

    public function test_detail_audit_contains_only_admin_and_resource_metadata(): void
    {
        $contact = Contact::factory()->create([
            'reference' => 'CONTACT-AUDIT-1',
            'email' => 'synthetic-person@example.test',
            'nom' => 'Synthetic Person',
        ]);
        $admin = User::factory()->create(['is_admin' => true]);
        $token = $admin->createToken('test')->plainTextToken;

        $this->withToken($token)->getJson('/api/v1/admin/dossiers/'.$contact->reference)->assertOk();

        $audit = AdminAuditLog::query()->sole();
        $this->assertSame($admin->id, $audit->admin_id);
        $this->assertSame('view_detail', $audit->action);
        $this->assertSame('contact', $audit->resource_type);
        $this->assertSame($contact->reference, $audit->resource_id);
        $this->assertStringNotContainsString('synthetic-person@example.test', $audit->toJson());
        $this->assertStringNotContainsString('Synthetic Person', $audit->toJson());
    }

    private function createFile(string $path, string $originalName, string $expectedContents): ApplicationFile
    {
        $application = Application::factory()->create([
            'reference' => 'APP-'.strtoupper(substr(hash('sha256', $path), 0, 12)),
        ]);

        return $application->files()->create([
            'doc_key' => 'attachment',
            'storage_path' => $path,
            'original_name' => $originalName,
            'mime_type' => 'application/pdf',
            'size' => strlen($expectedContents),
            'sha256' => hash('sha256', $expectedContents),
        ]);
    }

    private function downloadUrl(ApplicationFile $file): string
    {
        return '/api/v1/admin/dossiers/'.$file->application->reference.'/files/'.$file->id;
    }
}
