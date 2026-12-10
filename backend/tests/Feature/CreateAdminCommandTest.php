<?php

// Exerce la commande de création d’un compte et contrôle ses entrées, les droits sélectionnés et le
// résultat persistant.

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class CreateAdminCommandTest extends TestCase
{
    use RefreshDatabase;

    // Exécute la commande dans le contexte préparé et vérifie son code de retour, utilisé également par les
    // scripts d’exploitation.
    public function test_command_creates_an_admin_with_a_hashed_password(): void
    {
        $this->artisan('app:create-admin')
            ->expectsQuestion('Adresse e-mail administrateur', 'ADMIN@example.test')
            ->expectsQuestion('Nom complet administrateur', 'Synthetic Admin')
            ->expectsQuestion('Mot de passe administrateur (12 caractères minimum)', 'Example-Secure-Password-123!')
            ->expectsQuestion('Confirmer le mot de passe', 'Example-Secure-Password-123!')
            ->expectsConfirmation('Accorder le téléchargement des pièces jointes ?', 'no')
            ->expectsConfirmation('Accorder la modification du statut des candidatures ?', 'no')
            ->expectsConfirmation('Accorder la suppression définitive des dossiers ?', 'no')
            ->expectsOutput('Compte administrateur créé.')
            ->assertExitCode(0);

        $admin = User::query()->sole();
        $this->assertSame('Synthetic Admin', $admin->name);
        $this->assertSame('admin@example.test', $admin->email);
        $this->assertSame('admin', $admin->username);
        $this->assertTrue($admin->is_admin);
        $this->assertTrue($admin->is_active);
        $this->assertFalse($admin->can_download_documents);
        $this->assertFalse($admin->can_update_submission_status);
        $this->assertFalse($admin->can_delete_submissions);
        $this->assertTrue(Hash::check('Example-Secure-Password-123!', $admin->hashed_password));
    }

    // Exécute la commande dans le contexte préparé et vérifie son code de retour, utilisé également par les
    // scripts d’exploitation.
    public function test_command_can_explicitly_grant_document_download_permission(): void
    {
        $this->artisan('app:create-admin')
            ->expectsQuestion('Adresse e-mail administrateur', 'DOWNLOAD@example.test')
            ->expectsQuestion('Nom complet administrateur', 'Synthetic Download Admin')
            ->expectsQuestion('Mot de passe administrateur (12 caractères minimum)', 'Example-Secure-Password-123!')
            ->expectsQuestion('Confirmer le mot de passe', 'Example-Secure-Password-123!')
            ->expectsConfirmation('Accorder le téléchargement des pièces jointes ?', 'yes')
            ->expectsConfirmation('Accorder la modification du statut des candidatures ?', 'no')
            ->expectsConfirmation('Accorder la suppression définitive des dossiers ?', 'no')
            ->assertExitCode(0);

        $this->assertTrue(User::query()->where('email', 'download@example.test')->sole()->can_download_documents);
    }

    // Exécute la commande dans le contexte préparé et vérifie son code de retour, utilisé également par les
    // scripts d’exploitation.
    public function test_command_can_explicitly_grant_status_update_permission(): void
    {
        $this->artisan('app:create-admin')
            ->expectsQuestion('Adresse e-mail administrateur', 'STATUS@example.test')
            ->expectsQuestion('Nom complet administrateur', 'Synthetic Status Admin')
            ->expectsQuestion('Mot de passe administrateur (12 caractères minimum)', 'Example-Secure-Password-123!')
            ->expectsQuestion('Confirmer le mot de passe', 'Example-Secure-Password-123!')
            ->expectsConfirmation('Accorder le téléchargement des pièces jointes ?', 'no')
            ->expectsConfirmation('Accorder la modification du statut des candidatures ?', 'yes')
            ->expectsConfirmation('Accorder la suppression définitive des dossiers ?', 'no')
            ->assertExitCode(0);

        $admin = User::query()->where('email', 'status@example.test')->sole();
        $this->assertFalse($admin->can_download_documents);
        $this->assertTrue($admin->can_update_submission_status);
    }

    public function test_database_default_does_not_grant_admin_privileges(): void
    {
        DB::table('users')->insert([
            'username' => 'ordinary-user',
            'email' => 'ordinary@example.test',
            'hashed_password' => Hash::make('Synthetic-Password-123!'),
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $this->assertFalse(User::query()->where('email', 'ordinary@example.test')->sole()->is_admin);
        $this->assertFalse(User::factory()->create()->is_admin);
        $this->assertFalse(User::factory()->create()->can_update_submission_status);
        $this->assertFalse(User::factory()->create()->can_delete_submissions);
    }
}
