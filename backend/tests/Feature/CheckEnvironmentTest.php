<?php

// Établit les diagnostics attendus de la commande de contrôle selon les paramètres disponibles et le
// contexte de déploiement.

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
            'mail.mailers.smtp.host' => 'smtp-relay.brevo.com',
            'mail.mailers.smtp.port' => 587,
            'mail.mailers.smtp.scheme' => 'smtp',
            'mail.mailers.smtp.username' => 'smtp-user-sentinel',
            'mail.mailers.smtp.password' => 'smtp-password-sentinel',
            'mail.from.address' => 'sender@example.test',
        ]);
        $this->app['env'] = 'production';

        $this->assertSame(1, Artisan::call('app:check-environment'));
        $output = Artisan::output();

        $this->assertStringContainsString('Origines CORS de production définies sans origine locale', $output);
        $this->assertStringContainsString('Paramètres SMTP valides (valeurs masquées)', $output);
        $this->assertStringContainsString('Destinataire administratif défini (adresse masquée)', $output);
        $this->assertStringContainsString('SAPI PHP : cli', $output);
        foreach ([
            'db-secret-sentinel', 'recipient-secret@example.test',
            'smtp-user-sentinel', 'smtp-password-sentinel',
        ] as $secret) {
            $this->assertStringNotContainsString($secret, $output);
        }
    }

    public function test_production_check_fails_when_admin_recipient_is_missing(): void
    {
        $connection = Mockery::mock();
        $connection->shouldReceive('select')->once()->with('select 1')->andReturn([]);
        DB::shouldReceive('connection')->once()->with('mysql')->andReturn($connection);

        config([
            'app.key' => 'test-key',
            'database.default' => 'mysql',
            'database.connections.mysql.database' => 'test_database',
            'database.connections.mysql.username' => 'test_user',
            'database.connections.mysql.password' => 'db-secret-sentinel',
            'daara.consent_version' => 'test-consent-v1',
            'daara.admin_notification_email' => null,
            'cors.allowed_origins' => ['https://daara.example.test'],
            'mail.default' => 'smtp',
        ]);
        $this->app['env'] = 'production';

        $this->assertSame(1, Artisan::call('app:check-environment'));
        $output = Artisan::output();

        $this->assertStringContainsString('Destinataire administratif défini (adresse masquée)', $output);
        $this->assertStringContainsString('Paramètres SMTP manquants ou invalides (valeurs masquées)', $output);
        $this->assertStringNotContainsString('db-secret-sentinel', $output);
        $this->assertStringNotContainsString('recipient-secret@example.test', $output);
    }
}
