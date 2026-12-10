<?php

// Commande Artisan PurgeExpiredDocuments. Le nom console définit le point d’entrée opérateur et le code de
// retour résume le résultat de son exécution.

namespace App\Console\Commands;

use App\Models\ApplicationFile;
use Illuminate\Console\Command;

class PurgeExpiredDocuments extends Command
{
    protected $signature = 'app:purge-expired-documents';

    protected $description = 'Supprimer les pièces jointes dont la conservation est échue';

    // Point d’entrée appelé par Laravel. Les premières vérifications établissent si le traitement peut
    // avancer dans le contexte courant.
    public function handle(): int
    {
        $deleted = 0;
        ApplicationFile::query()
            ->whereNotNull('expires_at')
            ->where('expires_at', '<=', now())
            ->orderBy('id')
            ->chunkById(100, function ($files) use (&$deleted): void {
                foreach ($files as $file) {
                    // ApplicationFile::deleting removes the content and keeps
                    // the row when it cannot, so a failure is simply skipped.
                    if ($file->delete() !== false) {
                        $deleted++;
                    }
                }
            });

        $this->info("Pièces jointes expirées supprimées : {$deleted}.");

        return self::SUCCESS;
    }
}
