<?php

namespace App\Services;

use App\Enums\ApplicationStatus;
use App\Models\Application;
use App\Models\ClubJoin;
use App\Models\Contact;
use App\Models\PreRegistration;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class SubmissionService
{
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

        return $this->createWithReference('APP', now()->utc()->format('Y'), function (string $reference) use ($data, $version): Application {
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
        });
    }

    private function consentVersion(): string
    {
        $version = config('daara.consent_version');
        abort_unless(is_string($version) && trim($version) !== '', 503, 'La version de consentement doit être configurée.');

        return $version;
    }

    /** @template TModel of \Illuminate\Database\Eloquent\Model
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
