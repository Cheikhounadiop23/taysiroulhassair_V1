<?php

// Contrôleur HTTP ClubJoinController. Reçoit la requête Laravel et transforme le résultat des traitements en
// contrat de réponse pour le client.

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ClubJoinStoreRequest;
use App\Services\SubmissionService;
use Illuminate\Http\JsonResponse;

class ClubJoinController extends Controller
{
    // Enregistre une adhésion avec son club et ses réponses. La référence permet
    // de retrouver la demande dans l’administration et ce parcours s’arrête au stockage.
    public function store(ClubJoinStoreRequest $request, SubmissionService $service): JsonResponse
    {
        $record = $service->createClubJoin($request->validated());

        return response()->json([
            'id' => $record->id,
            'reference' => $record->reference,
            'createdAt' => $record->created_at?->utc()->toIso8601String(),
        ]);
    }
}
