<?php

// Vérifie que les fabriques produisent des modèles insérables et que leurs relations répondent aux
// attentes des scénarios.

namespace Tests\Feature;

use App\Enums\ApplicationStatus;
use App\Models\Application;
use App\Models\ApplicationStatusHistory;
use App\Models\ClubJoin;
use App\Models\Contact;
use App\Models\PreRegistration;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ModelFactoryTest extends TestCase
{
    use RefreshDatabase;

    public function test_factories_create_valid_records_and_model_casts(): void
    {
        $user = User::factory()->create();
        $contact = Contact::factory()->create(['payload' => ['source' => 'synthetic']]);
        $preRegistration = PreRegistration::factory()->create();
        $clubJoin = ClubJoin::factory()->create();
        $application = Application::factory()->create(['status' => ApplicationStatus::Reviewing]);
        $file = $application->files()->create([
            'doc_key' => 'identity',
            'storage_path' => 'synthetic/'.fake()->uuid().'.pdf',
            'original_name' => 'example.pdf',
            'mime_type' => 'application/pdf',
            'size' => 1024,
            'sha256' => str_repeat('c', 64),
            'expires_at' => now()->addMonths(12),
        ]);
        $history = ApplicationStatusHistory::factory()->create(['application_id' => $application->id, 'user_id' => $user->id]);

        $this->assertTrue(Hash::check('Synthetic-Test-Password-123!', $user->hashed_password));
        $this->assertTrue($contact->consent);
        $this->assertSame(['source' => 'synthetic'], $contact->payload);
        $this->assertTrue($preRegistration->consent);
        $this->assertIsArray($clubJoin->motivations);
        $this->assertNotEmpty($clubJoin->motivations);
        $this->assertSame(ApplicationStatus::Reviewing, $application->status);
        $this->assertTrue($file->application->is($application));
        $this->assertTrue($history->user->is($user));
    }
}
