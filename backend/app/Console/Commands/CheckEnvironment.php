<?php

// Commande Artisan CheckEnvironment. Le nom console définit le point d’entrée opérateur et le code de retour
// résume le résultat de son exécution.

declare(strict_types=1);

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Throwable;

final class CheckEnvironment extends Command
{
    protected $signature = 'app:check-environment';

    protected $description = 'Vérifie PHP, MySQL, les variables requises, le stockage et les limites de téléversement.';

    /** @var list<string> */
    private array $failures = [];

    // Point d’entrée appelé par Laravel. Les premières vérifications établissent si le traitement peut
    // avancer dans le contexte courant.
    public function handle(): int
    {
        $this->checkPhpVersion();
        $this->checkExtensions();
        $this->checkRequiredConfiguration();
        $this->checkDatabase();
        $this->checkStorage();
        $this->checkUploadLimits();
        $this->checkDeploymentConfiguration();

        if ($this->failures !== []) {
            $this->newLine();
            $this->error('Environnement incomplet : '.count($this->failures).' vérification(s) en échec.');

            return self::FAILURE;
        }

        $this->newLine();
        $this->info('Toutes les vérifications bloquantes sont réussies.');

        return self::SUCCESS;
    }

    private function checkPhpVersion(): void
    {
        $version = PHP_VERSION;
        $valid = version_compare($version, '8.3.0', '>=');
        $this->report($valid, "PHP {$version} (minimum 8.3)");
    }

    private function checkExtensions(): void
    {
        foreach (['pdo_mysql', 'mbstring', 'openssl', 'fileinfo', 'curl', 'zip', 'gd', 'ctype', 'dom', 'filter', 'hash', 'json', 'pcre', 'session', 'tokenizer', 'xml'] as $extension) {
            $this->report(extension_loaded($extension), "Extension PHP {$extension}");
        }
    }

    private function checkRequiredConfiguration(): void
    {
        foreach ([
            'APP_KEY' => (string) config('app.key'),
            'DB_DATABASE' => (string) config('database.connections.mysql.database'),
            'DB_USERNAME' => (string) config('database.connections.mysql.username'),
            'DB_PASSWORD' => (string) config('database.connections.mysql.password'),
            'CONSENT_VERSION' => (string) config('daara.consent_version'),
        ] as $name => $value) {
            $this->report($value !== '', "Variable {$name} définie");
        }

        $this->report(config('database.default') === 'mysql', 'DB_CONNECTION=mysql (MySQL est la base locale requise)');
    }

    private function checkDatabase(): void
    {
        try {
            DB::connection('mysql')->select('select 1');
            $this->report(true, 'Connexion MySQL');
        } catch (Throwable $exception) {
            $this->report(false, 'Connexion MySQL ('.class_basename($exception).')');
        }
    }

    private function checkStorage(): void
    {
        $directory = storage_path('app/private');

        if (! is_dir($directory) && ! mkdir($directory, 0770, true) && ! is_dir($directory)) {
            $this->report(false, 'Création du stockage privé');

            return;
        }

        $probe = $directory.DIRECTORY_SEPARATOR.'.write-check-'.bin2hex(random_bytes(8));
        $written = @file_put_contents($probe, 'ok');
        $removed = $written !== false && @unlink($probe);
        $this->report($removed, 'Écriture dans storage/app/private');
    }

    // Compare les paramètres du SAPI courant aux limites applicatives. En CLI, ce résultat caractérise le
    // processus qui exécute la commande.
    private function checkUploadLimits(): void
    {
        $maxFileBytes = $this->iniToBytes((string) ini_get('upload_max_filesize'));
        $postBytes = $this->iniToBytes((string) ini_get('post_max_size'));
        $maxFiles = (int) ini_get('max_file_uploads');
        $requiredFiles = (int) config('daara.upload_max_files');
        $requiredFileBytes = 5 * 1024 * 1024;
        $requiredPostMb = (int) config('daara.upload_max_total_mb') + 5;
        $requiredPostBytes = $requiredPostMb * 1024 * 1024;

        $this->report($maxFileBytes >= $requiredFileBytes, 'upload_max_filesize >= 5M (valeur courante : '.ini_get('upload_max_filesize').')');
        $this->report($postBytes >= $requiredPostBytes, 'post_max_size >= '.$requiredPostMb.'M (limite totale + marge multipart; valeur courante : '.ini_get('post_max_size').')');
        $this->report($maxFiles >= $requiredFiles, "max_file_uploads >= {$requiredFiles} (valeur courante : {$maxFiles})");
        $this->line('<fg=gray>INFO</> memory_limit : '.ini_get('memory_limit'));
        $this->line('<fg=gray>INFO</> SAPI PHP : '.PHP_SAPI);
    }

