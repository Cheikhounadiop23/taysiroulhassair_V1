<?php

// Fait évoluer la contrainte d’unicité pour réserver une clé par route. Deux contrats HTTP distincts
// peuvent utiliser la même valeur.

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    // Applique l’évolution de schéma dans l’ordre des migrations. Les colonnes, index ou valeurs modifiés
    // ci-dessous deviennent disponibles aux traitements suivants.
    public function up(): void
    {
        // Modifie une table existante tout en laissant Laravel gérer l’exécution et l’ordre de la migration.
        Schema::table('submission_idempotency_keys', function (Blueprint $table): void {
            $table->string('route', 191)->default('legacy')->after('idempotency_key');
            $table->dropUnique('submission_idempotency_keys_idempotency_key_unique');
            $table->unique(['route', 'idempotency_key'], 'submission_idempotency_route_key_unique');
        });
    }

    // Décrit la procédure suivie par Laravel lors du retour arrière de cette migration. Examiner les
    // opérations ci-dessous avant de conclure que des données historiques seraient restaurées.
    public function down(): void
    {
        // Modifie une table existante tout en laissant Laravel gérer l’exécution et l’ordre de la migration.
        Schema::table('submission_idempotency_keys', function (Blueprint $table): void {
            $table->dropUnique('submission_idempotency_route_key_unique');
            $table->dropColumn('route');
            $table->unique('idempotency_key');
        });
    }
};
