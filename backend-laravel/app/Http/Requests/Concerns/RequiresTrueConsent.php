<?php

namespace App\Http\Requests\Concerns;

use Closure;

trait RequiresTrueConsent
{
    /** @return array<int, string|Closure> */
    protected function trueConsentRules(): array
    {
        return [
            'required',
            'boolean',
            function (string $attribute, mixed $value, Closure $fail): void {
                if (! in_array($value, [true, 1, '1', 'true'], true)) {
                    $fail('Vous devez accepter le traitement de vos données personnelles.');
                }
            },
        ];
    }
}
