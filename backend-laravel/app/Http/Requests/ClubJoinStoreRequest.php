<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use Illuminate\Foundation\Http\FormRequest;

class ClubJoinStoreRequest extends FormRequest
{
    use RequiresTrueConsent;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'club' => ['required', 'string', 'min:2', 'max:50'],
            'prenom' => ['required', 'string', 'min:2', 'max:50'],
            'nom' => ['required', 'string', 'min:2', 'max:50'],
            'email' => ['required', 'email', 'max:191'],
            'whatsapp' => ['sometimes', 'nullable', 'string', 'max:20'],
            'anneeEtudes' => ['required', 'string', 'min:2', 'max:50'],
            'campus' => ['sometimes', 'nullable', 'string', 'max:50'],
            'motivations' => ['required', 'array', 'min:1'],
            'motivations.*' => ['string'],
            'competences' => ['sometimes', 'nullable', 'string', 'max:500'],
            'consent' => $this->trueConsentRules(),
        ];
    }

    public function messages(): array
    {
        return [
            'club.required' => 'Le club est obligatoire.',
            'prenom.required' => 'Le prénom est obligatoire.',
            'nom.required' => 'Le nom est obligatoire.',
            'email.required' => 'L’adresse e-mail est obligatoire.',
            'email.email' => 'L’adresse e-mail n’est pas valide.',
            'anneeEtudes.required' => 'L’année d’études est obligatoire.',
            'motivations.required' => 'Au moins une motivation est obligatoire.',
            'motivations.min' => 'Au moins une motivation est obligatoire.',
            'consent.required' => 'Votre accord est obligatoire.',
            'consent.boolean' => 'Votre accord doit être confirmé.',
        ];
    }
}
