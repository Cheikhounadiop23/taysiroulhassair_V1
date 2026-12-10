<?php

// Exerce le changement de statut d’une candidature, son historique et les refus lorsque le profil ou le
// type de dossier ne conviennent pas.

namespace Tests\Feature;

use App\Models\AdminAuditLog;
use App\Models\Application;
use App\Models\ApplicationStatusHistory;
use App\Models\Contact;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Schema;
use RuntimeException;
use Tests\TestCase;

class AdminApplicationStatusUpdateTest extends TestCase
{
    use RefreshDatabase;

    public function test_status_update_requires_authentication(): void
    {
        $application = Application::factory()->create();

        $this->postJson('/api/v1/admin/dossiers/'.$application->reference.'/status', ['status' => 'accepted'])
            ->assertUnauthorized();
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_status_update_permission_denial_is_audited_without_note_content(): void
    {
        $admin = User::factory()->create(['is_admin' => true, 'can_update_submission_status' => false]);
        $application = Application::factory()->create();
        $token = $admin->createToken('test')->plainTextToken;

        $response = $this->withToken($token)->postJson(
            '/api/v1/admin/dossiers/'.$application->reference.'/status',
            ['status' => 'accepted', 'note' => 'Synthetic private note'],
        );

        $response->assertForbidden();
        $this->assertDatabaseHas('admin_audit_logs', [
            'admin_id' => $admin->id,
            'action' => 'status_update_denied',
            'resource_type' => 'application',
            'resource_id' => $application->reference,
        ]);
        $this->assertSame('new', $application->fresh()->status->value);
        $this->assertDatabaseCount('application_status_histories', 0);
        $this->assertStringNotContainsString('Synthetic private note', $response->getContent());
        $this->assertFalse(in_array('note', Schema::getColumnListing('admin_audit_logs'), true));
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_permitted_admin_updates_status_history_and_audit_without_overwriting_admin_note(): void
    {
        $admin = User::factory()->create(['is_admin' => true, 'can_update_submission_status' => true]);
        $application = Application::factory()->create([
            'reference' => 'APP-STATUS-1',
            'status' => 'new',
            'admin_note' => 'Existing internal note',
        ]);
        $token = $admin->createToken('test')->plainTextToken;
        $request = $this->withToken($token)->withServerVariables(['REMOTE_ADDR' => '198.51.100.8']);

        $response = $request->postJson('/api/v1/admin/dossiers/'.$application->reference.'/status', [
            'status' => 'reviewing',
            'note' => 'Synthetic status note',
        ]);

        $response->assertOk()
            ->assertJsonPath('ok', true)
            ->assertJsonPath('item.status', 'reviewing')
            ->assertJsonPath('item.statusHistory.0.fromStatus', 'new')
            ->assertJsonPath('item.statusHistory.0.toStatus', 'reviewing')
            ->assertJsonPath('item.statusHistory.0.note', 'Synthetic status note');
        $this->assertSame('Existing internal note', $application->fresh()->admin_note);
        $this->assertDatabaseHas('admin_audit_logs', [
            'admin_id' => $admin->id,
            'action' => 'update_status',
            'resource_type' => 'application',
            'resource_id' => $application->reference,
            'ip_address' => '198.51.100.8',
        ]);
        $audit = AdminAuditLog::query()->sole();
        $this->assertSame($admin->id, $audit->admin_id);
        $this->assertSame('reviewing', $application->fresh()->status->value);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_invalid_status_and_missing_status_are_rejected(): void
    {
        [$token, $application] = $this->authorizedApplication();

        $this->withToken($token)
            ->postJson('/api/v1/admin/dossiers/'.$application->reference.'/status', ['status' => 'archived'])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['status']]]);

        $this->withToken($token)
            ->postJson('/api/v1/admin/dossiers/'.$application->reference.'/status', [])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['status']]]);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_note_longer_than_configured_limit_is_rejected(): void
    {
        config()->set('daara.admin_status_note_max_length', 5);
        [$token, $application] = $this->authorizedApplication();

        $this->withToken($token)
            ->postJson('/api/v1/admin/dossiers/'.$application->reference.'/status', [
                'status' => 'accepted',
                'note' => '123456',
            ])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['note']]]);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_non_application_dossier_returns_a_clean_validation_error(): void
    {
        [$token] = $this->authorizedApplication();
        $contact = Contact::factory()->create(['reference' => 'CONTACT-STATUS-1']);

        $this->withToken($token)
            ->postJson('/api/v1/admin/dossiers/'.$contact->reference.'/status', ['status' => 'accepted'])
            ->assertUnprocessable()
            ->assertJsonPath('error', 'Le statut ne peut être modifié que pour une candidature.');
    }

    public function test_unknown_reference_returns_404(): void
    {
        [$token] = $this->authorizedApplication();

        $this->withToken($token)
            ->postJson('/api/v1/admin/dossiers/UNKNOWN-STATUS-1/status', ['status' => 'accepted'])
            ->assertNotFound();
    }

    public function test_status_history_is_exposed_in_the_application_detail_allowlist(): void
    {
        [$token, $application, $admin] = $this->authorizedApplication();
        $application->statusHistories()->create([
            'user_id' => $admin->id,
            'from_status' => 'new',
            'to_status' => 'accepted',
            'note' => 'Synthetic history note',
        ]);

        $this->withToken($token)
            ->getJson('/api/v1/admin/dossiers/'.$application->reference)
            ->assertOk()
            ->assertJsonPath('item.statusHistory.0.fromStatus', 'new')
            ->assertJsonPath('item.statusHistory.0.toStatus', 'accepted')
            ->assertJsonPath('item.statusHistory.0.note', 'Synthetic history note')
            ->assertJsonMissingPath('item.statusHistory.0.user');
    }

    public function test_history_failure_rolls_back_status_history_and_audit(): void
    {
        [$token, $application] = $this->authorizedApplication();
        Event::listen('eloquent.creating: '.ApplicationStatusHistory::class, static function (): void {
            throw new RuntimeException('Synthetic history failure');
        });

        $this->withToken($token)
            ->postJson('/api/v1/admin/dossiers/'.$application->reference.'/status', [
                'status' => 'accepted',
                'note' => 'Synthetic private note',
            ])
            ->assertServerError();

        $this->assertSame('new', $application->fresh()->status->value);
        $this->assertDatabaseCount('application_status_histories', 0);
        $this->assertDatabaseCount('admin_audit_logs', 0);
    }

    public function test_legacy_api_alias_updates_the_status(): void
    {
        [$token, $application] = $this->authorizedApplication();

        $this->withToken($token)
            ->postJson('/api/admin/dossiers/'.$application->reference.'/status', ['status' => 'rejected'])
            ->assertOk()
            ->assertJsonPath('item.status', 'rejected');
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_repeating_the_current_status_is_an_accepted_no_op(): void
    {
        [$token, $application] = $this->authorizedApplication();

        $this->withToken($token)
            ->postJson('/api/v1/admin/dossiers/'.$application->reference.'/status', ['status' => 'new'])
            ->assertOk()
            ->assertJsonPath('item.status', 'new')
            ->assertJsonPath('item.statusHistory', []);

        $this->assertDatabaseCount('application_status_histories', 0);
        $this->assertDatabaseHas('admin_audit_logs', [
            'action' => 'update_status',
            'resource_id' => $application->reference,
        ]);
    }

    /** @return array{string, Application, User} */
    private function authorizedApplication(): array
    {
        $admin = User::factory()->create(['is_admin' => true, 'can_update_submission_status' => true]);
        $application = Application::factory()->create();

        return [$admin->createToken('test')->plainTextToken, $application, $admin];
    }
}
