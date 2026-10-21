<?php

namespace App\Models;

use App\Enums\ApplicationStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** @property ApplicationStatus $status */
class Application extends Model
{
    use HasFactory;

    protected $fillable = ['reference', 'parcours', 'prenom', 'nom', 'email', 'telephone', 'rgpd_checked', 'consent_at', 'consent_version', 'status', 'admin_note', 'payload'];

    protected function casts(): array
    {
        return ['rgpd_checked' => 'boolean', 'consent_at' => 'immutable_datetime', 'status' => ApplicationStatus::class, 'payload' => 'array'];
    }

    /** @return HasMany<ApplicationFile, $this> */
    public function files(): HasMany
    {
        return $this->hasMany(ApplicationFile::class);
    }

    /** @return HasMany<ApplicationStatusHistory, $this> */
    public function statusHistories(): HasMany
    {
        return $this->hasMany(ApplicationStatusHistory::class);
    }
}
