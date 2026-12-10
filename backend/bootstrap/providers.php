<?php

// Liste les fournisseurs de services chargés au démarrage de Laravel et permet au framework de découvrir les
// liaisons propres au projet.

use App\Providers\AppServiceProvider;

return [
    AppServiceProvider::class,
];
