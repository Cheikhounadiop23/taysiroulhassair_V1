<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('contacts', function (Blueprint $table): void {
            $table->id();
            $table->string('reference', 120)->unique();
            $table->string('prenom', 80);
            $table->string('nom', 80);
            $table->string('email', 191)->index();
            $table->string('telephone', 50)->nullable();
            $table->string('objet', 255);
            $table->text('message');
            $table->boolean('consent');
            $table->timestamp('consent_at');
            $table->string('consent_version');
            $table->json('payload')->nullable();
            $table->timestamps();
            $table->index('created_at');
        });

        Schema::create('pre_registrations', function (Blueprint $table): void {
            $table->id();
            $table->string('reference', 120)->unique();
            $table->string('source_page', 120);
            $table->string('full_name', 200)->nullable();
            $table->string('prenom', 80)->nullable();
            $table->string('nom', 80)->nullable();
            $table->string('email', 191)->index();
            $table->string('telephone', 50);
            $table->string('programme', 120);
            $table->string('campus', 80)->nullable();
            $table->string('internat', 20)->nullable();
            $table->string('niveau_etudes', 50)->nullable();
            $table->boolean('consent');
            $table->timestamp('consent_at');
            $table->string('consent_version');
            $table->json('payload')->nullable();
            $table->timestamps();
            $table->index('created_at');
        });

        Schema::create('club_joins', function (Blueprint $table): void {
            $table->id();
            $table->string('reference', 120)->unique();
            $table->string('club', 120);
            $table->string('prenom', 80);
            $table->string('nom', 80);
            $table->string('email', 191)->index();
            $table->string('whatsapp', 50)->nullable();
            $table->string('annee_etudes', 50);
            $table->string('campus', 80)->nullable();
            $table->json('motivations');
            $table->string('competences', 255)->nullable();
            $table->boolean('consent');
            $table->timestamp('consent_at');
            $table->string('consent_version');
            $table->json('payload')->nullable();
            $table->timestamps();
            $table->index('created_at');
        });

        Schema::create('applications', function (Blueprint $table): void {
            $table->id();
            $table->string('reference', 120)->unique();
            $table->string('parcours', 120);
            $table->string('prenom', 80);
            $table->string('nom', 80);
            $table->string('email', 191)->index();
            $table->string('telephone', 50);
            $table->boolean('rgpd_checked');
            $table->timestamp('consent_at');
            $table->string('consent_version');
            $table->string('status', 50)->default('new')->index();
            $table->text('admin_note')->nullable();
            $table->json('payload')->nullable();
            $table->timestamps();
            $table->index('created_at');
        });

        Schema::create('application_files', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('application_id')->constrained()->cascadeOnDelete();
            $table->string('doc_key', 80);
            $table->string('storage_path', 512)->unique();
            $table->string('original_name', 255);
            $table->string('mime_type', 127);
            $table->unsignedBigInteger('size');
            $table->char('sha256', 64);
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
            $table->index(['application_id', 'doc_key']);
            $table->index('expires_at');
        });

        Schema::create('application_status_histories', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('application_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->restrictOnDelete();
            $table->string('from_status', 50)->nullable();
            $table->string('to_status', 50);
            $table->text('note')->nullable();
            $table->timestamps();
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('application_status_histories');
        Schema::dropIfExists('application_files');
        Schema::dropIfExists('applications');
        Schema::dropIfExists('club_joins');
        Schema::dropIfExists('pre_registrations');
        Schema::dropIfExists('contacts');
    }
};
