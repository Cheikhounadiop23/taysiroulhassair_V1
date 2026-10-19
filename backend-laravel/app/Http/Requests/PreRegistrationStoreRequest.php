<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use Illuminate\Foundation\Http\FormRequest;

class PreRegistrationStoreRequest extends FormRequest
{
    use RequiresTrueConsent;

    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge(['sourcePage' => $this->input('sourcePage', 'inscription')]);
    }

    public function rules(): array
    {
        return [
            'sourcePage' => ['string', 'max:50'],
            'fullName' => ['sometimes', 'nullable', 'string', 'max:100'],
            'prenom' => ['sometimes', 'nullable', 'string', 'max:50'],
            'nom' => ['sometimes', 'nullable', 'string', 'max:50'],
            'email' => ['required', 'email', 'max:191'],
            'telephone' => ['sometimes', 'nullable', 'string', 'max:20'],
            'programme' => ['sometimes', 'nullable', 'string', 'max:100'],
            'campus' => ['sometimes', 'nullable', 'string', 'max:50'],
            'internat' => ['sometimes', 'nullable', 'string', 'max:50'],
            'niveauEtudes' => ['sometimes', 'nullable', 'string', 'max:50'],
            'nationalite' => ['sometimes', 'nullable', 'string'],
            'pays' => ['sometimes', 'nullable', 'string'],
            'dateNaissance' => ['sometimes', 'nullable', 'string'],
            'motivation' => ['sometimes', 'nullable', 'string'],
            'sources' => ['sometimes', 'nullable', 'string'],
            'consent' => $this->trueConsentRules(),
        ];
    }

    public function messages(): array
    {
        return [
            'sourcePage.max' => 'La page source ne peut pas dépasser 50 caractères.',
            'fullName.max' => 'Le nom complet ne peut pas dépasser 100 caractères.',
            'email.required' => 'L’adresse e-mail est obligatoire.',
            'email.email' => 'L’adresse e-mail n’est pas valide.',
            'email.max' => 'L’adresse e-mail ne peut pas dépasser 191 caractères.',
            'telephone.max' => 'Le téléphone ne peut pas dépasser 20 caractères.',
            'programme.max' => 'Le programme ne peut pas dépasser 100 caractères.',
            'campus.max' => 'Le campus ne peut pas dépasser 50 caractères.',
            'internat.max' => 'Le champ internat ne peut pas dépasser 50 caractères.',
            'niveauEtudes.max' => 'Le niveau d’études ne peut pas dépasser 50 caractères.',
            'consent.required' => 'Votre accord est obligatoire.',
            'consent.boolean' => 'Votre accord doit être confirmé.',
        ];
    }
}
