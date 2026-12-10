<?php

// Ajoute les intentions de notification. La contrainte composite empêche plusieurs intentions pour le
// même dossier et type de message.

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
        Schema::create('submission_notification_intents', function (Blueprint $table): void {
            $table->id();
            $table->string('dossier_type', 32);
            $table->unsignedBigInteger('dossier_id');
            $table->string('notification_type', 64);
            $table->string('state', 16)->default('pending');
            $table->timestamp('sent_at')->nullable();
            $table->timestamps();
            $table->unique(
                ['dossier_type', 'dossier_id', 'notification_type'],
                'submission_notification_intent_unique',
            );
            $table->index(['state', 'updated_at'], 'submission_notification_intent_state_index');
        });
    }

    // Décrit la procédure suivie par Laravel lors du retour arrière de cette migration. Examiner les
    // opérations ci-dessous avant de conclure que des données historiques seraient restaurées.
    public function down(): void
    {
        Schema::dropIfExists('submission_notification_intents');
    }
};
