<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('submission_idempotency_keys', function (Blueprint $table): void {
            $table->string('route', 191)->default('legacy')->after('idempotency_key');
            $table->dropUnique('submission_idempotency_keys_idempotency_key_unique');
            $table->unique(['route', 'idempotency_key'], 'submission_idempotency_route_key_unique');
        });
    }

    public function down(): void
    {
        Schema::table('submission_idempotency_keys', function (Blueprint $table): void {
            $table->dropUnique('submission_idempotency_route_key_unique');
            $table->dropColumn('route');
            $table->unique('idempotency_key');
        });
    }
};
