<?php

namespace App\Providers;

use App\Services\Documents\DocumentStorage;
use App\Services\Documents\LocalPrivateDocumentStorage;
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
        //
    }
}
