<?php

// Fabrique Eloquent pour Application. Sert à composer des enregistrements synthétiques cohérents pour les tests
// et les seeders qui l’utilisent.

namespace Database\Factories;

use App\Enums\ApplicationStatus;
use App\Models\Application;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Application> */
class ApplicationFactory extends Factory
{
    // Produit les attributs par défaut d’un modèle synthétique. Les tests peuvent surcharger les champs
    // nécessaires à leur scénario.
    public function definition(): array
    {
        return ['reference' => 'APP-'.fake()->unique()->bothify('########'), 'parcours' => fake()->word(), 'prenom' => fake()->firstName(), 'nom' => fake()->lastName(), 'email' => fake()->unique()->safeEmail(), 'telephone' => fake()->phoneNumber(), 'rgpd_checked' => true, 'consent_at' => now(), 'consent_version' => 'v1', 'status' => ApplicationStatus::New, 'admin_note' => null, 'payload' => []];
    }
}
