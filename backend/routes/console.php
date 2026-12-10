<?php

// Registre des tâches Laravel lancées par le planificateur. Les clés et les échecs de file ont leur propre
// calendrier. La purge des pièces dépend d’une durée de conservation positive.

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Registered only when a retention period is configured; 0 means the
// documents are kept without a time limit.
if ((int) config('daara.document_retention_months') > 0) {
    Schedule::command('app:purge-expired-documents')->daily();
}
Schedule::command('queue:prune-failed --hours='.(config('daara.failed_job_retention_days') * 24))->daily();
Schedule::command('app:prune-idempotency-keys')->hourly();
