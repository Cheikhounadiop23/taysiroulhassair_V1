<?php

// Ajoute le stockage temporaire des clés de soumission, de l’empreinte, de la réponse de rejeu et de
// l’échéance.

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    // Applique l’évolution de schéma dans l’ordre des migrations. Les colonnes, index ou valeurs modifiés
    // ci-dessous deviennent disponibles aux traitements suivants.
    public function up(): void
    {
        // Crée la table avec ses types, valeurs par défaut et contraintes dans l’ordre déclaré ici.
        Schema::create('submission_idempotency_keys', function (Blueprint $table): void {
            $table->id();
            $table->char('idempotency_key', 36)->unique();
            $table->char('request_hash', 64);
            $table->unsignedSmallInteger('response_status')->nullable();
            $table->longText('response_body')->nullable();
            $table->timestamp('expires_at');
            $table->timestamps();
            $table->index('expires_at');
        });
    }

    // Décrit la procédure suivie par Laravel lors du retour arrière de cette migration. Examiner les
    // opérations ci-dessous avant de conclure que des données historiques seraient restaurées.
    public function down(): void
    {
        Schema::dropIfExists('submission_idempotency_keys');
    }
};
