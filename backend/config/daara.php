<?php

// Configuration de limites métier des formulaires, rétention, consentement et options propres à
// l’administration. Les valeurs déployées viennent de l’environnement et les valeurs de repli restent
// visibles dans la définition ci-dessous.

return [
    'project_name' => env('PROJECT_NAME', 'Daara Taysiroul Hassir API'),
    'project_version' => env('PROJECT_VERSION', '1.0.0'),
    'api_prefix' => env('API_V1_STR', '/api/v1'),
    'environment_name' => env('ENVIRONMENT', env('APP_ENV', 'local')),
    'admin_notification_email' => env('ADMIN_NOTIFICATION_EMAIL'),
    'consent_version' => env('CONSENT_VERSION'),
    'access_token_lifetime_hours' => max(1, (int) env('ACCESS_TOKEN_LIFETIME_HOURS', 8)),
    'admin_submissions_page_size_max' => max(1, (int) env('ADMIN_SUBMISSIONS_PAGE_SIZE_MAX', 100)),
    'admin_status_note_max_length' => max(1, (int) env('ADMIN_STATUS_NOTE_MAX_LENGTH', 2000)),
    'upload_max_files' => (int) env('UPLOAD_MAX_FILES', 5),
    'upload_max_total_mb' => (int) env('UPLOAD_MAX_TOTAL_MB', 20),
    'input_limits' => [
        'json_body_bytes' => 256 * 1024,
        'multipart_body_bytes' => (((int) env('UPLOAD_MAX_TOTAL_MB', 20)) + 5) * 1024 * 1024,
        'upload_max_file_bytes' => 5 * 1024 * 1024,
        'original_file_name_max' => 255,
        'file_fields' => ['files', 'fichier_cv', 'fichier_photo'],
        'text' => [
            'contact' => [
                'prenom' => 50, 'nom' => 50, 'email' => 191, 'telephone' => 20, 'tel' => 20,
                'objet' => 150, 'message' => 2000, 'profile' => 100, 'ville' => 100, 'source' => 100,
                'sujet' => 150, 'urgence' => 50, 'contact_pref' => 50, 'prog' => 100, 'campus' => 50,
                'rentree' => 30, 'niveau' => 50, 'internat' => 20,
            ],
            'pre_registration' => [
                'sourcePage' => 50, 'fullName' => 100, 'prenom' => 50, 'nom' => 50, 'email' => 191,
                'telephone' => 20, 'programme' => 100, 'campus' => 50, 'internat' => 50,
                'niveauEtudes' => 50, 'nationalite' => 50, 'pays' => 50, 'dateNaissance' => 20,
                'motivation' => 2000, 'sources' => 1000,
            ],
            'club_join' => [
                'club' => 50, 'prenom' => 50, 'nom' => 50, 'email' => 191, 'whatsapp' => 20,
                'anneeEtudes' => 50, 'campus' => 50, 'competences' => 500,
            ],
            'application' => [
                'parcours' => 100, 'prenom' => 50, 'nom' => 50, 'email' => 191, 'telephone' => 20,
                'motivation' => 2000, 'dateNaissance' => 20, 'genre' => 10, 'nationalite' => 50,
                'paysResidence' => 50, 'telephoneParent' => 20, 'campus' => 50, 'diplome' => 100,
                'anneeDiplome' => 20, 'submittedAtClient' => 50,
            ],
        ],
        'arrays' => [
            'club_motivations' => ['max_items' => 20, 'max_item_length' => 200],
            'application_programmes' => ['max_items' => 20, 'max_item_length' => 100],
            'application_levels' => ['max_items' => 20, 'max_item_length' => 100, 'max_depth' => 3],
            'application_sources' => ['max_items' => 20, 'max_item_length' => 100],
            'application_uploaded_docs' => ['max_items' => 5, 'max_item_length' => 255, 'max_depth' => 3],
        ],
    ],
    // 0 signifie aucune expiration : les pièces jointes sont conservées sans
    // limite et la purge planifiée n'est pas enregistrée. Décision du
    // responsable des données du 24 octobre 2026, voir
    // ../docs/donnees-personnelles.md.
    'document_retention_months' => max(0, (int) env('DOCUMENT_RETENTION_MONTHS', 0)),
    'failed_job_retention_days' => max(1, (int) env('FAILED_JOB_RETENTION_DAYS', 30)),
    'cloudinary' => [
        'cloud_name' => env('CLOUDINARY_CLOUD_NAME'),
        'api_key' => env('CLOUDINARY_API_KEY'),
        'api_secret' => env('CLOUDINARY_API_SECRET'),
    ],
];
