<?php

// Vérifie le statut et le corps du diagnostic HTTP lorsque la base répond ou que sa connexion échoue.

namespace Tests\Feature;

use Illuminate\Support\Facades\DB;
use PDOException;
use Tests\TestCase;

class HealthEndpointTest extends TestCase
{
    public function test_health_returns_ok_when_database_query_succeeds(): void
    {
        $response = $this->getJson('/api/v1/health');

        $response->assertOk()
            ->assertExactJson(['status' => 'ok', 'database' => 'up']);
    }

    public function test_health_returns_service_unavailable_without_database_details(): void
    {
        DB::shouldReceive('select')
            ->once()
            ->with('select 1')
            ->andThrow(new PDOException('private database host and credentials'));

        $response = $this->getJson('/api/v1/health');

        $response->assertStatus(503)
            ->assertExactJson(['status' => 'error', 'database' => 'down'])
            ->assertDontSee('private database host and credentials');
    }
}
