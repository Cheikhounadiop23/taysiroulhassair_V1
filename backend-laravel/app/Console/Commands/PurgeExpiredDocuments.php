<?php

namespace App\Console\Commands;

use App\Models\ApplicationFile;
use App\Services\Documents\DocumentStorage;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class PurgeExpiredDocuments extends Command
{
    protected $signature = 'app:purge-expired-documents';

    protected $description = 'Supprimer les pièces jointes dont la conservation est échue';

    public function handle(DocumentStorage $storage): int
    {
        $deleted = 0;
        ApplicationFile::query()
            ->whereNotNull('expires_at')
            ->where('expires_at', '<=', now())
            ->orderBy('id')
            ->chunkById(100, function ($files) use ($storage, &$deleted): void {
                foreach ($files as $file) {
                    $reference = $file->application()->value('reference');
                    $removed = $storage->delete($file->storage_path);
                    if (! $removed && $storage->exists($file->storage_path)) {
                        Log::warning('documents.expired_delete_failed', ['reference' => $reference]);

                        continue;
                    }

                    $file->delete();
                    $deleted++;
                }
            });

        $this->info("Pièces jointes expirées supprimées : {$deleted}.");

        return self::SUCCESS;
    }
}
