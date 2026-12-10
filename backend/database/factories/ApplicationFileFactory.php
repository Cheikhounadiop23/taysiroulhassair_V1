<?php

// Fabrique Eloquent pour ApplicationFile. Sert à composer des enregistrements synthétiques cohérents pour les
// tests et les seeders qui l’utilisent.

namespace Database\Factories;

use App\Models\Application;
use App\Models\ApplicationFile;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<ApplicationFile> */
class ApplicationFileFactory extends Factory
{
    // Produit les attributs par défaut d’un modèle synthétique. Les tests peuvent surcharger les champs
    // nécessaires à leur scénario.
    public function definition(): array
    {
        $uuid = (string) Str::uuid();

        return ['application_id' => Application::factory(), 'doc_key' => 'identity', 'storage_path' => "applications/{$uuid}.pdf", 'original_name' => 'document.pdf', 'mime_type' => 'application/pdf', 'size' => 1024, 'sha256' => str_repeat('a', 64), 'expires_at' => now()->addMonths(12)];
    }
}
