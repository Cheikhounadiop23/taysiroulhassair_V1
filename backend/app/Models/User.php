<?php

// Modèle Eloquent User. Les attributs assignables, conversions et relations ci-dessous définissent le passage
// des colonnes SQL aux traitements PHP.

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;

    /** @use HasFactory<UserFactory> */
    use HasFactory;

    protected $fillable = ['name', 'username', 'email', 'hashed_password', 'is_active', 'is_admin', 'can_download_documents', 'can_update_submission_status', 'can_delete_submissions'];

    protected $hidden = ['hashed_password'];

    // Déclare les conversions Eloquent utilisées à la lecture et à l’écriture. Les appels métier
    // manipulent ainsi les types PHP attendus pour les colonnes déclarées.
    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'is_admin' => 'boolean',
            'can_download_documents' => 'boolean',
            'can_update_submission_status' => 'boolean',
            'can_delete_submissions' => 'boolean',
            'hashed_password' => 'hashed',
        ];
    }

    public function getAuthPassword(): string
    {
        return $this->hashed_password;
    }

    /** @return HasMany<ApplicationStatusHistory, $this> */
    public function applicationStatusHistories(): HasMany
    {
        return $this->hasMany(ApplicationStatusHistory::class);
    }
}