    // Évalue les réglages de déploiement et de messagerie en produisant des diagnostics sans afficher les
    // valeurs secrètes.
    private function checkDeploymentConfiguration(): void
    {
        $origins = array_values(array_filter((array) config('cors.allowed_origins'), 'is_string'));
        $hasLocalOrigin = collect($origins)->contains(fn (string $origin): bool => preg_match(
            '~^https?://(?:localhost|127(?:\.\d{1,3}){3}|\[::1\])(?::\d+)?$~i',
            trim($origin),
        ) === 1);
        $hasWildcardOrigin = in_array('*', $origins, true);

        if (app()->environment('production')) {
            $this->report(! (bool) config('app.debug'), 'APP_DEBUG=false');
            $this->report(
                $origins !== [] && ! $hasLocalOrigin && ! $hasWildcardOrigin,
                'Origines CORS de production définies sans origine locale ni joker',
            );
        } else {
            $this->line('<fg=gray>INFO</> Origines CORS configurées : '.count($origins));
        }

        $trustedProxies = config('trustedproxy.proxies');
        $proxyConfigured = is_array($trustedProxies)
            ? $trustedProxies !== []
            : is_string($trustedProxies) && trim($trustedProxies) !== '';
        $this->line('<fg=gray>INFO</> Proxies de confiance explicitement configurés : '.($proxyConfigured ? 'oui' : 'non; à confirmer selon l’hébergeur'));

        $recipient = trim((string) config('daara.admin_notification_email'));
        $recipientConfigured = filter_var($recipient, FILTER_VALIDATE_EMAIL) !== false;
        if (app()->environment('production')) {
            $this->report($recipientConfigured, 'Destinataire administratif défini (adresse masquée)');
        } else {
            $this->line('<fg=gray>INFO</> Destinataire administratif configuré : '.($recipientConfigured ? 'oui (adresse masquée)' : 'non'));
        }

        if (config('mail.default') !== 'smtp') {
            if (app()->environment('production')) {
                $this->report(false, 'Mailer SMTP requis en production');
            } else {
                $this->line('<fg=gray>INFO</> SMTP non sélectionné; mailer actif : '.(string) config('mail.default'));
            }

            return;
        }

        $smtp = (array) config('mail.mailers.smtp', []);
        $smtpHost = trim((string) ($smtp['host'] ?? ''));
        $smtpPort = filter_var($smtp['port'] ?? null, FILTER_VALIDATE_INT);
        $smtpUsername = trim((string) ($smtp['username'] ?? ''));
        $smtpPassword = trim((string) ($smtp['password'] ?? ''));
        $smtpScheme = strtolower(trim((string) ($smtp['scheme'] ?? '')));
        $smtpUrl = trim((string) ($smtp['url'] ?? ''));
        $sender = trim((string) config('mail.from.address'));
        $smtpConfigured = strtolower($smtpHost) === 'smtp-relay.brevo.com'
            && is_int($smtpPort) && $smtpPort >= 1 && $smtpPort <= 65535
            && (($smtpPort === 587 && $smtpScheme === 'smtp') || ($smtpPort === 465 && $smtpScheme === 'smtps'))
            && $smtpUrl === ''
            && $this->isConfiguredSecret($smtpUsername)
            && $this->isConfiguredSecret($smtpPassword)
            && filter_var($sender, FILTER_VALIDATE_EMAIL) !== false;
        $this->report(
            $smtpConfigured,
            $smtpConfigured ? 'Paramètres SMTP valides (valeurs masquées)' : 'Paramètres SMTP manquants ou invalides (valeurs masquées)',
        );
    }

    private function isConfiguredSecret(string $value): bool
    {
        return $value !== ''
            && strtolower($value) !== 'null'
            && ! str_starts_with($value, '__')
            && ! str_ends_with($value, '__');
    }

    private function iniToBytes(string $value): int
    {
        $value = trim($value);

        if ($value === '-1') {
            return PHP_INT_MAX;
        }

        if (! preg_match('/^(\d+(?:\.\d+)?)\s*([KMG]?)$/i', $value, $matches)) {
            return 0;
        }

        $bytes = (float) $matches[1];
        $power = match (strtoupper($matches[2])) {
            'G' => 3,
            'M' => 2,
            'K' => 1,
            default => 0,
        };

        return (int) ($bytes * (1024 ** $power));
    }

    private function report(bool $passed, string $message): void
    {
        if ($passed) {
            $this->components->info($message);

            return;
        }

        $this->components->error($message);
        $this->failures[] = $message;
    }
}
