<?php

// Contrat de validation Laravel pour PreRegistration. La forme validée alimente la logique métier avant tout
// enregistrement.

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use App\Http\Requests\Concerns\UsesConfiguredInputLimits;
use Illuminate\Foundation\Http\FormRequest;

class PreRegistrationStoreRequest extends FormRequest
{
    use RequiresTrueConsent;
    use UsesConfiguredInputLimits;

    // Autorise le passage au validateur de ce formulaire public. Les contraintes sur les données sont appliquées
    // ensuite par les règles.
    public function authorize(): bool
    {
        return true;
    }

    // Met les variantes du format reçu dans la forme attendue par les règles, avant que Laravel construise les
    // données validées.
    protected function prepareForValidation(): void
    {
        $this->merge(['sourcePage' => $this->input('sourcePage', 'inscription')]);
    }

    // Définit le contrat d’entrée appliqué par Laravel avant le contrôleur. Les champs facultatifs, leurs
    // types et leurs plafonds sont définis indépendamment des contrôles du navigateur.
    public function rules(): array
    {
        return [
            'sourcePage' => ['string', $this->textMax('pre_registration', 'sourcePage')],
            'fullName' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'fullName')],
            'prenom' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'prenom')],
            'nom' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'nom')],
            'email' => ['required', 'email', $this->textMax('pre_registration', 'email')],
            'telephone' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'telephone')],
            'programme' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'programme')],
            'campus' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'campus')],
            'internat' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'internat')],
            'niveauEtudes' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'niveauEtudes')],
            'nationalite' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'nationalite')],
            'pays' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'pays')],
            'dateNaissance' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'dateNaissance')],
            'motivation' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'motivation')],
            'sources' => ['sometimes', 'nullable', 'string', $this->textMax('pre_registration', 'sources')],
            'consent' => $this->trueConsentRules(),
        ];
    }

    // Associe des messages aux règles de validation afin que la réponse indique au demandeur les champs à
    // corriger.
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
