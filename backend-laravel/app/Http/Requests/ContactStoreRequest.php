<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use Illuminate\Foundation\Http\FormRequest;

class ContactStoreRequest extends FormRequest
{
    use RequiresTrueConsent;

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
            'prenom' => ['string', 'max:50'],
            'nom' => ['string', 'max:50'],
            'email' => ['required', 'email', 'max:191'],
            'telephone' => ['sometimes', 'nullable', 'string', 'max:20'],
            'tel' => ['sometimes', 'nullable', 'string', 'max:20'],
            'objet' => ['string', 'max:150'],
            'message' => ['string', 'max:2000'],
            'consent' => $this->trueConsentRules(),
            'profile' => ['sometimes', 'nullable', 'string'],
            'ville' => ['sometimes', 'nullable', 'string'],
            'source' => ['sometimes', 'nullable', 'string'],
            'sujet' => ['sometimes', 'nullable', 'string'],
            'urgence' => ['sometimes', 'nullable', 'string'],
            'contact_pref' => ['sometimes', 'nullable', 'string'],
            'prog' => ['sometimes', 'nullable', 'string'],
            'campus' => ['sometimes', 'nullable', 'string'],
            'rentree' => ['sometimes', 'nullable', 'string'],
            'niveau' => ['sometimes', 'nullable', 'string'],
            'internat' => ['sometimes', 'nullable', 'string'],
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
