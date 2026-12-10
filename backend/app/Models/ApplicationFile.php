<?php

// Modèle Eloquent ApplicationFile. Les attributs assignables, conversions et relations ci-dessous définissent le
// passage des colonnes SQL aux traitements PHP.

namespace App\Models;

use App\Services\Documents\DocumentStorage;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Log;

class ApplicationFile extends Model
{
    use HasFactory;

    protected $fillable = ['application_id', 'doc_key', 'storage_path', 'original_name', 'mime_type', 'size', 'sha256', 'expires_at'];

    // Déclare les conversions Eloquent utilisées à la lecture et à l’écriture. Les appels métier
    // manipulent ainsi les types PHP attendus pour les colonnes déclarées.
    protected function casts(): array
    {
        return ['size' => 'integer', 'expires_at' => 'immutable_datetime'];
    }

    // Enregistre les événements du modèle. Les opérations Eloquent déclenchent ces callbacks lors de leur
    // cycle de vie.
    protected static function booted(): void
    {
        // Deleting the row without the content would leave the document on the
        // private disk with nothing left pointing at it, so the row is kept
        // when the content cannot be removed and the purge retries later.
        static::deleting(function (ApplicationFile $file): bool {
            $storage = app(DocumentStorage::class);

            if (! $storage->delete($file->storage_path) && $storage->exists($file->storage_path)) {
                Log::warning('documents.delete_failed', ['file_id' => $file->getKey()]);

                return false;
            }

            return true;
        });
    }

    /** @return BelongsTo<Application, $this> */
    public function application(): BelongsTo
    {
        return $this->belongsTo(Application::class);
    }
}
