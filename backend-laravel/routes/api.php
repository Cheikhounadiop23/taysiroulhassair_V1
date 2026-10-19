<?php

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
});
