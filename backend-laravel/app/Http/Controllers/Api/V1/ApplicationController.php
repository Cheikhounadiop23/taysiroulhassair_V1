<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ApplicationStoreRequest;
use App\Jobs\SendSubmissionEmail;
use App\Services\SubmissionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;

class ApplicationController extends Controller
{
    public function store(ApplicationStoreRequest $request, SubmissionService $service): JsonResponse
    {
        if ($request->allFiles() !== []) {
            throw ValidationException::withMessages(['files' => 'Le dépôt de pièces jointes sera activé à la phase de stockage privé.']);
        }

        $data = $request->validated();
        $application = $service->createApplication($data);
        SendSubmissionEmail::dispatch('application-confirmation', $application->reference, $data)->afterCommit();
        SendSubmissionEmail::dispatch('application-admin', $application->reference, $data + ['file_count' => 0])->afterCommit();

        return response()->json([
            'id' => $application->id,
            'reference' => $application->reference,
            'createdAt' => $application->created_at?->utc()->toIso8601String(),
            'files' => [],
        ]);
    }
}
