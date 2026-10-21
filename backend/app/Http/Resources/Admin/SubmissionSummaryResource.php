<?php

namespace App\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @property array<string, mixed> $resource */
class SubmissionSummaryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'reference' => $this->resource['reference'],
            'type' => $this->resource['type'],
            'createdAt' => $this->resource['created_at'],
            'status' => $this->resource['status'],
            'title' => mb_substr((string) $this->resource['title'], 0, 100),
        ];
    }
}
