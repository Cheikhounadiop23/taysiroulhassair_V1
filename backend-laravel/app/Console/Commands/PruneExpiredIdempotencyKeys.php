<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class PruneExpiredIdempotencyKeys extends Command
{
    protected $signature = 'app:prune-idempotency-keys';

    protected $description = 'Supprimer les réponses de soumission dont la clé d’idempotence a expiré';

    public function handle(): int
    {
        $deleted = DB::table('submission_idempotency_keys')
            ->where('expires_at', '<=', now())
            ->delete();

        $this->info("Clés d’idempotence expirées supprimées : {$deleted}.");

        return self::SUCCESS;
    }
}
