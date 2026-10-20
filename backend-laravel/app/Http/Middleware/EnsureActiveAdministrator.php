<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureActiveAdministrator
{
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
