<?php

// Contrat de validation Laravel pour RequiresTrueConsent. La forme validée alimente la logique métier avant tout
// enregistrement.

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
                if ($this->isJson() && ! is_bool($value)) {
                    $fail('Le consentement JSON doit être un booléen.');

                    return;
                }

                if (! in_array($value, [true, 1, '1', 'true'], true)) {
                    $fail('Vous devez accepter le traitement de vos données personnelles.');
                }
            },
        ];
    }
}
