<?php

// Configuration de origines, méthodes et en-têtes autorisés pour les appels du navigateur vers l’API. Les
// valeurs déployées viennent de l’environnement et les valeurs de repli restent visibles dans la définition
// ci-dessous.

$configuredOrigins = (string) env('ALLOWED_ORIGINS', 'http://localhost:3000');

return [
    'paths' => ['api/*'],
    'allowed_methods' => ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    'allowed_origins' => array_values(array_filter(array_map('trim', explode(',', $configuredOrigins)))),
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['Accept', 'Authorization', 'Content-Type', 'Idempotency-Key', 'X-Requested-With'],
    'exposed_headers' => ['Content-Disposition'],
    'max_age' => 600,
    'supports_credentials' => false,
];
