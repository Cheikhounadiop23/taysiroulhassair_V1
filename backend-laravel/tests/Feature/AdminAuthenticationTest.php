<?php

namespace Tests\Feature;

use App\Models\User;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class AdminAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_login_with_a_form_and_receive_an_expiring_token(): void
    {
        $user = User::factory()->create([
            'username' => 'admin-login',
            'is_admin' => true,
            'can_download_documents' => true,
        ]);

        $response = $this->login('admin-login', 'Synthetic-Test-Password-123!');

        $response->assertOk()->assertJsonStructure(['access_token', 'token_type'])->assertJsonPath('token_type', 'bearer');
        $storedToken = $user->tokens()->sole();
        $this->assertSame('admin-api', $storedToken->name);
        $this->assertTrue($storedToken->expires_at->betweenIncluded(now()->addHours(8)->subSeconds(2), now()->addHours(8)));
        $this->assertDatabaseHas('personal_access_tokens', [
            'tokenable_id' => $user->id,
            'name' => 'admin-api',
        ]);
    }

    public function test_login_returns_the_same_generic_refusal_for_invalid_non_admin_and_inactive_accounts(): void
    {
        User::factory()->create(['username' => 'member-login', 'is_admin' => false]);
        User::factory()->create(['username' => 'inactive-login', 'is_admin' => true, 'is_active' => false]);

        $unknown = $this->login('unknown-login', 'Synthetic-Test-Password-123!');
        $wrongPassword = $this->login('member-login', 'incorrect');
        $nonAdmin = $this->login('member-login', 'Synthetic-Test-Password-123!');
        $inactive = $this->login('inactive-login', 'Synthetic-Test-Password-123!');

        $unknown->assertUnauthorized();
        $this->assertSame($unknown->getContent(), $wrongPassword->getContent());
        $this->assertSame($unknown->getContent(), $nonAdmin->getContent());
        $this->assertSame($unknown->getContent(), $inactive->getContent());
    }

    public function test_login_rate_limit_is_applied_by_ip_and_by_identifier(): void
    {
        for ($attempt = 0; $attempt < 5; $attempt++) {
            $this->login('unknown-'.$attempt, 'wrong', '198.51.100.10')->assertUnauthorized();
        }
        $this->login('another-username', 'wrong', '198.51.100.10')->assertTooManyRequests();

        for ($attempt = 0; $attempt < 5; $attempt++) {
            $this->login('same-identifier', 'wrong', '198.51.100.'.(20 + $attempt))->assertUnauthorized();
        }
        $this->login('same-identifier', 'wrong', '198.51.100.29')->assertTooManyRequests();
    }

    public function test_expired_token_is_rejected_after_eight_hours(): void
    {
        $user = User::factory()->create(['is_admin' => true]);
        $issued = Carbon::parse('2026-10-20 12:00:00');
        Carbon::setTestNow($issued);
        $token = $user->createToken('test', ['*'], now()->addHours(8))->plainTextToken;
        Carbon::setTestNow($issued->copy()->addHours(8)->addSecond());

        try {
            $this->withToken($token)->getJson('/api/v1/auth/me')->assertUnauthorized();
        } finally {
            Carbon::setTestNow();
        }
    }

    public function test_logout_revokes_the_current_token(): void
    {
        $user = User::factory()->create(['is_admin' => true]);
        $token = $user->createToken('test', ['*'], now()->addHours(8))->plainTextToken;

        $this->withToken($token)->postJson('/api/v1/auth/logout')->assertOk()->assertJson(['ok' => true]);
        Auth::forgetGuards();
        $this->withToken($token)->getJson('/api/v1/auth/me')->assertUnauthorized();
        $this->assertDatabaseCount('personal_access_tokens', 0);
    }

    public function test_me_returns_only_the_admin_profile_and_download_permission(): void
    {
        $user = User::factory()->create(['is_admin' => true, 'can_download_documents' => true]);
        $token = $user->createToken('test', ['*'], now()->addHours(8))->plainTextToken;

        $this->withToken($token)->getJson('/api/v1/auth/me')->assertOk()->assertExactJson([
            'id' => $user->id,
            'nom' => $user->name,
            'username' => $user->username,
            'email' => $user->email,
            'is_admin' => true,
            'can_download_documents' => true,
        ]);
    }

    public function test_failed_login_does_not_write_credentials_to_logs(): void
    {
        Log::spy();

        $this->login('no-such-user', 'Password-that-must-not-be-logged')->assertUnauthorized();

        Log::shouldNotHaveReceived('debug');
        Log::shouldNotHaveReceived('info');
        Log::shouldNotHaveReceived('notice');
        Log::shouldNotHaveReceived('warning');
        Log::shouldNotHaveReceived('error');
        Log::shouldNotHaveReceived('critical');
        Log::shouldNotHaveReceived('alert');
        Log::shouldNotHaveReceived('emergency');
        Log::shouldNotHaveReceived('log');
    }

    public function test_cors_preflight_allows_the_authorization_header(): void
    {
        $origin = config('cors.allowed_origins.0');
        $response = $this->call('OPTIONS', '/api/v1/auth/login', [], [], [], [
            'HTTP_ORIGIN' => $origin,
            'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
            'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'authorization,content-type',
        ]);

        $response->assertNoContent();
        $response->assertHeader('Access-Control-Allow-Origin', $origin);
        $this->assertStringContainsString('authorization', strtolower((string) $response->headers->get('Access-Control-Allow-Headers')));
    }

    private function login(string $username, string $password, string $ip = '203.0.113.50')
    {
        return $this->call('POST', '/api/v1/auth/login', [
            'username' => $username,
            'password' => $password,
        ], [], [], [
            'CONTENT_TYPE' => 'application/x-www-form-urlencoded',
            'HTTP_ACCEPT' => 'application/json',
            'REMOTE_ADDR' => $ip,
        ]);
    }
}
