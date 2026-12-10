<?php

// Contrôleur HTTP AuthController. Reçoit la requête Laravel et transforme le résultat des traitements en
// contrat de réponse pour le client.

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\LoginIdentifier;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\PersonalAccessToken;

class AuthController extends Controller
{
    // Valide les identifiants, normalise la recherche, vérifie le mot de passe et les deux indicateurs du compte,
    // puis délivre un jeton à durée bornée.
    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'username' => ['required', 'string', 'max:191'],
            'password' => ['required', 'string'],
        ]);

        $identifier = LoginIdentifier::normalize($credentials['username']);
        $user = User::query()->whereRaw('LOWER(username) = ?', [$identifier])->first();
        $user ??= User::query()->whereRaw('LOWER(email) = ?', [$identifier])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->getAuthPassword()) || ! $user->is_active || ! $user->is_admin) {
            return response()->json([
                'success' => false,
                'error' => 'Authentification requise.',
                'details' => (object) [],
            ], 401);
        }

        $token = $user->createToken(
            'admin-api',
            ['*'],
            now()->addHours((int) config('daara.access_token_lifetime_hours', 8)),
        )->plainTextToken;

        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
        ]);
    }

    // Révoque le jeton Sanctum présenté par la requête. Les autres jetons du même compte continuent de suivre
    // leur propre cycle de vie.
    public function logout(Request $request): JsonResponse
    {
        $token = $request->user()?->currentAccessToken();

        if ($token instanceof PersonalAccessToken) {
            $token->delete();
        }

        return response()->json(['ok' => true]);
    }

    // Renvoie l’identité administrative et les droits utiles à l’interface à partir de l’utilisateur
    // authentifié.
    public function me(Request $request): JsonResponse
    {
        $user = $request->user();

        abort_unless($user && $user->is_active, 401);

        return response()->json([
            'id' => $user->id,
            'nom' => $user->name,
            'username' => $user->username,
            'email' => $user->email,
            'is_admin' => $user->is_admin,
            'can_download_documents' => $user->can_download_documents,
            'can_update_submission_status' => $user->can_update_submission_status,
            'can_delete_submissions' => $user->can_delete_submissions,
        ]);
    }
}
