<?php

// Vérifie la réponse de la racine Laravel et les métadonnées utilisées pour identifier le service et sa
// version de route.

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertOk()
            ->assertJsonPath('service', 'Daara Taysiroul Hassir API')
            ->assertJsonPath('api', '/api/v1');
    }
}
