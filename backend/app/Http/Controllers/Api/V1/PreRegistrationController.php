<?php

// Contrôleur HTTP PreRegistrationController. Reçoit la requête Laravel et transforme le résultat des
// traitements en contrat de réponse pour le client.

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\PreRegistrationStoreRequest;
use App\Services\SubmissionNotificationDispatcher;
use App\Services\SubmissionService;
use Illuminate\Http\JsonResponse;

class PreRegistrationController extends Controller
{
    // Enregistre la préinscription, programme un accusé de réception et une alerte
    // administrative, puis répond avec la référence sans attendre les envois.
    public function store(
        PreRegistrationStoreRequest $request,
        SubmissionService $service,
        SubmissionNotificationDispatcher $notifications,
    ): JsonResponse {
        $data = $request->validated();
        $record = $service->createPreRegistration($data);
        $notifications->dispatch('pre-registration-confirmation', $record);
        $notifications->dispatch('pre-registration-admin', $record);

        return response()->json([
            'id' => $record->id,
            'reference' => $record->reference,
            'createdAt' => $record->created_at?->utc()->toIso8601String(),
        ]);
    }
}
