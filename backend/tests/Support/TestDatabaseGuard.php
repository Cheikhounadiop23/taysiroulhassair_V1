<?php

// Garde-fou des tests utilisant MySQL. Valide le contexte de test avant toute manipulation de schéma ou de
// données afin de protéger les autres bases.

namespace Tests\Support;

use Dotenv\Dotenv;
use RuntimeException;

final class TestDatabaseGuard
{
    /** @var array<string, string> */
    private const EXPECTED = [
        'APP_ENV' => 'testing',
        'DB_CONNECTION' => 'mysql',
        'DB_HOST' => '127.0.0.1',
        'DB_PORT' => '3306',
        'DB_DATABASE' => 'daara_test_phase6',
        'DB_USERNAME' => 'daara_test',
        'DB_URL' => '',
        'DATABASE_URL' => '',
        'DB_SOCKET' => '',
    ];

    /** @param array<string, mixed> $environment */
    public static function assertProcessOverridesSafe(array $environment, string $testingPassword): void
    {
        if (($environment['APP_ENV'] ?? '') !== 'testing') {
            throw new RuntimeException('Tests refusés : APP_ENV doit être testing.');
        }

        foreach (self::EXPECTED as $key => $expected) {
            if ($key === 'APP_ENV') {
                continue;
            }

            $value = (string) ($environment[$key] ?? '');
            if ($value !== '' && $value !== $expected) {
                throw new RuntimeException("Tests refusés : surcharge {$key} non autorisée. Seule la base daara_test_phase6 est autorisée.");
            }
        }

        $passwordOverride = (string) ($environment['DB_PASSWORD'] ?? '');
        if ($passwordOverride !== '' && ! hash_equals($testingPassword, $passwordOverride)) {
            throw new RuntimeException('Tests refusés : une surcharge locale du mot de passe ne correspond pas à .env.testing.');
        }
    }

    /** @param array<string, mixed> $environment */
    public static function assertSafe(array $environment, bool $requirePassword = true): void
    {
        foreach (self::EXPECTED as $key => $expected) {
            if ((string) ($environment[$key] ?? '') !== $expected) {
                throw new RuntimeException("Tests refusés : configuration {$key} non autorisée. Seule la base daara_test_phase6 est autorisée.");
            }
        }

        if ($requirePassword && trim((string) ($environment['DB_PASSWORD'] ?? '')) === '') {
            throw new RuntimeException('Tests refusés : mot de passe absent dans la configuration locale de test.');
        }
    }

    /** @return array<string, string> */
    public static function assertTestingEnvironmentFile(string $path): array
    {
        if (! is_file($path)) {
            throw new RuntimeException('Tests refusés : backend/.env.testing est introuvable.');
        }

        $contents = file_get_contents($path);
        if ($contents === false) {
            throw new RuntimeException('Tests refusés : backend/.env.testing est illisible.');
        }

        $environment = Dotenv::parse($contents);
        self::assertSafe($environment);

        return $environment;
    }
}
