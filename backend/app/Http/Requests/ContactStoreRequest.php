<?php

// Contrat de validation Laravel pour Contact. La forme validée alimente la logique métier avant tout
// enregistrement.

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use App\Http\Requests\Concerns\UsesConfiguredInputLimits;
use Illuminate\Foundation\Http\FormRequest;

class ContactStoreRequest extends FormRequest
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
        $this->merge([
            'prenom' => $this->input('prenom', ''),
            'nom' => $this->input('nom', ''),
            'objet' => $this->input('objet', 'Contact Général'),
            'message' => $this->input('message', ''),
        ]);
    }

    // Définit le contrat d’entrée appliqué par Laravel avant le contrôleur. Les champs facultatifs, leurs
    // types et leurs plafonds sont définis indépendamment des contrôles du navigateur.
    public function rules(): array
    {
        return [
            'prenom' => ['string', $this->textMax('contact', 'prenom')],
            'nom' => ['string', $this->textMax('contact', 'nom')],
            'email' => ['required', 'email', $this->textMax('contact', 'email')],
            'telephone' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'telephone')],
            'tel' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'tel')],
            'objet' => ['string', $this->textMax('contact', 'objet')],
            'message' => ['string', $this->textMax('contact', 'message')],
            'consent' => $this->trueConsentRules(),
            'profile' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'profile')],
            'ville' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'ville')],
            'source' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'source')],
            'sujet' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'sujet')],
            'urgence' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'urgence')],
            'contact_pref' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'contact_pref')],
            'prog' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'prog')],
            'campus' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'campus')],
            'rentree' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'rentree')],
            'niveau' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'niveau')],
            'internat' => ['sometimes', 'nullable', 'string', $this->textMax('contact', 'internat')],
        ];
    }

    // Associe des messages aux règles de validation afin que la réponse indique au demandeur les champs à
    // corriger.
    public function messages(): array
    {
        return [
            'email.required' => 'L’adresse e-mail est obligatoire.',
            'email.email' => 'L’adresse e-mail n’est pas valide.',
            'prenom.max' => 'Le prénom ne peut pas dépasser 50 caractères.',
            'nom.max' => 'Le nom ne peut pas dépasser 50 caractères.',
            'telephone.max' => 'Le téléphone ne peut pas dépasser 20 caractères.',
            'tel.max' => 'Le téléphone ne peut pas dépasser 20 caractères.',
            'objet.max' => 'L’objet ne peut pas dépasser 150 caractères.',
            'message.max' => 'Le message ne peut pas dépasser 2 000 caractères.',
            'consent.required' => 'Votre accord est obligatoire.',
            'consent.boolean' => 'Votre accord doit être confirmé.',
        ];
    }
}
