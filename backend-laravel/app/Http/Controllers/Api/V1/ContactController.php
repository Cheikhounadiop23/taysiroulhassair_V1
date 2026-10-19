<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactStoreRequest;
use App\Jobs\SendSubmissionEmail;
use App\Services\SubmissionService;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    public function store(ContactStoreRequest $request, SubmissionService $service): JsonResponse
    {
        $data = $request->validated();
        $contact = $service->createContact($data);
        SendSubmissionEmail::dispatch('contact-admin', $contact->reference, $data)->afterCommit();

        return response()->json([
            'id' => $contact->id,
            'reference' => $contact->reference,
            'createdAt' => $contact->created_at?->utc()->toIso8601String(),
        ]);
    }
}
