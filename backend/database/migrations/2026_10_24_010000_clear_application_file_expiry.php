<?php

// Efface les échéances documentaires déjà stockées pour appliquer la décision de conservation sans durée
// prédéfinie.

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * The data owner decided on 24 October 2026 to keep the attachments without
     * a time limit. Rows created under the earlier twelve-month proposal still
     * carry an expiry, and the purge would have honoured it, so the dates are
     * cleared to match the decision. Setting DOCUMENT_RETENTION_MONTHS again
     * only affects files uploaded afterwards.
     */
    public function up(): void
    {
        DB::table('application_files')->whereNotNull('expires_at')->update(['expires_at' => null]);
    }

    // Décrit la procédure suivie par Laravel lors du retour arrière de cette migration. Examiner les
    // opérations ci-dessous avant de conclure que des données historiques seraient restaurées.
    public function down(): void
    {
        // The previous dates are not restored; they derive from created_at.
    }
};
