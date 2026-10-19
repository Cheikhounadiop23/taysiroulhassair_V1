<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\RequiresTrueConsent;
use App\Http\Requests\Concerns\UsesConfiguredInputLimits;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;

class ApplicationStoreRequest extends FormRequest
{
    use RequiresTrueConsent;
    use UsesConfiguredInputLimits;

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
            'parcours' => ['required', 'string', 'min:2', $this->textMax('application', 'parcours')],
            'prenom' => ['required', 'string', 'min:2', $this->textMax('application', 'prenom')],
            'nom' => ['required', 'string', 'min:2', $this->textMax('application', 'nom')],
            'email' => ['required', 'email', $this->textMax('application', 'email')],
            'telephone' => ['required', 'string', 'min:5', $this->textMax('application', 'telephone')],
            'motivation' => ['required', 'string', 'min:20', $this->textMax('application', 'motivation')],
            'rgpdChecked' => $this->trueConsentRules(),
            'dateNaissance' => ['sometimes', 'nullable', 'string', $this->textMax('application', 'dateNaissance')],
            'genre' => ['sometimes', 'nullable', 'string', $this->textMax('application', 'genre')],
            'nationalite' => ['sometimes', 'nullable', 'string', $this->textMax('application', 'nationalite')],
            'paysResidence' => ['sometimes', 'nullable', 'string', $this->textMax('application', 'paysResidence')],
            'telephoneParent' => ['sometimes', 'nullable', 'string', $this->textMax('application', 'telephoneParent')],
            'campus' => ['sometimes', 'nullable', 'string', $this->textMax('application', 'campus')],
            'diplome' => ['sometimes', 'nullable', 'string', $this->textMax('application', 'diplome')],
            'anneeDiplome' => ['sometimes', 'nullable', 'string', $this->textMax('application', 'anneeDiplome')],
            'programmesSelectionnes' => ['sometimes', 'nullable', 'array', 'max:'.(int) config('daara.input_limits.arrays.application_programmes.max_items')],
            'programmesSelectionnes.*' => ['string', 'max:'.(int) config('daara.input_limits.arrays.application_programmes.max_item_length')],
            'niveauxSelectionnes' => ['sometimes', 'nullable', 'array', 'max:'.(int) config('daara.input_limits.arrays.application_levels.max_items'), $this->boundedTree('application_levels')],
            'sources' => ['sometimes', 'nullable', 'array', 'max:'.(int) config('daara.input_limits.arrays.application_sources.max_items')],
            'sources.*' => ['string', 'max:'.(int) config('daara.input_limits.arrays.application_sources.max_item_length')],
            'uploadedDocs' => ['sometimes', 'nullable', 'array', 'max:'.(int) config('daara.input_limits.arrays.application_uploaded_docs.max_items'), $this->boundedTree('application_uploaded_docs')],
            'submittedAtClient' => ['sometimes', 'nullable', 'string', $this->textMax('application', 'submittedAtClient')],
        ];
    }

    protected function passedValidation(): void
    {
        $allowedFileFields = (array) config('daara.input_limits.file_fields', ['files']);
        $unexpectedFileFields = array_diff(array_keys($this->allFiles()), $allowedFileFields);
        if ($unexpectedFileFields !== []) {
            throw ValidationException::withMessages(['files' => 'La requête contient un champ de fichier non autorisé.']);
        }

        $files = collect($this->allFiles())
            ->flatten()
            ->filter(fn (mixed $file): bool => $file instanceof UploadedFile)
            ->values();
        $maxFiles = (int) config('daara.upload_max_files', 5);
        $maxTotal = (int) config('daara.upload_max_total_mb', 20) * 1024 * 1024;
        $maxFile = (int) config('daara.input_limits.upload_max_file_bytes', 5 * 1024 * 1024);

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
            if (mb_strlen($name) > (int) config('daara.input_limits.original_file_name_max', 255)) {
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
