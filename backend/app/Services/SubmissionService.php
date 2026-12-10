<?php

// Composant métier SubmissionService. Les points d’entrée ci-dessous relient les données validées aux
// opérations persistantes nécessaires à ce traitement.

namespace App\Services;

use App\Enums\ApplicationStatus;
use App\Models\Application;
use App\Models\ClubJoin;
use App\Models\Contact;
use App\Models\PreRegistration;
use App\Services\Documents\DocumentStorage;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\QueryException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use RuntimeException;

class SubmissionService
{
    public function __construct(private DocumentStorage $documentStorage) {}

    /** @param array<string, mixed> $data */
    public function createContact(array $data): Contact
    {
        $version = $this->consentVersion();
        $telephone = $data['telephone'] ?? $data['tel'] ?? null;

        return $this->createWithReference('MSG', now()->utc()->format('Ymd'), function (string $reference) use ($data, $telephone, $version): Contact {
            return Contact::query()->create([
                'reference' => $reference,
                'prenom' => $data['prenom'] ?? '',
                'nom' => $data['nom'] ?? '',
                'email' => $data['email'],
                'telephone' => $telephone,
                'objet' => $data['objet'] ?? 'Contact Général',
                'message' => $data['message'] ?? '',
                'consent' => true,
                'consent_at' => now(),
                'consent_version' => $version,
                'payload' => $data,
            ]);
        });
    }

    /** @param array<string, mixed> $data */
    public function createPreRegistration(array $data): PreRegistration
    {
        $version = $this->consentVersion();

        return $this->createWithReference('PRE', now()->utc()->format('Y'), function (string $reference) use ($data, $version): PreRegistration {
            return PreRegistration::query()->create([
                'reference' => $reference,
                'source_page' => $data['sourcePage'] ?? 'inscription',
                'full_name' => $data['fullName'] ?? null,
                'prenom' => $data['prenom'] ?? null,
                'nom' => $data['nom'] ?? null,
                'email' => $data['email'],
                'telephone' => $data['telephone'] ?? '',
                'programme' => $data['programme'] ?? '',
                'campus' => $data['campus'] ?? null,
                'internat' => $data['internat'] ?? null,
                'niveau_etudes' => $data['niveauEtudes'] ?? null,
                'consent' => true,
                'consent_at' => now(),
                'consent_version' => $version,
                'payload' => $data,
            ]);
        });
    }

    /** @param array<string, mixed> $data */
    public function createClubJoin(array $data): ClubJoin
    {
        $version = $this->consentVersion();

        return $this->createWithReference('CLB', now()->utc()->format('Y'), function (string $reference) use ($data, $version): ClubJoin {
            return ClubJoin::query()->create([
                'reference' => $reference,
                'club' => $data['club'],
                'prenom' => $data['prenom'],
                'nom' => $data['nom'],
                'email' => $data['email'],
                'whatsapp' => $data['whatsapp'] ?? null,
                'annee_etudes' => $data['anneeEtudes'],
                'campus' => $data['campus'] ?? null,
                'motivations' => $data['motivations'],
                'competences' => $data['competences'] ?? null,
                'consent' => true,
                'consent_at' => now(),
                'consent_version' => $version,
                'payload' => $data,
            ]);
        });
    }

    /** @param array<string, mixed> $data */
    public function createApplication(array $data): Application
    {
        $version = $this->consentVersion();

        return $this->createWithReference(
            'APP',
            now()->utc()->format('Y'),
            fn (string $reference): Application => $this->newApplication($reference, $data, $version),
        );
    }

