<?php

// Exerce la suppression des dossiers par l’API. Contrôle les permissions et les effets sur la base et le
// disque privé.

namespace Tests\Feature;

use App\Models\Application;
use App\Models\ApplicationFile;
use App\Models\ClubJoin;
use App\Models\Contact;
use App\Models\PreRegistration;
use App\Models\User;
use App\Services\Documents\DocumentStorage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Mockery;
use Tests\TestCase;

class AdminSubmissionDeleteTest extends TestCase
{
    use RefreshDatabase;

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_requires_authentication(): void
    {
        $application = Application::factory()->create(['reference' => 'APP-DEL-401']);

        $this->deleteJson('/api/v1/admin/dossiers/APP-DEL-401')->assertUnauthorized();
        $this->assertDatabaseHas('applications', ['id' => $application->id]);
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_admin_without_the_permission_is_denied_audited_and_changes_nothing(): void
    {
        $application = Application::factory()->create(['reference' => 'APP-DEL-403']);
        $admin = $this->admin(canDelete: false);

        $this->withToken($admin->createToken('test')->plainTextToken)
            ->deleteJson('/api/v1/admin/dossiers/APP-DEL-403')
            ->assertForbidden()
            ->assertJsonPath('success', false);

        $this->assertDatabaseHas('applications', ['id' => $application->id]);
        $this->assertDatabaseHas('admin_audit_logs', [
            'admin_id' => $admin->id,
            'action' => 'delete_denied',
            'resource_type' => 'dossier',
            'resource_id' => 'APP-DEL-403',
        ]);
    }

    public function test_unknown_reference_returns_404(): void
    {
        $admin = $this->admin();

        $this->withToken($admin->createToken('test')->plainTextToken)
            ->deleteJson('/api/v1/admin/dossiers/APP-DEL-MISSING')
            ->assertNotFound();
    }

    // Vérifie la réponse et l’absence en base de l’enregistrement visé. Une réponse correcte seule
    // laisserait passer un effet de bord persistant.
    public function test_deleting_an_application_removes_its_attachments_from_the_private_disk(): void
    {
        Storage::fake('private');
        $application = Application::factory()->create(['reference' => 'APP-DEL-FILES']);
        $paths = [];
        foreach (['diploma.pdf', 'photo.png'] as $name) {
            $path = 'applications/APP-DEL-FILES/'.$name;
            Storage::disk('private')->put($path, 'content of '.$name);
            ApplicationFile::factory()->for($application)->create(['storage_path' => $path]);
            $paths[] = $path;
            Storage::disk('private')->assertExists($path);
        }

        $admin = $this->admin();

        $this->withToken($admin->createToken('test')->plainTextToken)
            ->deleteJson('/api/v1/admin/dossiers/APP-DEL-FILES')
            ->assertOk()
            ->assertExactJson(['ok' => true, 'reference' => 'APP-DEL-FILES', 'type' => 'application']);

        $this->assertDatabaseMissing('applications', ['id' => $application->id]);
        $this->assertDatabaseMissing('application_files', ['application_id' => $application->id]);
        foreach ($paths as $path) {
            Storage::disk('private')->assertMissing($path);
        }
        $this->assertDatabaseHas('admin_audit_logs', [
            'admin_id' => $admin->id,
            'action' => 'delete',
            'resource_type' => 'application',
            'resource_id' => 'APP-DEL-FILES',
        ]);
    }

    // Vérifie la réponse et l’absence en base de l’enregistrement visé. Une réponse correcte seule
    // laisserait passer un effet de bord persistant.
    public function test_deletes_each_dossier_type_and_reports_it(): void
    {
        $admin = $this->admin();
        $token = $admin->createToken('test')->plainTextToken;
        $cases = [
            ['contact', Contact::factory()->create(['reference' => 'MSG-DEL-1']), 'contacts'],
            ['pre_registration', PreRegistration::factory()->create(['reference' => 'PRE-DEL-1']), 'pre_registrations'],
            ['club_join', ClubJoin::factory()->create(['reference' => 'CLB-DEL-1']), 'club_joins'],
        ];

        foreach ($cases as [$type, $model, $table]) {
            $this->withToken($token)
                ->deleteJson('/api/v1/admin/dossiers/'.$model->reference)
                ->assertOk()
                ->assertJsonPath('type', $type);

            $this->assertDatabaseMissing($table, ['id' => $model->id]);
        }
    }

    // Vérifie la réponse et l’absence en base de l’enregistrement visé. Une réponse correcte seule
    // laisserait passer un effet de bord persistant.
    public function test_clears_the_notification_intents_of_the_deleted_dossier(): void
    {
        $contact = Contact::factory()->create(['reference' => 'MSG-DEL-INTENT']);
        \DB::table('submission_notification_intents')->insert([
            'dossier_type' => 'contact',
            'dossier_id' => $contact->id,
            'notification_type' => 'contact-admin',
            'state' => 'sent',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $admin = $this->admin();

        $this->withToken($admin->createToken('test')->plainTextToken)
            ->deleteJson('/api/v1/admin/dossiers/MSG-DEL-INTENT')
            ->assertOk();

        $this->assertDatabaseMissing('submission_notification_intents', [
            'dossier_type' => 'contact',
            'dossier_id' => $contact->id,
        ]);
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_keeps_the_dossier_when_a_document_cannot_be_removed(): void
    {
        $application = Application::factory()->create(['reference' => 'APP-DEL-STUCK']);
        $file = ApplicationFile::factory()->for($application)->create(['storage_path' => 'applications/APP-DEL-STUCK/stuck.pdf']);

        $storage = Mockery::mock(DocumentStorage::class);
        $storage->shouldReceive('delete')->andReturn(false);
        $storage->shouldReceive('exists')->andReturn(true);
        $this->app->instance(DocumentStorage::class, $storage);

        $admin = $this->admin();

        $this->withToken($admin->createToken('test')->plainTextToken)
            ->deleteJson('/api/v1/admin/dossiers/APP-DEL-STUCK')
            ->assertStatus(409)
            ->assertJsonPath('success', false);

        $this->assertDatabaseHas('applications', ['id' => $application->id]);
        $this->assertDatabaseHas('application_files', ['id' => $file->id]);
        $this->assertDatabaseHas('admin_audit_logs', [
            'admin_id' => $admin->id,
            'action' => 'delete_failed',
            'resource_id' => 'APP-DEL-STUCK',
        ]);
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_deletion_is_not_exposed_on_the_legacy_api_prefix(): void
    {
        $admin = $this->admin();
        Application::factory()->create(['reference' => 'APP-DEL-LEGACY']);

        $response = $this->withToken($admin->createToken('test')->plainTextToken)
            ->deleteJson('/api/admin/dossiers/APP-DEL-LEGACY');

        $this->assertContains($response->getStatusCode(), [404, 405]);
        $this->assertDatabaseHas('applications', ['reference' => 'APP-DEL-LEGACY']);
    }

    private function admin(bool $canDelete = true): User
    {
        return User::factory()->create([
            'is_admin' => true,
            'is_active' => true,
            'can_delete_submissions' => $canDelete,
        ]);
    }
}
