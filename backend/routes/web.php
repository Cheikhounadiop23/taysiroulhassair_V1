<?php

// Registre des routes web du serveur Laravel. Les contrats JSON et les endpoints administratifs sont déclarés
// dans routes/api.php.

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'service' => 'Daara Taysiroul Hassir API',
        'api' => '/api/v1',
        'health' => '/api/v1/health',
    ]);
});
