<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory;

    protected $fillable = ['username', 'email', 'hashed_password', 'is_active', 'is_admin'];

    protected $hidden = ['hashed_password'];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'is_admin' => 'boolean',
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
