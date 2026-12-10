<?php

// Fabrique Eloquent pour Contact. Sert à composer des enregistrements synthétiques cohérents pour les tests et
// les seeders qui l’utilisent.

namespace Database\Factories;

use App\Models\Contact;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Contact> */
class ContactFactory extends Factory
{
    // Produit les attributs par défaut d’un modèle synthétique. Les tests peuvent surcharger les champs
    // nécessaires à leur scénario.
    public function definition(): array
    {
        return ['reference' => 'CNT-'.fake()->unique()->bothify('########'), 'prenom' => fake()->firstName(), 'nom' => fake()->lastName(), 'email' => fake()->unique()->safeEmail(), 'telephone' => null, 'objet' => fake()->sentence(4), 'message' => fake()->paragraph(), 'consent' => true, 'consent_at' => now(), 'consent_version' => 'v1', 'payload' => []];
    }
}
