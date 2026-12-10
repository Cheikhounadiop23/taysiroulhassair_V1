<?php

// Fabrique Eloquent pour ClubJoin. Sert à composer des enregistrements synthétiques cohérents pour les tests et
// les seeders qui l’utilisent.

namespace Database\Factories;

use App\Models\ClubJoin;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<ClubJoin> */
class ClubJoinFactory extends Factory
{
    // Produit les attributs par défaut d’un modèle synthétique. Les tests peuvent surcharger les champs
    // nécessaires à leur scénario.
    public function definition(): array
    {
        return ['reference' => 'CLB-'.fake()->unique()->bothify('########'), 'club' => fake()->word(), 'prenom' => fake()->firstName(), 'nom' => fake()->lastName(), 'email' => fake()->unique()->safeEmail(), 'whatsapp' => null, 'annee_etudes' => 'L1', 'campus' => null, 'motivations' => [fake()->sentence(4)], 'competences' => null, 'consent' => true, 'consent_at' => now(), 'consent_version' => 'v1', 'payload' => []];
    }
}
