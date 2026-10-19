<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\PreRegistrationStoreRequest;
use App\Jobs\SendSubmissionEmail;
use App\Services\SubmissionService;
use Illuminate\Http\JsonResponse;

class PreRegistrationController extends Controller
{
    public function store(PreRegistrationStoreRequest $request, SubmissionService $service): JsonResponse
    {
        $data = $request->validated();
        $record = $service->createPreRegistration($data);
        SendSubmissionEmail::dispatch('pre-registration-confirmation', $record->id)->afterCommit();
        SendSubmissionEmail::dispatch('pre-registration-admin', $record->id)->afterCommit();

        return response()->json([
            'id' => $record->id,
            'reference' => $record->reference,
            'createdAt' => $record->created_at?->utc()->toIso8601String(),
        ]);
    }
}
