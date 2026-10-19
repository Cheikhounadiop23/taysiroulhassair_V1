<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class CreateAdminCommandTest extends TestCase
{
    use RefreshDatabase;

    public function test_command_creates_an_admin_with_a_hashed_password(): void
    {
        $this->artisan('app:create-admin')
            ->expectsQuestion('Adresse e-mail administrateur', 'ADMIN@example.test')
            ->expectsQuestion('Mot de passe administrateur (12 caractères minimum)', 'Example-Secure-Password-123!')
            ->expectsQuestion('Confirmer le mot de passe', 'Example-Secure-Password-123!')
            ->expectsOutput('Compte administrateur créé.')
            ->assertExitCode(0);

        $admin = User::query()->sole();
        $this->assertSame('admin@example.test', $admin->email);
        $this->assertSame('admin', $admin->username);
        $this->assertTrue($admin->is_admin);
        $this->assertTrue($admin->is_active);
        $this->assertTrue(Hash::check('Example-Secure-Password-123!', $admin->hashed_password));
    }
}
