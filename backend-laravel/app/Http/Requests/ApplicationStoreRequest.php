<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use Illuminate\Foundation\Http\FormRequest;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;

class ApplicationStoreRequest extends FormRequest
{
    use RequiresTrueConsent;

    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $contentType = strtolower((string) $this->header('Content-Type'));
        if (str_contains($contentType, 'application/json')) {
            $body = json_decode($this->getContent(), true);
            if (json_last_error() !== JSON_ERROR_NONE || ! is_array($body)) {
                throw new BadRequestHttpException('Corps JSON invalide.');
            }

            return;
        }

        if (! str_contains($contentType, 'multipart/form-data')) {
            return;
        }

        $parsed = [];
        foreach (['programmesSelectionnes', 'niveauxSelectionnes', 'sources', 'uploadedDocs'] as $field) {
            $value = $this->input($field);
            if (! is_string($value)) {
                continue;
            }

            try {
                $parsed[$field] = json_decode($value, true, 512, JSON_THROW_ON_ERROR);
            } catch (\JsonException) {
                throw new BadRequestHttpException('Un champ JSON multipart est illisible.');
            }
        }

        if ($parsed !== []) {
            $this->merge($parsed);
        }
    }

    public function rules(): array
    {
        return [
            'parcours' => ['required', 'string', 'min:2', 'max:100'],
            'prenom' => ['required', 'string', 'min:2', 'max:50'],
            'nom' => ['required', 'string', 'min:2', 'max:50'],
            'email' => ['required', 'email', 'max:191'],
            'telephone' => ['required', 'string', 'min:5', 'max:20'],
            'motivation' => ['required', 'string', 'min:20', 'max:2000'],
            'rgpdChecked' => $this->trueConsentRules(),
            'dateNaissance' => ['sometimes', 'nullable', 'string', 'max:20'],
            'genre' => ['sometimes', 'nullable', 'string', 'max:10'],
            'nationalite' => ['sometimes', 'nullable', 'string', 'max:50'],
            'paysResidence' => ['sometimes', 'nullable', 'string', 'max:50'],
            'telephoneParent' => ['sometimes', 'nullable', 'string', 'max:20'],
            'campus' => ['sometimes', 'nullable', 'string', 'max:50'],
            'diplome' => ['sometimes', 'nullable', 'string', 'max:100'],
            'anneeDiplome' => ['sometimes', 'nullable', 'string', 'max:20'],
            'programmesSelectionnes' => ['sometimes', 'nullable', 'array'],
            'programmesSelectionnes.*' => ['string'],
            'niveauxSelectionnes' => ['sometimes', 'nullable', 'array'],
            'sources' => ['sometimes', 'nullable', 'array'],
            'sources.*' => ['string'],
            'uploadedDocs' => ['sometimes', 'nullable', 'array'],
            'submittedAtClient' => ['sometimes', 'nullable', 'string', 'max:50'],
        ];
    }

    public function messages(): array
    {
        return [
            'parcours.required' => 'Le parcours est obligatoire.',
            'parcours.min' => 'Le parcours doit contenir au moins 2 caractères.',
            'parcours.max' => 'Le parcours ne peut pas dépasser 100 caractères.',
            'prenom.required' => 'Le prénom est obligatoire.',
            'nom.required' => 'Le nom est obligatoire.',
            'email.required' => 'L’adresse e-mail est obligatoire.',
            'email.email' => 'L’adresse e-mail n’est pas valide.',
            'telephone.required' => 'Le téléphone est obligatoire.',
            'telephone.min' => 'Le téléphone doit contenir au moins 5 caractères.',
            'telephone.max' => 'Le téléphone ne peut pas dépasser 20 caractères.',
            'motivation.required' => 'La motivation est obligatoire.',
            'motivation.min' => 'La motivation doit contenir au moins 20 caractères.',
            'motivation.max' => 'La motivation ne peut pas dépasser 2 000 caractères.',
            'rgpdChecked.required' => 'Votre accord est obligatoire.',
        ];
    }
}
