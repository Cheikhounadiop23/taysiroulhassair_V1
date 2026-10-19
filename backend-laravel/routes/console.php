<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::command('app:purge-expired-documents')->daily();
Schedule::command('queue:prune-failed --hours='.(config('daara.failed_job_retention_days') * 24))->daily();
Schedule::command('app:prune-idempotency-keys')->hourly();
