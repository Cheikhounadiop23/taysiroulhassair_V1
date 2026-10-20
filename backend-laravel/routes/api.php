<?php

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

Route::prefix('v1')->group(function (): void {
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
    })->name('api.v1.health');

    Route::post('/auth/login', [AuthController::class, 'login'])
        ->middleware('throttle:auth-login')
        ->name('api.v1.auth.login');

    Route::middleware('auth:sanctum')->prefix('auth')->group(function (): void {
        Route::post('/logout', [AuthController::class, 'logout'])->name('api.v1.auth.logout');
        Route::get('/me', [AuthController::class, 'me'])->name('api.v1.auth.me');
    });

    Route::prefix('admin/dossiers')
        ->middleware(['auth:sanctum', EnsureActiveAdministrator::class])
        ->group(function (): void {
            Route::get('/', [DossierController::class, 'index'])->name('api.v1.admin.dossiers.index');
            Route::get('/{reference}/files/{fileId}', [DocumentDownloadController::class, 'download'])->whereNumber('fileId')->name('api.v1.admin.dossiers.files.download');
            Route::get('/{reference}', [DossierController::class, 'show'])->name('api.v1.admin.dossiers.show');
        });

    Route::middleware(RequireSubmissionIdempotencyKey::class)->group(function (): void {
        Route::post('/contacts', [ContactController::class, 'store'])->middleware('throttle:3,1')->name('api.v1.contacts.store');
        Route::post('/pre-registrations', [PreRegistrationController::class, 'store'])->middleware('throttle:5,1')->name('api.v1.pre-registrations.store');
        Route::post('/club-joins', [ClubJoinController::class, 'store'])->middleware('throttle:5,1')->name('api.v1.club-joins.store');
        Route::post('/applications', [ApplicationController::class, 'store'])->middleware('throttle:5,1')->name('api.v1.applications.store');
    });
});
