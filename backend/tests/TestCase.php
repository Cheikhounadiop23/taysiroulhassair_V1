<?php

// Classe de base des tests Laravel. Le bootstrap établit l’application utilisée par le scénario et contrôle
// l’isolement de la base des tests concernés.

namespace Tests;

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Tests\Support\TestDatabaseGuard;

abstract class TestCase extends BaseTestCase
{
    // Crée une candidature avec son état initial en utilisant le générateur de références commun.
    public function createApplication(): Application
    {
        $basePath = Application::inferBasePath();
        $processEnvironment = [];

        foreach (['APP_ENV', 'DB_CONNECTION', 'DB_HOST', 'DB_PORT', 'DB_DATABASE', 'DB_USERNAME', 'DB_PASSWORD', 'DB_URL', 'DATABASE_URL', 'DB_SOCKET'] as $key) {
            $value = getenv($key);
            $processEnvironment[$key] = $value === false
                ? (string) ($_ENV[$key] ?? $_SERVER[$key] ?? '')
                : $value;
        }

        $testingEnvironment = TestDatabaseGuard::assertTestingEnvironmentFile($basePath.'/.env.testing');
        TestDatabaseGuard::assertProcessOverridesSafe($processEnvironment, $testingEnvironment['DB_PASSWORD']);
        putenv('DB_PASSWORD='.$testingEnvironment['DB_PASSWORD']);
        $_ENV['DB_PASSWORD'] = $testingEnvironment['DB_PASSWORD'];
        $_SERVER['DB_PASSWORD'] = $testingEnvironment['DB_PASSWORD'];

        $app = require $basePath.'/bootstrap/app.php';
        $app->make(Kernel::class)->bootstrap();

        TestDatabaseGuard::assertSafe([
            'APP_ENV' => $app->environment(),
            'DB_CONNECTION' => config('database.default'),
            'DB_HOST' => config('database.connections.mysql.host'),
            'DB_PORT' => (string) config('database.connections.mysql.port'),
            'DB_DATABASE' => config('database.connections.mysql.database'),
            'DB_USERNAME' => config('database.connections.mysql.username'),
            'DB_PASSWORD' => config('database.connections.mysql.password'),
            'DB_URL' => config('database.connections.mysql.url') ?? '',
            'DATABASE_URL' => config('database.connections.mysql.url') ?? '',
            'DB_SOCKET' => config('database.connections.mysql.unix_socket') ?? '',
        ]);

        return $app;
    }
}
