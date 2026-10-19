<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ApplicationFile extends Model
{
    use HasFactory;

    protected $fillable = ['application_id', 'doc_key', 'storage_path', 'original_name', 'mime_type', 'size', 'sha256', 'expires_at'];

    protected function casts(): array
    {
        return ['size' => 'integer', 'expires_at' => 'immutable_datetime'];
    }

    /** @return BelongsTo<Application, $this> */
    public function application(): BelongsTo
    {
        return $this->belongsTo(Application::class);
    }
}
