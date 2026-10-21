<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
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

    public function down(): void
    {
        Schema::dropIfExists('submission_notification_intents');
    }
};
