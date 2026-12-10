<?php

// Vérifie que le garde accepte uniquement les paramètres de la base MySQL de test et rejette les
// substitutions hors contexte.

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;
use RuntimeException;
use Tests\Support\TestDatabaseGuard;

class TestDatabaseGuardTest extends TestCase
{
    public function test_guard_accepts_only_the_declared_test_environment(): void
    {
        TestDatabaseGuard::assertSafe($this->safeEnvironment());

        $this->assertTrue(true);
    }

    public function test_guard_rejects_an_environment_other_than_testing(): void
    {
        $environment = $this->safeEnvironment();
        $environment['APP_ENV'] = 'production';

        $this->expectException(RuntimeException::class);
        TestDatabaseGuard::assertSafe($environment);
    }

    public function test_guard_rejects_a_database_outside_the_exact_allowlist(): void
    {
        $environment = $this->safeEnvironment();
        $environment['DB_DATABASE'] = 'daara';

        $this->expectException(RuntimeException::class);
        TestDatabaseGuard::assertSafe($environment);
    }

    public function test_process_guard_allows_database_values_to_come_from_env_testing(): void
    {
        TestDatabaseGuard::assertProcessOverridesSafe([
            'APP_ENV' => 'testing',
            'DB_CONNECTION' => '',
            'DB_DATABASE' => '',
        ], 'synthetic-test-secret');

        $this->assertTrue(true);
    }

    public function test_process_guard_rejects_an_unsafe_database_override(): void
    {
        $this->expectException(RuntimeException::class);
        TestDatabaseGuard::assertProcessOverridesSafe([
            'APP_ENV' => 'testing',
            'DB_DATABASE' => 'daara',
        ], 'synthetic-test-secret');
    }

    public function test_process_guard_rejects_an_environment_other_than_testing(): void
    {
        $this->expectException(RuntimeException::class);
        TestDatabaseGuard::assertProcessOverridesSafe([
            'APP_ENV' => 'production',
        ], 'synthetic-test-secret');
    }

    /** @return array<string, string> */
    private function safeEnvironment(): array
    {
        return [
            'APP_ENV' => 'testing',
            'DB_CONNECTION' => 'mysql',
            'DB_HOST' => '127.0.0.1',
            'DB_PORT' => '3306',
            'DB_DATABASE' => 'daara_test_phase6',
            'DB_USERNAME' => 'daara_test',
            'DB_PASSWORD' => 'synthetic-test-secret',
            'DB_URL' => '',
            'DATABASE_URL' => '',
            'DB_SOCKET' => '',
        ];
    }
}
