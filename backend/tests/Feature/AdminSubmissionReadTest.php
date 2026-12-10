<?php

// Vérifie la pagination, les projections et les chemins de consultation des quatre types de dossiers dans
// l’administration.

namespace Tests\Feature;

use App\Models\Application;
use App\Models\ClubJoin;
use App\Models\Contact;
use App\Models\PreRegistration;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class AdminSubmissionReadTest extends TestCase
{
    use RefreshDatabase;

    // Exerce l’opération avec un profil dépourvu du droit requis, puis attend le refus de l’API.
    public function test_submissions_are_unauthenticated_without_a_token_and_non_admins_are_forbidden(): void
    {
        $this->getJson('/api/v1/admin/dossiers')->assertUnauthorized();

        $member = User::factory()->create();
        $token = $member->createToken('test')->plainTextToken;

        $this->withToken($token)->getJson('/api/v1/admin/dossiers')->assertForbidden();
    }

    public function test_list_is_paged_capped_filtered_and_contains_only_summary_fields(): void
    {
        $this->adminToken();
        config()->set('daara.admin_submissions_page_size_max', 2);
        Contact::factory()->count(2)->create();
        Application::factory()->create(['reference' => 'APP-SUMMARY-1']);
        PreRegistration::factory()->create();
        ClubJoin::factory()->create();

        $response = $this->withToken($this->token)->getJson('/api/v1/admin/dossiers?limit=20&offset=0');

        $response->assertOk()
            ->assertJsonPath('ok', true)
            ->assertJsonPath('limit', 2)
            ->assertJsonPath('offset', 0)
            ->assertJsonPath('count', 2)
            ->assertJsonStructure(['ok', 'count', 'limit', 'offset', 'items' => [['reference', 'type', 'createdAt', 'status', 'title']]])
            ->assertJsonMissingPath('items.0.email')
            ->assertJsonMissingPath('items.0.prenom');

        $filtered = $this->withToken($this->token)->getJson('/api/v1/admin/dossiers?type=contact&limit=10');
        $filtered->assertOk()->assertJsonPath('count', 2);
        foreach ($filtered->json('items') as $item) {
            $this->assertSame('contact', $item['type']);
        }
    }

    public function test_detail_has_explicit_fields_and_never_exposes_storage_paths_or_raw_payload(): void
    {
        $this->adminToken();
        $application = Application::factory()->create([
            'reference' => 'APP-DETAIL-1',
            'payload' => ['motivation' => 'Synthetic motivation', 'unapproved_field' => 'must not be returned'],
        ]);
        $application->files()->create([
            'doc_key' => 'identity',
            'storage_path' => 'applications/APP-DETAIL-1/private-file.pdf',
            'original_name' => 'identity.pdf',
            'mime_type' => 'application/pdf',
            'size' => 123,
            'sha256' => str_repeat('a', 64),
        ]);

        $response = $this->withToken($this->token)->getJson('/api/v1/admin/dossiers/APP-DETAIL-1');

        $response->assertOk()
            ->assertJsonPath('ok', true)
            ->assertJsonPath('item.reference', 'APP-DETAIL-1')
            ->assertJsonPath('item.type', 'application')
            ->assertJsonPath('item.motivation', 'Synthetic motivation')
            ->assertJsonPath('item.files.0.originalName', 'identity.pdf')
            ->assertJsonPath('item.files.0.mimeType', 'application/pdf')
            ->assertJsonPath('item.files.0.size', 123)
            ->assertJsonMissingPath('item.files.0.storage_path')
            ->assertJsonMissingPath('item.files.0.sha256')
            ->assertJsonMissingPath('item.payload')
            ->assertJsonMissingPath('item.unapproved_field');
    }

    public function test_detail_resolves_each_submission_type_with_its_expected_fields(): void
    {
        $this->adminToken();

        $cases = [
            [
                Application::factory()->create(['reference' => 'APP-ALL-TYPES-1']),
                'application',
                ['status', 'statusHistory', 'parcours', 'files'],
            ],
            [
                Contact::factory()->create(['reference' => 'CONTACT-ALL-TYPES-1']),
                'contact',
                ['prenom', 'nom', 'email', 'objet', 'message', 'consent'],
            ],
            [
                PreRegistration::factory()->create(['reference' => 'PRE-ALL-TYPES-1']),
                'pre_registration',
                ['sourcePage', 'fullName', 'programme', 'niveauEtudes', 'consent'],
            ],
            [
                ClubJoin::factory()->create(['reference' => 'CLB-ALL-TYPES-1']),
                'club_join',
                ['club', 'prenom', 'nom', 'motivations', 'competences', 'consent'],
            ],
        ];

        foreach ($cases as [$submission, $type, $fields]) {
            $this->withToken($this->token)
                ->getJson('/api/v1/admin/dossiers/'.$submission->reference)
                ->assertOk()
                ->assertJsonPath('item.reference', $submission->reference)
                ->assertJsonPath('item.type', $type)
                ->assertJsonStructure(['item' => array_merge(['reference', 'type', 'createdAt'], $fields)])
                ->assertJsonMissingPath('item.payload');
        }
    }

    public function test_detail_returns_a_generic_404_for_an_unknown_reference(): void
    {
        $this->adminToken();

        $response = $this->withToken($this->token)->getJson('/api/v1/admin/dossiers/APP-DOES-NOT-EXIST');

        $response->assertNotFound()->assertJsonPath('error', 'Ressource introuvable.');
        $this->assertStringNotContainsString('APP-DOES-NOT-EXIST', $response->getContent());
    }

    public function test_list_covers_every_submission_type_in_one_union_per_query(): void
    {
        $this->adminToken();
        Application::factory()->count(2)->create();
        Contact::factory()->count(2)->create();
        PreRegistration::factory()->create();
        ClubJoin::factory()->create();
        DB::flushQueryLog();
        DB::enableQueryLog();

        $this->withToken($this->token)->getJson('/api/v1/admin/dossiers')->assertOk();

        $submissionQueries = collect(DB::getQueryLog())->filter(function (array $query): bool {
            return preg_match('/\b(applications|contacts|pre_registrations|club_joins)\b/i', $query['query']) === 1;
        });
        // Two queries: the page and its total. What matters is that neither
        // fans out per type -- each has to span the four tables in one union.
        $this->assertCount(2, $submissionQueries->values());
        foreach ($submissionQueries as $query) {
            foreach (['applications', 'contacts', 'pre_registrations', 'club_joins'] as $table) {
                $this->assertStringContainsString($table, $query['query']);
            }
        }
        DB::disableQueryLog();
    }

    // Soumet les valeurs limites ou invalides définies ci-dessous. Le statut 422 confirme que la validation a
    // arrêté le parcours prévu.
    public function test_unknown_submission_type_is_rejected(): void
    {
        $this->adminToken();

        $this->withToken($this->token)->getJson('/api/v1/admin/dossiers?type=people')->assertUnprocessable();
    }

    private string $token = '';

    public function test_contact_detail_shows_the_fields_only_the_payload_holds(): void
    {
        $this->adminToken();
        Contact::factory()->create([
            'reference' => 'MSG-PAYLOAD-1',
            'payload' => [
                'profile' => 'Parent',
                'ville' => 'Touba',
                'source' => 'Bouche à oreille',
                'sujet' => 'Admissions',
                'urgence' => 'Urgente',
                'contact_pref' => 'WhatsApp',
                'prog' => 'Hifz',
                'campus' => 'Touba — site principal',
                'rentree' => 'Octobre 2026',
                'niveau' => 'Débutant',
                'internat' => 'Oui',
            ],
        ]);

        // The contact form collects eleven fields the table has no column for.
        // They were stored and shown to nobody.
        $this->withToken($this->token)->getJson('/api/v1/admin/dossiers/MSG-PAYLOAD-1')
            ->assertOk()
            ->assertJsonPath('item.profile', 'Parent')
            ->assertJsonPath('item.ville', 'Touba')
            ->assertJsonPath('item.source', 'Bouche à oreille')
            ->assertJsonPath('item.sujet', 'Admissions')
            ->assertJsonPath('item.urgence', 'Urgente')
            ->assertJsonPath('item.contactPref', 'WhatsApp')
            ->assertJsonPath('item.prog', 'Hifz')
            ->assertJsonPath('item.campus', 'Touba — site principal')
            ->assertJsonPath('item.rentree', 'Octobre 2026')
            ->assertJsonPath('item.niveau', 'Débutant')
            ->assertJsonPath('item.internat', 'Oui');
    }

    public function test_pre_registration_detail_shows_the_candidate_motivation(): void
    {
        $this->adminToken();
        PreRegistration::factory()->create([
            'reference' => 'PRE-PAYLOAD-1',
            'payload' => [
                'motivation' => 'Je souhaite approfondir mes études coraniques.',
                'nationalite' => 'Sénégalaise',
                'pays' => 'Sénégal',
                'dateNaissance' => '2005-04-12',
                'sources' => 'Mosquée, un alumni',
            ],
        ]);

        $this->withToken($this->token)->getJson('/api/v1/admin/dossiers/PRE-PAYLOAD-1')
            ->assertOk()
            ->assertJsonPath('item.motivation', 'Je souhaite approfondir mes études coraniques.')
            ->assertJsonPath('item.nationalite', 'Sénégalaise')
            ->assertJsonPath('item.pays', 'Sénégal')
            ->assertJsonPath('item.dateNaissance', '2005-04-12')
            ->assertJsonPath('item.sources', 'Mosquée, un alumni');
    }

    public function test_detail_survives_a_payload_that_is_not_an_object(): void
    {
        $this->adminToken();
        $contact = Contact::factory()->create(['reference' => 'MSG-PAYLOAD-ODD']);
        // A json column can hold a scalar; indexing it would be a fatal error.
        DB::table('contacts')->where('id', $contact->id)->update(['payload' => '"not an object"']);

        $this->withToken($this->token)->getJson('/api/v1/admin/dossiers/MSG-PAYLOAD-ODD')
            ->assertOk()
            ->assertJsonPath('item.ville', null);
    }

    private function adminToken(): void
    {
        $user = User::factory()->create(['is_admin' => true]);
        $this->token = $user->createToken('test')->plainTextToken;
    }
}
