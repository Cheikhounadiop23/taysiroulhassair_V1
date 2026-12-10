<?php

// Modèle Eloquent ApplicationStatusHistory. Les attributs assignables, conversions et relations ci-dessous
// définissent le passage des colonnes SQL aux traitements PHP.

namespace App\Models;

use App\Enums\ApplicationStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** @property ApplicationStatus|null $from_status
 * @property ApplicationStatus $to_status
 */
class ApplicationStatusHistory extends Model
{
    use HasFactory;

    protected $fillable = ['application_id', 'user_id', 'from_status', 'to_status', 'note'];

    // Déclare les conversions Eloquent utilisées à la lecture et à l’écriture. Les appels métier
    // manipulent ainsi les types PHP attendus pour les colonnes déclarées.
    protected function casts(): array
    {
        return ['from_status' => ApplicationStatus::class, 'to_status' => ApplicationStatus::class];
    }

    /** @return BelongsTo<Application, $this> */
    public function application(): BelongsTo
    {
        return $this->belongsTo(Application::class);
    }

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
