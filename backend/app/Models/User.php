<?php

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
