<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\ApplicationStoreRequest;
use App\Services\SubmissionNotificationDispatcher;
use App\Services\SubmissionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Arr;

class ApplicationController extends Controller
{
    public function store(
        ApplicationStoreRequest $request,
        SubmissionService $service,
        SubmissionNotificationDispatcher $notifications,
    ): JsonResponse {
        $uploads = [];
        foreach ($request->allFiles() as $field => $fieldFiles) {
            foreach (Arr::flatten([$fieldFiles]) as $file) {
                if ($file instanceof UploadedFile) {
                    $uploads[] = ['field' => (string) $field, 'file' => $file];
                }
            }
        }

        $data = $request->validated();
        $application = $service->createApplicationWithFiles($data, $uploads);
        $notifications->dispatch('application-confirmation', $application);
        $notifications->dispatch('application-admin', $application);

        return response()->json([
            'id' => $application->id,
            'reference' => $application->reference,
            'createdAt' => $application->created_at?->utc()->toIso8601String(),
            'files' => $application->files()->get(['doc_key', 'original_name', 'mime_type', 'size'])->map(fn ($file): array => [
                'docKey' => $file->doc_key,
                'originalName' => $file->original_name,
                'contentType' => $file->mime_type,
                'size' => $file->size,
            ])->all(),
        ]);
    }
}
