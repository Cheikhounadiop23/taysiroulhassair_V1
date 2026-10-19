<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Mockery;
use Tests\TestCase;

class CheckEnvironmentTest extends TestCase
{
    public function test_production_check_flags_local_cors_and_never_prints_mail_values(): void
    {
        $connection = Mockery::mock();
        $connection->shouldReceive('select')->once()->with('select 1')->andReturn([]);
        DB::shouldReceive('connection')->once()->with('mysql')->andReturn($connection);

        config([
            'app.env' => 'production',
            'app.key' => 'test-key',
            'database.default' => 'mysql',
            'database.connections.mysql.database' => 'test_database',
            'database.connections.mysql.username' => 'test_user',
            'database.connections.mysql.password' => 'db-secret-sentinel',
            'daara.consent_version' => 'test-consent-v1',
            'daara.admin_notification_email' => 'recipient-secret@example.test',
            'cors.allowed_origins' => ['https://daara.example.test', 'http://localhost:3000'],
            'trustedproxy.proxies' => null,
            'mail.default' => 'smtp',
            'mail.mailers.smtp.host' => 'smtp-secret-host',
            'mail.mailers.smtp.username' => 'smtp-user-sentinel',
            'mail.mailers.smtp.password' => 'smtp-password-sentinel',
        ]);
        $this->app['env'] = 'production';

        $this->assertSame(1, Artisan::call('app:check-environment'));
        $output = Artisan::output();

        $this->assertStringContainsString('Origines CORS de production définies sans origine locale', $output);
        $this->assertStringContainsString('Paramètres SMTP présents (valeurs masquées)', $output);
        $this->assertStringContainsString('Destinataire administratif configuré : oui (adresse masquée)', $output);
        $this->assertStringContainsString('SAPI PHP : cli', $output);
        foreach ([
            'db-secret-sentinel', 'recipient-secret@example.test', 'smtp-secret-host',
            'smtp-user-sentinel', 'smtp-password-sentinel',
        ] as $secret) {
            $this->assertStringNotContainsString($secret, $output);
        }
    }
}
