<?php

// Commande Artisan PruneExpiredIdempotencyKeys. Le nom console définit le point d’entrée opérateur et le code
// de retour résume le résultat de son exécution.

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class PruneExpiredIdempotencyKeys extends Command
{
    protected $signature = 'app:prune-idempotency-keys';

    protected $description = 'Supprimer les réponses de soumission dont la clé d’idempotence a expiré';

    // Point d’entrée appelé par Laravel. Les premières vérifications établissent si le traitement peut
    // avancer dans le contexte courant.
    public function handle(): int
    {
        $deleted = DB::table('submission_idempotency_keys')
            ->where('expires_at', '<=', now())
            ->delete();

        $this->info("Clés d’idempotence expirées supprimées : {$deleted}.");

        return self::SUCCESS;
    }
}
