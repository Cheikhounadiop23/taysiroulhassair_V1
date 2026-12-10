<?php

// Ajoute le nom affiché au modèle d’utilisateur, distinct de la valeur employée comme identifiant de
// connexion.

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    // Applique l’évolution de schéma dans l’ordre des migrations. Les colonnes, index ou valeurs modifiés
    // ci-dessous deviennent disponibles aux traitements suivants.
    public function up(): void
    {
        // Modifie une table existante tout en laissant Laravel gérer l’exécution et l’ordre de la migration.
        Schema::table('users', function (Blueprint $table): void {
            $table->string('name', 191)->nullable()->after('username');
        });

        DB::table('users')->whereNull('name')->update(['name' => DB::raw('username')]);
    }

    // Décrit la procédure suivie par Laravel lors du retour arrière de cette migration. Examiner les
    // opérations ci-dessous avant de conclure que des données historiques seraient restaurées.
    public function down(): void
    {
        // Modifie une table existante tout en laissant Laravel gérer l’exécution et l’ordre de la migration.
        Schema::table('users', function (Blueprint $table): void {
            $table->dropColumn('name');
        });
    }
};
