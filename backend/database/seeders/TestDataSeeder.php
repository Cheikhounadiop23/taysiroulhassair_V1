<?php

// Point de génération de données de départ. Les insertions ci-dessous suivent le contexte et les hypothèses
// d’environnement du seeder.

namespace Database\Seeders;

use App\Models\Application;
use App\Models\ApplicationStatusHistory;
use App\Models\ClubJoin;
use App\Models\Contact;
use App\Models\PreRegistration;
use App\Models\User;
use Illuminate\Database\Seeder;

class TestDataSeeder extends Seeder
{
    // Point d’entrée du seeder. Les actions exécutées ici définissent le jeu de données initial que Laravel
    // charge sur demande.
    public function run(): void
    {
        $user = User::factory()->create();
        Contact::factory()->create();
        PreRegistration::factory()->create();
        ClubJoin::factory()->create();
        $application = Application::factory()->create();
        $application->files()->create([
            'doc_key' => 'identity',
            'storage_path' => 'test/'.fake()->uuid().'.pdf',
            'original_name' => 'synthetic.pdf',
            'mime_type' => 'application/pdf',
            'size' => 1024,
            'sha256' => str_repeat('b', 64),
            'expires_at' => now()->addMonths(12),
        ]);
        ApplicationStatusHistory::factory()->create(['application_id' => $application->id, 'user_id' => $user->id]);
    }
}