    /** @param array<string, mixed> $data
     * @param  list<array{field: string, file: UploadedFile}>  $uploads
     */
    public function createApplicationWithFiles(array $data, array $uploads): Application
    {
        if ($uploads === []) {
            return $this->createApplication($data);
        }

        $version = $this->consentVersion();
        $retentionMonths = (int) config('daara.document_retention_months', 0);

        return $this->createWithReference('APP', now()->utc()->format('Y'), function (string $reference) use ($data, $uploads, $version, $retentionMonths): Application {
            $application = $this->newApplication($reference, $data, $version);

            // Le chemin physique utilise un UUID. Le nom d’origine reste une métadonnée
            // d’affichage, ce qui évite de lui donner le rôle de chemin sur le disque.
            foreach ($uploads as $upload) {
                $file = $upload['file'];
                $originalName = $file->getClientOriginalName();
                $extension = strtolower($file->getClientOriginalExtension());
                $path = 'applications/'.$reference.'/'.Str::uuid().'.'.$extension;
                // Registered before the write so a partial write is removed
                // too. It fires whichever transaction rolls back: this one,
                // on a failure here, or an enclosing one after this one has
                // committed (the idempotency middleware does so on a 5xx).
                // The content must never outlive its row.
                DB::afterRollBack(fn () => $this->discardStoredDocument($path, $reference));
                if (! $this->documentStorage->store($file, $path)) {
                    throw new RuntimeException('Échec du stockage privé d’une pièce jointe.');
                }

                $realPath = $file->getRealPath();
                $sha256 = $realPath === false ? false : hash_file('sha256', $realPath);
                $mime = $file->getMimeType();
                if (! is_string($sha256) || ! is_string($mime)) {
                    throw new RuntimeException('Métadonnées de pièce jointe indisponibles.');
                }

                // La clé documentaire est un libellé normalisé et borné. Le chemin stocké
                // conserve la valeur générée plus haut pour identifier le contenu réel.
                $stem = pathinfo($originalName, PATHINFO_FILENAME);
                $docKey = Str::before($stem, '.');
                $docKey = mb_substr(preg_replace('/[^a-zA-Z0-9_-]/', '_', $docKey) ?: 'document', 0, 80);

                $application->files()->create([
                    'doc_key' => $docKey,
                    'storage_path' => $path,
                    'original_name' => $originalName,
                    'mime_type' => $mime,
                    'size' => (int) $file->getSize(),
                    'sha256' => $sha256,
                    'expires_at' => $retentionMonths > 0 ? now()->addMonths($retentionMonths) : null,
                ]);
            }

            return $application->load('files');
        });
    }

    // Tente de retirer une écriture disque issue d’une transaction annulée et trace l’échec éventuel du
    // nettoyage.
    private function discardStoredDocument(string $path, string $reference): void
    {
        if (! $this->documentStorage->delete($path) && $this->documentStorage->exists($path)) {
            Log::warning('documents.rollback_cleanup_failed', ['reference' => $reference]);
        }
    }

    // Enregistre l’état initial et horodate l’accord côté serveur. Le payload conserve
    // les champs validés qui ne disposent pas tous d’une colonne dédiée.
    /** @param array<string, mixed> $data */
    private function newApplication(string $reference, array $data, string $version): Application
    {
        return Application::query()->create([
            'reference' => $reference,
            'parcours' => $data['parcours'],
            'prenom' => $data['prenom'],
            'nom' => $data['nom'],
            'email' => $data['email'],
            'telephone' => $data['telephone'],
            'rgpd_checked' => true,
            'consent_at' => now(),
            'consent_version' => $version,
            'status' => ApplicationStatus::New,
            'admin_note' => null,
            'payload' => $data,
        ]);
    }

    // Lit la version approuvée de la notice dans la configuration. Une version absente empêche de produire une
    // preuve de consentement associée au dépôt.
    private function consentVersion(): string
    {
        $version = config('daara.consent_version');
        abort_unless(is_string($version) && trim($version) !== '', 503, 'La version de consentement doit être configurée.');

        return $version;
    }

    // Une collision sur la référence autorise un nouveau tirage. Les autres erreurs sont
    // propagées pour que la transaction englobante traite l’échec réel au lieu de le masquer.
    /** @template TModel of Model
     * @param  callable(string): TModel  $create
     * @return TModel
     */
    private function createWithReference(string $prefix, string $period, callable $create): Model
    {
        for ($attempt = 0; $attempt < 10; $attempt++) {
            $reference = $prefix.'-'.$period.'-'.random_int(1000, 9999);
            try {
                return DB::transaction(fn () => $create($reference));
            } catch (QueryException $exception) {
                $details = strtolower($exception->getMessage());
                $isDuplicate = in_array((string) ($exception->errorInfo[0] ?? ''), ['23000', '23505'], true)
                    && (str_contains($details, 'reference') || str_contains($details, 'unique constraint'));
                if (! $isDuplicate) {
                    throw $exception;
                }
            }
        }

        throw new RuntimeException('Impossible de générer une référence unique.');
    }
}
