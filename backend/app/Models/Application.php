<?php

// Modèle Eloquent Application. Les attributs assignables, conversions et relations ci-dessous définissent le
// passage des colonnes SQL aux traitements PHP.

namespace App\Models;

use App\Enums\ApplicationStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** @property ApplicationStatus $status */
class Application extends Model
{
    use HasFactory;

    protected $fillable = ['reference', 'parcours', 'prenom', 'nom', 'email', 'telephone', 'rgpd_checked', 'consent_at', 'consent_version', 'status', 'admin_note', 'payload'];

    // Déclare les conversions Eloquent utilisées à la lecture et à l’écriture. Les appels métier
    // manipulent ainsi les types PHP attendus pour les colonnes déclarées.
    protected function casts(): array
    {
        return ['rgpd_checked' => 'boolean', 'consent_at' => 'immutable_datetime', 'status' => ApplicationStatus::class, 'payload' => 'array'];
    }

    // Enregistre les événements du modèle. Les opérations Eloquent déclenchent ces callbacks lors de leur
    // cycle de vie.
    protected static function booted(): void
    {
        // The database cascade on application_files never fires model events,
        // so the attachments are deleted here to take their content with them.
        static::deleting(function (Application $application): bool {
            foreach ($application->files as $file) {
                if ($file->delete() === false) {
                    return false;
                }
            }

            return true;
        });
    }

    /** @return HasMany<ApplicationFile, $this> */
    public function files(): HasMany
    {
        return $this->hasMany(ApplicationFile::class);
    }

    /** @return HasMany<ApplicationStatusHistory, $this> */
    public function statusHistories(): HasMany
    {
        return $this->hasMany(ApplicationStatusHistory::class);
    }
}
