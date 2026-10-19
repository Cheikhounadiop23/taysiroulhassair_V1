<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use App\Http\Requests\Concerns\UsesConfiguredInputLimits;
use Illuminate\Foundation\Http\FormRequest;

class ContactStoreRequest extends FormRequest
{
    use RequiresTrueConsent;
    use UsesConfiguredInputLimits;

    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'prenom' => $this->input('prenom', ''),
            'nom' => $this->input('nom', ''),
            'objet' => $this->input('objet', 'Contact Général'),
            'message' => $this->input('message', ''),
        ]);
    }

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
