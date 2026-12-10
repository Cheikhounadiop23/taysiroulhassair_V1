<?php

// Point d’entrée des contrats HTTP. Le même groupe est enregistré sous le préfixe canonique v1 et sous son
// alias historique. Chaque groupe associe authentification, permissions, validation ou limitation de débit selon
// la route.

use App\Http\Controllers\Api\V1\Admin\DocumentDownloadController;
use App\Http\Controllers\Api\V1\Admin\DossierController;
use App\Http\Controllers\Api\V1\ApplicationController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\ClubJoinController;
use App\Http\Controllers\Api\V1\ContactController;
use App\Http\Controllers\Api\V1\PreRegistrationController;
use App\Http\Middleware\EnsureActiveAdministrator;
use App\Http\Middleware\RequireSubmissionIdempotencyKey;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

$registerApiRoutes = static function (string $prefix, string $namePrefix, bool $versioned): void {
    Route::prefix($prefix)->group(function () use ($namePrefix, $versioned): void {
        Route::get('/health', function () {
            try {
                DB::select('select 1');

                return response()->json([
                    'status' => 'ok',
                    'database' => 'up',
                ]);
            } catch (Throwable $exception) {
                logger()->warning('api.health.database_down', [
                    'exception_class' => $exception::class,
                ]);

                return response()->json([
                    'status' => 'error',
                    'database' => 'down',
                ], 503);
            }
        })->name($namePrefix.'.health');

        Route::post('/auth/login', [AuthController::class, 'login'])
            ->middleware('throttle:auth-login')
            ->name($namePrefix.'.auth.login');

        Route::middleware('auth:sanctum')->prefix('auth')->group(function () use ($namePrefix): void {
            Route::post('/logout', [AuthController::class, 'logout'])->name($namePrefix.'.auth.logout');
            Route::get('/me', [AuthController::class, 'me'])->name($namePrefix.'.auth.me');
        });

        Route::prefix('admin/dossiers')
            ->middleware(['auth:sanctum', EnsureActiveAdministrator::class])
            ->group(function () use ($namePrefix, $versioned): void {
                Route::get('/', [DossierController::class, 'index'])->name($namePrefix.'.admin.dossiers.index');
                Route::get('/{reference}/files/{fileId}', [DocumentDownloadController::class, 'download'])->whereNumber('fileId')->name($namePrefix.'.admin.dossiers.files.download');
                Route::post('/{reference}/status', [DossierController::class, 'updateStatus'])->name($namePrefix.'.admin.dossiers.status.update');

                // Deliberately absent from the legacy /api alias, as
                // docs/api-administration.md states.
                if ($versioned) {
                    Route::delete('/{reference}', [DossierController::class, 'destroy'])->name($namePrefix.'.admin.dossiers.destroy');
                }
                Route::get('/{reference}', [DossierController::class, 'show'])->name($namePrefix.'.admin.dossiers.show');
            });

        Route::middleware(RequireSubmissionIdempotencyKey::class)->group(function () use ($namePrefix): void {
            Route::post('/contacts', [ContactController::class, 'store'])->middleware('throttle:3,1')->name($namePrefix.'.contacts.store');
            Route::post('/pre-registrations', [PreRegistrationController::class, 'store'])->middleware('throttle:5,1')->name($namePrefix.'.pre-registrations.store');
            Route::post('/club-joins', [ClubJoinController::class, 'store'])->middleware('throttle:5,1')->name($namePrefix.'.club-joins.store');
            Route::post('/applications', [ApplicationController::class, 'store'])->middleware('throttle:5,1')->name($namePrefix.'.applications.store');
        });
    });
};

$registerApiRoutes('v1', 'api.v1', true);
$registerApiRoutes('', 'api.legacy', false);
