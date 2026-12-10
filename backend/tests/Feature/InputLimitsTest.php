<?php

// Soumet des valeurs et corps aux limites de taille ou de structure pour fixer le comportement des
// validations serveur.

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Queue;
use Tests\TestCase;

class InputLimitsTest extends TestCase
{
    use RefreshDatabase;

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_contact_text_field_accepts_the_limit_and_rejects_limit_plus_one(): void
    {
        Queue::fake();
        $maximum = (int) config('daara.input_limits.text.contact.message');
        $payload = ['email' => 'limit@example.test', 'consent' => true];

        $this->postJson('/api/v1/contacts', $payload + ['message' => str_repeat('x', $maximum)])->assertOk();
        $this->postJson('/api/v1/contacts', $payload + ['message' => str_repeat('x', $maximum + 1)])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['message']]]);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_club_motivations_enforce_item_count_and_nested_string_length(): void
    {
        $base = [
            'club' => 'Lecture', 'prenom' => 'Awa', 'nom' => 'Ba', 'email' => 'awa@example.test',
            'anneeEtudes' => 'L1', 'consent' => true,
        ];
        $limits = config('daara.input_limits.arrays.club_motivations');

        $this->postJson('/api/v1/club-joins', $base + ['motivations' => array_fill(0, $limits['max_items'] + 1, 'Motivation')])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['motivations']]]);

        $this->postJson('/api/v1/club-joins', $base + ['motivations' => [str_repeat('x', $limits['max_item_length'] + 1)]])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['motivations.0']]]);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_application_arrays_reject_malformed_and_oversized_nested_values(): void
    {
        $base = [
            'parcours' => 'Licence', 'prenom' => 'Awa', 'nom' => 'Ba', 'email' => 'awa@example.test',
            'telephone' => '+221700000000', 'motivation' => str_repeat('Motivation ', 2), 'rgpdChecked' => true,
        ];

        $this->postJson('/api/v1/applications', $base + ['sources' => 'not-an-array'])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['sources']]]);

        $this->postJson('/api/v1/applications', $base + ['programmesSelectionnes' => [str_repeat('x', 101)]])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['programmesSelectionnes.0']]]);

        $this->postJson('/api/v1/applications', $base + ['niveauxSelectionnes' => ['programme' => ['niveau' => ['option' => ['valeur' => 'L1']]]]])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['niveauxSelectionnes']]]);
    }

    public function test_json_body_limit_returns_413_without_a_validation_error(): void
    {
        $maximum = (int) config('daara.input_limits.json_body_bytes');

        $this->postJson('/api/v1/contacts', ['padding' => str_repeat('x', $maximum)])
            ->assertStatus(413)
            ->assertJsonPath('success', false);
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_application_rejects_unrecognized_file_field_names(): void
    {
        $validPayload = [
            'parcours' => 'Licence', 'prenom' => 'Awa', 'nom' => 'Ba', 'email' => 'awa@example.test',
            'telephone' => '+221700000000', 'motivation' => 'Motivation suffisamment longue.', 'rgpdChecked' => true,
        ];
        $this->postJson('/api/v1/applications', $validPayload)->assertOk();

        $this->post('/api/v1/applications', $validPayload + [
            'unknown_upload' => [UploadedFile::fake()->createWithContent('document.pdf', 'not inspected for an unknown field')],
        ], ['Accept' => 'application/json'])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['files']]]);
    }

    public function test_body_limits_also_cover_the_legacy_api_prefix(): void
    {
        Queue::fake();
        $maximum = (int) config('daara.input_limits.json_body_bytes');

        $this->postJson('/api/contacts', ['padding' => str_repeat('x', $maximum)])
            ->assertStatus(413)
            ->assertJsonPath('success', false);

        $this->postJson('/api/applications', ['padding' => str_repeat('x', $maximum)])
            ->assertStatus(413)
            ->assertJsonPath('success', false);

        // A multipart application keeps the larger allowance on the legacy
        // prefix as well, so the JSON limit must not reject it.
        $this->post('/api/applications', [
            'parcours' => 'Sciences', 'prenom' => 'Ali', 'nom' => 'Fall', 'email' => 'ali@example.test',
            'telephone' => '+221700000003', 'motivation' => 'Je souhaite poursuivre mes études en sciences.',
            'rgpdChecked' => 'true',
            'files' => [UploadedFile::fake()->createWithContent('dossier.pdf', "%PDF-1.4\n".str_repeat('x', $maximum)."\n%%EOF")],
        ], ['Accept' => 'application/json', 'Content-Type' => 'multipart/form-data; boundary=test-boundary'])
            ->assertOk();
    }
}
