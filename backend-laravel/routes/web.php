<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'service' => 'Daara Taysiroul Hassir API',
        'api' => '/api/v1',
        'health' => '/api/v1/health',
    ]);
});
