<?php

// Exerce les parcours publics de dépôt et contrôle les réponses, les valeurs persistées et les
// notifications prévues.

namespace Tests\Feature;

use App\Jobs\SendSubmissionEmail;
use App\Models\Application;
use App\Models\ClubJoin;
use App\Models\Contact;
use App\Models\PreRegistration;
use App\Services\SubmissionService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Queue;
use RuntimeException;
use Tests\TestCase;

class PublicSubmissionTest extends TestCase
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
    public function test_valid_public_submissions_keep_only_declared_fields_and_queue_the_expected_mail(): void
    {
        Queue::fake();

        $contact = $this->postJson('/api/v1/contacts', [
            'prenom' => 'Awa', 'nom' => 'Diallo', 'email' => 'awa@example.test', 'tel' => '+221700000001',
            'sujet' => 'Admission', 'objet' => 'Question', 'message' => 'Bonjour', 'consent' => true,
            'unknownPrivateField' => 'must-not-persist',
        ])->assertOk()->assertJsonStructure(['id', 'reference', 'createdAt'])->assertJsonPath('reference', fn ($value) => str_starts_with($value, 'MSG-'));

        $this->assertDatabaseHas('contacts', ['reference' => $contact->json('reference'), 'telephone' => '+221700000001', 'consent' => true]);
        $this->assertArrayNotHasKey('unknownPrivateField', Contact::query()->firstOrFail()->payload);

        $preRegistration = $this->postJson('/api/v1/pre-registrations', [
            'sourcePage' => 'inscription_v2', 'fullName' => 'Mamadou Ba', 'email' => 'mamadou@example.test',
            'telephone' => '+221700000002', 'programme' => 'Sciences', 'niveauEtudes' => 'Baccalauréat',
            'nationalite' => 'Sénégalaise', 'pays' => 'Sénégal', 'dateNaissance' => '2007-01-01',
            'motivation' => 'Motivation de test suffisamment longue.', 'sources' => 'site', 'consent' => true,
            'unknown' => 'ignored',
        ])->assertOk()->assertJsonStructure(['id', 'reference', 'createdAt'])->assertJsonPath('reference', fn ($value) => str_starts_with($value, 'PRE-'));
        $this->assertDatabaseHas('pre_registrations', ['reference' => $preRegistration->json('reference'), 'consent' => true]);
        $this->assertArrayNotHasKey('unknown', PreRegistration::query()->firstOrFail()->payload);

        $clubJoin = $this->postJson('/api/v1/club-joins', [
            'club' => 'Robotique', 'prenom' => 'Fatou', 'nom' => 'Ndiaye', 'email' => 'fatou@example.test',
            'whatsapp' => null, 'anneeEtudes' => 'Licence 1', 'campus' => 'Touba',
            'motivations' => ['Apprendre'], 'competences' => null, 'consent' => true,
        ])->assertOk()->assertJsonStructure(['id', 'reference', 'createdAt'])->assertJsonPath('reference', fn ($value) => str_starts_with($value, 'CLB-'));
        $this->assertDatabaseHas('club_joins', ['reference' => $clubJoin->json('reference'), 'consent' => true]);

        $application = $this->postJson('/api/v1/applications', [
            'parcours' => 'Sciences', 'prenom' => 'Ali', 'nom' => 'Fall', 'email' => 'ali@example.test',
            'telephone' => '+221700000003', 'motivation' => 'Je souhaite poursuivre mes études en sciences.',
            'rgpdChecked' => true, 'programmesSelectionnes' => ['Sciences'], 'niveauxSelectionnes' => ['L1' => true],
            'sources' => ['Site'], 'uploadedDocs' => [], 'submittedAtClient' => '2026-10-19T00:00:00Z',
        ])->assertOk()->assertJsonStructure(['id', 'reference', 'createdAt', 'files'])->assertJsonPath('reference', fn ($value) => str_starts_with($value, 'APP-'));
        $this->assertSame([], $application->json('files'));
        $this->assertDatabaseHas('applications', ['reference' => $application->json('reference'), 'rgpd_checked' => true]);

        Queue::assertPushed(SendSubmissionEmail::class, 5);
        $this->assertSame(1, ClubJoin::query()->count());
        $this->assertSame(1, Application::query()->count());
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_required_true_consent_and_invalid_fields_use_common_french_validation_errors(): void
    {
        $this->postJson('/api/v1/contacts', ['email' => 'valid@example.test', 'consent' => false])
            ->assertUnprocessable()
            ->assertJsonPath('success', false)
            ->assertJsonPath('error', 'Données invalides.')
            ->assertJsonStructure(['details' => ['errors' => ['consent']]]);

        $this->postJson('/api/v1/contacts', ['email' => 'not-an-email', 'consent' => true])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['email']]]);

        $this->postJson('/api/v1/applications', ['parcours' => 'broken'])
            ->assertUnprocessable()
            ->assertJsonPath('error', 'Données invalides.');
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_club_join_rejects_false_consent_and_missing_required_fields(): void
    {
        $payload = [
            'club' => 'Robotique',
            'prenom' => 'Fatou',
            'nom' => 'Ndiaye',
            'email' => 'fatou@example.test',
            'anneeEtudes' => 'Licence 1',
            'motivations' => ['Apprendre'],
        ];

        $this->postJson('/api/v1/club-joins', $payload + ['consent' => false])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['consent']]]);

        unset($payload['club']);

        $this->postJson('/api/v1/club-joins', $payload + ['consent' => true])
            ->assertUnprocessable()
            ->assertJsonStructure(['details' => ['errors' => ['club']]]);

        $this->assertDatabaseCount('club_joins', 0);
    }

    public function test_rate_limits_contact_to_three_requests_per_ip_per_minute(): void
    {
        Queue::fake();
        $payload = ['email' => 'limit@example.test', 'message' => 'Question', 'consent' => true];

        $this->postJson('/api/v1/contacts', $payload)->assertOk();
        $this->postJson('/api/v1/contacts', $payload)->assertOk();
        $this->postJson('/api/v1/contacts', $payload)->assertOk();
        $this->postJson('/api/v1/contacts', $payload)
            ->assertTooManyRequests()
            ->assertJsonPath('success', false)
            ->assertJsonPath('error', 'Trop de requêtes. Réessayez plus tard.');
    }

    public function test_internal_exception_is_not_returned_to_the_client(): void
    {
        $this->mock(SubmissionService::class)
            ->shouldReceive('createContact')
            ->once()
            ->andThrow(new RuntimeException('private message and email@example.test'));

        $this->postJson('/api/v1/contacts', ['email' => 'valid@example.test', 'consent' => true])
            ->assertInternalServerError()
            ->assertJsonPath('success', false)
            ->assertJsonPath('error', 'Erreur interne du serveur.')
            ->assertDontSee('private message and email@example.test');
    }
}
