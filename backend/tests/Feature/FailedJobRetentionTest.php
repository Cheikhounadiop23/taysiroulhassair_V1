<?php

// Vérifie l’enregistrement et l’exécution du nettoyage des échecs de file dans le cadre de la durée
// configurée.

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schedule;
use Illuminate\Support\Str;
use Tests\TestCase;

class FailedJobRetentionTest extends TestCase
{
    use RefreshDatabase;

    // Prépare le contexte commun au scénario avant l’action vérifiée. PHPUnit appelle cette méthode pour
    // chaque test de la classe.
    protected function setUp(): void
    {
        parent::setUp();

        config([
            'daara.failed_job_retention_days' => 30,
            'queue.failed.driver' => 'database-uuids',
            'queue.failed.database' => 'mysql',
            'queue.failed.table' => 'failed_jobs',
        ]);
    }

    // Vérifie la réponse et l’absence en base de l’enregistrement visé. Une réponse correcte seule
    // laisserait passer un effet de bord persistant.
    public function test_prune_failed_removes_only_rows_older_than_configured_retention(): void
    {
        $oldId = $this->insertFailedJob(now()->subDays(31));
        $recentId = $this->insertFailedJob(now()->subDays(29));

        $this->artisan('queue:prune-failed', ['--hours' => 30 * 24])->assertExitCode(0);

        $this->assertDatabaseMissing('failed_jobs', ['id' => $oldId]);
        $this->assertDatabaseHas('failed_jobs', ['id' => $recentId]);
    }

    public function test_failed_job_prune_is_scheduled_daily_with_configured_retention(): void
    {
        $event = collect(Schedule::events())->first(
            fn (object $event): bool => str_contains((string) $event->command, 'queue:prune-failed'),
        );

        $this->assertNotNull($event);
        $this->assertSame('0 0 * * *', $event->expression);
        $this->assertStringContainsString('--hours=720', $event->command);
    }

    private function insertFailedJob(Carbon $failedAt): int
    {
        return (int) DB::table('failed_jobs')->insertGetId([
            'uuid' => (string) Str::uuid(),
            'connection' => 'database',
            'queue' => 'default',
            'payload' => '{}',
            'exception' => 'Sanitized test exception',
            'failed_at' => $failedAt,
        ]);
    }
}
