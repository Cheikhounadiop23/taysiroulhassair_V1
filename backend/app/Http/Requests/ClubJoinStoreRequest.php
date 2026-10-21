<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use App\Http\Requests\Concerns\UsesConfiguredInputLimits;
use Illuminate\Foundation\Http\FormRequest;

class ClubJoinStoreRequest extends FormRequest
{
    use RequiresTrueConsent;
    use UsesConfiguredInputLimits;

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'club' => ['required', 'string', 'min:2', $this->textMax('club_join', 'club')],
            'prenom' => ['required', 'string', 'min:2', $this->textMax('club_join', 'prenom')],
            'nom' => ['required', 'string', 'min:2', $this->textMax('club_join', 'nom')],
            'email' => ['required', 'email', $this->textMax('club_join', 'email')],
            'whatsapp' => ['sometimes', 'nullable', 'string', $this->textMax('club_join', 'whatsapp')],
            'anneeEtudes' => ['required', 'string', 'min:2', $this->textMax('club_join', 'anneeEtudes')],
            'campus' => ['sometimes', 'nullable', 'string', $this->textMax('club_join', 'campus')],
            'motivations' => ['required', 'array', 'min:1', 'max:'.(int) config('daara.input_limits.arrays.club_motivations.max_items')],
            'motivations.*' => ['string', 'max:'.(int) config('daara.input_limits.arrays.club_motivations.max_item_length')],
            'competences' => ['sometimes', 'nullable', 'string', $this->textMax('club_join', 'competences')],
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
