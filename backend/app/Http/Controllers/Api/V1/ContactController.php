<?php

// Contrôleur HTTP ContactController. Reçoit la requête Laravel et transforme le résultat des traitements en
// contrat de réponse pour le client.

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactStoreRequest;
use App\Services\SubmissionNotificationDispatcher;
use App\Services\SubmissionService;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    // Enregistre le message validé et programme l’alerte administrative.
    // La référence permet de retrouver ce message parmi les autres types de dossiers.
    public function store(
        ContactStoreRequest $request,
        SubmissionService $service,
        SubmissionNotificationDispatcher $notifications,
    ): JsonResponse {
        $data = $request->validated();
        $contact = $service->createContact($data);
        $notifications->dispatch('contact-admin', $contact);

        return response()->json([
            'id' => $contact->id,
            'reference' => $contact->reference,
            'createdAt' => $contact->created_at?->utc()->toIso8601String(),
        ]);
    }
}
