<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ClubJoinStoreRequest;
use App\Services\SubmissionService;
use Illuminate\Http\JsonResponse;

class ClubJoinController extends Controller
{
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
