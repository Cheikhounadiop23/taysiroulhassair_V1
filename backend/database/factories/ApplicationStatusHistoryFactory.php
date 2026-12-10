<?php

// Fabrique Eloquent pour ApplicationStatusHistory. Sert à composer des enregistrements synthétiques cohérents
// pour les tests et les seeders qui l’utilisent.

namespace Database\Factories;

use App\Enums\ApplicationStatus;
use App\Models\Application;
use App\Models\ApplicationStatusHistory;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<ApplicationStatusHistory> */
class ApplicationStatusHistoryFactory extends Factory
{
    // Produit les attributs par défaut d’un modèle synthétique. Les tests peuvent surcharger les champs
    // nécessaires à leur scénario.
    public function definition(): array
    {
        return ['application_id' => Application::factory(), 'user_id' => User::factory(), 'from_status' => ApplicationStatus::New, 'to_status' => ApplicationStatus::Reviewing, 'note' => null];
    }
}
