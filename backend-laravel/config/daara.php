<?php

return [
    'project_name' => env('PROJECT_NAME', 'Daara Taysiroul Hassir API'),
    'project_version' => env('PROJECT_VERSION', '1.0.0'),
    'api_prefix' => env('API_V1_STR', '/api/v1'),
    'environment_name' => env('ENVIRONMENT', env('APP_ENV', 'local')),
    'admin_notification_email' => env('ADMIN_NOTIFICATION_EMAIL') ?: (env('EMAIL_FROM') ?: env('MAIL_FROM_ADDRESS')),
    'consent_version' => env('CONSENT_VERSION'),
    'upload_max_files' => (int) env('UPLOAD_MAX_FILES', 5),
    'upload_max_total_mb' => (int) env('UPLOAD_MAX_TOTAL_MB', 20),
    // Proposition de conservation de 12 mois, à valider avec le responsable des données.
    'document_retention_months' => (int) env('DOCUMENT_RETENTION_MONTHS', 12),
    'cloudinary' => [
        'cloud_name' => env('CLOUDINARY_CLOUD_NAME'),
        'api_key' => env('CLOUDINARY_API_KEY'),
        'api_secret' => env('CLOUDINARY_API_SECRET'),
    ],
];
