<?php

// Crée le journal des opérations administratives avec les informations nécessaires à l’identification de
// l’acteur et de la ressource.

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
        Schema::create('admin_audit_logs', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('admin_id')->index();
            $table->string('action', 60);
            $table->string('resource_type', 100);
            $table->string('resource_id', 191);
            $table->string('ip_address', 45)->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->index(['resource_type', 'resource_id', 'created_at']);
        });
    }

    // Décrit la procédure suivie par Laravel lors du retour arrière de cette migration. Examiner les
    // opérations ci-dessous avant de conclure que des données historiques seraient restaurées.
    public function down(): void
    {
        Schema::dropIfExists('admin_audit_logs');
    }
};
