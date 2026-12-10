<?php

// Vérifie les contraintes et évolutions du schéma sur la base MySQL dédiée aux tests.

namespace Tests\Feature;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class SchemaMigrationTest extends TestCase
{
    public function test_project_migrations_run_and_can_be_rolled_back_and_reapplied(): void
    {
        Artisan::call('migrate:fresh', ['--force' => true]);

        foreach (['users', 'contacts', 'pre_registrations', 'club_joins', 'applications', 'application_files', 'application_status_histories'] as $table) {
            $this->assertTrue(Schema::hasTable($table), "Missing table {$table}");
        }

        $migrationCount = DB::table('migrations')->count();
        $this->assertGreaterThan(0, $migrationCount);
        Artisan::call('migrate:rollback', ['--step' => $migrationCount, '--force' => true]);
        $this->assertFalse(Schema::hasTable('application_status_histories'));
        $this->assertFalse(Schema::hasTable('users'));

        Artisan::call('migrate', ['--force' => true]);
        $this->assertTrue(Schema::hasTable('application_status_histories'));
        $this->assertTrue(Schema::hasTable('users'));
    }
}
