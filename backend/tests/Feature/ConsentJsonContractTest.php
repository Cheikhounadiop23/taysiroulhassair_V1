<?php

// Vérifie les valeurs de consentement acceptées et refusées par les contrats JSON des demandes publiques.

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ConsentJsonContractTest extends TestCase
{
    use RefreshDatabase;

    // Prépare le contexte commun au scénario avant l’action vérifiée. PHPUnit appelle cette méthode pour
    // chaque test de la classe.
    protected function setUp(): void
    {
        parent::setUp();

        config(['daara.consent_version' => 'test-consent-v1']);
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_pre_registration_json_contract_uses_boolean_consent(): void
    {
        $response = $this->postJson('/api/v1/pre-registrations', [
            'email' => 'pre-registration@example.test',
            'consent' => true,
        ]);

        $response->assertOk()->assertJsonStructure(['id', 'reference', 'createdAt']);
        $this->assertDatabaseHas('pre_registrations', [
            'email' => 'pre-registration@example.test',
            'consent' => true,
            'consent_version' => 'test-consent-v1',
        ]);
    }

    // Vérifie le résultat visible et les valeurs effectivement enregistrées. Les assertions SQL distinguent
    // acceptation HTTP et persistance métier.
    public function test_application_json_contract_uses_boolean_rgpd_checked(): void
    {
        $response = $this->postJson('/api/v1/applications', $this->applicationPayload(true));

        $response->assertOk()->assertJsonStructure(['id', 'reference', 'createdAt']);
        $this->assertDatabaseHas('applications', [
            'email' => 'application@example.test',
            'rgpd_checked' => true,
            'consent_version' => 'test-consent-v1',
        ]);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_json_false_consent_is_rejected_for_both_contracts(): void
    {
        $this->postJson('/api/v1/pre-registrations', [
            'email' => 'pre-registration-false@example.test',
            'consent' => false,
        ])->assertUnprocessable()->assertJsonStructure(['details' => ['errors' => ['consent']]]);

        $this->postJson('/api/v1/applications', $this->applicationPayload(false))
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['rgpdChecked']]]);

        $this->assertDatabaseCount('pre_registrations', 0);
        $this->assertDatabaseCount('applications', 0);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_json_consent_does_not_accept_string_or_integer_coercion(): void
    {
        foreach (['true', 1, '1'] as $value) {
            $this->postJson('/api/v1/applications', $this->applicationPayload($value))
                ->assertUnprocessable()
                ->assertJsonStructure(['details' => ['errors' => ['rgpdChecked']]]);
        }

        $this->postJson('/api/v1/pre-registrations', [
            'email' => 'pre-registration-string@example.test',
            'consent' => 'true',
        ])->assertUnprocessable()->assertJsonStructure(['details' => ['errors' => ['consent']]]);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_consent_fields_are_not_aliased_between_json_contracts(): void
    {
        $this->postJson('/api/v1/pre-registrations', [
            'email' => 'pre-registration-alias@example.test',
            'rgpdChecked' => true,
        ])->assertUnprocessable()->assertJsonStructure(['details' => ['errors' => ['consent']]]);

        $this->postJson('/api/v1/applications', $this->applicationPayload(null) + ['consent' => true])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['rgpdChecked']]]);
    }

    /** @return array<string, mixed> */
    private function applicationPayload(mixed $consent): array
    {
        return [
            'parcours' => 'Licence',
            'prenom' => 'Awa',
            'nom' => 'Ba',
            'email' => 'application@example.test',
            'telephone' => '+221700000000',
            'motivation' => 'Motivation suffisamment longue pour le contrat JSON.',
            'rgpdChecked' => $consent,
        ];
    }
}
