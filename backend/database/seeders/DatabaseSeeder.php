<?php

// Point de génération de données de départ. Les insertions ci-dessous suivent le contexte et les hypothèses
// d’environnement du seeder.

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    // Point d’entrée du seeder. Les actions exécutées ici définissent le jeu de données initial que Laravel
    // charge sur demande.
    public function run(): void
    {
        if (app()->environment('testing')) {
            $this->call(TestDataSeeder::class);
        }
    }
}
