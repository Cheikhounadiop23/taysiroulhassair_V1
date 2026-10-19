<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\ValidationException;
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

        if ($this->input('rgpdChecked') === 'true') {
            $this->merge(['rgpdChecked' => true]);
        } elseif ($this->input('rgpdChecked') === 'false') {
            $this->merge(['rgpdChecked' => false]);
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

    protected function passedValidation(): void
    {
        $files = collect($this->allFiles())
            ->flatten()
            ->filter(fn (mixed $file): bool => $file instanceof UploadedFile)
            ->values();
        $maxFiles = (int) config('daara.upload_max_files', 5);
        $maxTotal = (int) config('daara.upload_max_total_mb', 20) * 1024 * 1024;
        $maxFile = 5 * 1024 * 1024;

        if ($files->count() > $maxFiles) {
            throw ValidationException::withMessages(['files' => "Le dossier ne peut pas contenir plus de {$maxFiles} fichiers."]);
        }

        $total = 0;
        foreach ($files as $file) {
            if ($file->getError() === UPLOAD_ERR_INI_SIZE || $file->getError() === UPLOAD_ERR_FORM_SIZE) {
                abort(413, 'Un fichier dépasse la taille autorisée par PHP.');
            }
            if (! $file->isValid()) {
                throw ValidationException::withMessages(['files' => 'Le transfert d’un fichier a échoué.']);
            }

            $size = (int) $file->getSize();
            if ($size < 1) {
                throw ValidationException::withMessages(['files' => 'Les fichiers vides ne sont pas acceptés.']);
            }
            if ($size > $maxFile) {
                abort(413, 'Un fichier dépasse la limite de 5 Mo.');
            }
            $total += $size;

            $name = $file->getClientOriginalName();
            $extension = strtolower($file->getClientOriginalExtension());
            if (mb_strlen($name) > 255) {
                throw ValidationException::withMessages(['files' => 'Le nom d’origine dépasse 255 caractères.']);
            }
            $allowedTypeThenSuffix = preg_match('/\.(pdf|jpe?g|png)\.[a-z0-9]{1,10}$/i', $name) === 1;
            $executableThenAllowedType = preg_match('/\.(php\d*|phtml|phar|exe|js|html?|svg|bat|cmd|sh|com)\.(pdf|jpe?g|png)$/i', $name) === 1;
            if ($allowedTypeThenSuffix || $executableThenAllowedType) {
                throw ValidationException::withMessages(['files' => 'Les noms avec double extension sont refusés.']);
            }

            $expectedMime = match ($extension) {
                'pdf' => 'application/pdf',
                'jpg', 'jpeg' => 'image/jpeg',
                'png' => 'image/png',
                default => null,
            };
            if ($expectedMime === null) {
                throw ValidationException::withMessages(['files' => 'Seuls les fichiers PDF, JPG et PNG sont acceptés.']);
            }

            $realPath = $file->getRealPath();
            $mime = $realPath === false ? false : (new \finfo(FILEINFO_MIME_TYPE))->file($realPath);
            if ($mime !== $expectedMime) {
                throw ValidationException::withMessages(['files' => 'Le contenu réel du fichier ne correspond pas à son extension PDF, JPG ou PNG.']);
            }
        }

        if ($total > $maxTotal) {
            throw ValidationException::withMessages(['files' => 'La taille totale des pièces jointes dépasse 20 Mo.']);
        }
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
