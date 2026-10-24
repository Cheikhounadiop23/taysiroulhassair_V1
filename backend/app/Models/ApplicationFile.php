<?php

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

    protected function casts(): array
    {
        return ['size' => 'integer', 'expires_at' => 'immutable_datetime'];
    }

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
