<?php

// Relie les interfaces du projet à leurs implémentations et enregistre les comportements globaux. Les
// contrôleurs utilisent ces réglages via le conteneur Laravel.

namespace App\Providers;

use App\Services\Documents\DocumentStorage;
use App\Services\Documents\LocalPrivateDocumentStorage;
use App\Support\LoginIdentifier;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(DocumentStorage::class, LocalPrivateDocumentStorage::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        RateLimiter::for('auth-login', function (Request $request): array {
            $identifier = LoginIdentifier::rateLimitKey((string) $request->input('username', ''));

            return [
                Limit::perMinute(5)->by('auth-login:ip:'.$request->ip()),
                Limit::perMinute(5)->by('auth-login:'.$identifier),
            ];
        });
    }
}
