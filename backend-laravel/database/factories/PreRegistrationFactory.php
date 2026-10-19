<?php

namespace Database\Factories;

use App\Models\PreRegistration;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<PreRegistration> */
class PreRegistrationFactory extends Factory
{
    public function definition(): array
    {
        return ['reference' => 'PRE-'.fake()->unique()->bothify('########'), 'source_page' => '/inscription', 'full_name' => fake()->name(), 'prenom' => fake()->firstName(), 'nom' => fake()->lastName(), 'email' => fake()->unique()->safeEmail(), 'telephone' => fake()->phoneNumber(), 'programme' => fake()->word(), 'campus' => null, 'internat' => null, 'niveau_etudes' => null, 'consent' => true, 'consent_at' => now(), 'consent_version' => 'v1', 'payload' => []];
    }
}
