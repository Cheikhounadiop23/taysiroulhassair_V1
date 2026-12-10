<?php

// Composant du pipeline HTTP EnsureActiveAdministrator. Décide si et avec quelles garanties la requête poursuit
// son chemin vers le contrôleur.

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureActiveAdministrator
{
    // Point d’entrée appelé par Laravel. Les premières vérifications établissent si le traitement peut
    // avancer dans le contexte courant.
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user || ! $user->is_active) {
            return response()->json([
                'success' => false,
                'error' => 'Authentification requise.',
                'details' => (object) [],
            ], 401);
        }

        if (! $user->is_admin) {
            return response()->json([
                'success' => false,
                'error' => 'Accès refusé.',
                'details' => (object) [],
            ], 403);
        }

        return $next($request);
    }
}
