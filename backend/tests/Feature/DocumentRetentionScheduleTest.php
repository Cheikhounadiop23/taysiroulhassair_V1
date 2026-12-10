<?php

// Vérifie sous quelles conditions le planificateur enregistre la purge périodique des pièces.

namespace Tests\Feature;

use Illuminate\Support\Facades\Schedule;
use Tests\TestCase;

class DocumentRetentionScheduleTest extends TestCase
{
    public function test_no_retention_is_configured_so_nothing_expires(): void
    {
        $this->assertSame(0, (int) config('daara.document_retention_months'));
    }

    public function test_the_document_purge_is_not_scheduled_without_a_retention_period(): void
    {
        $purge = collect(Schedule::events())->first(
            fn (object $event): bool => str_contains((string) $event->command, 'app:purge-expired-documents'),
        );

        $this->assertNull($purge, 'La purge ne doit pas être planifiée tant qu’aucune durée de conservation n’est définie.');
    }
}
