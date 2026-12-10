<?php

// Contrôleur HTTP DossierController. Reçoit la requête Laravel et transforme le résultat des traitements en
// contrat de réponse pour le client.

namespace App\Http\Controllers\Api\V1\Admin;

use App\Enums\ApplicationStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\Admin\SubmissionDetailResource;
use App\Http\Resources\Admin\SubmissionSummaryResource;
use App\Models\AdminAuditLog;
use App\Models\Application;
use App\Models\ApplicationStatusHistory;
use App\Models\ClubJoin;
use App\Models\Contact;
use App\Models\PreRegistration;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Query\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use LogicException;

class DossierController extends Controller
{
    private const TYPES = ['application', 'contact', 'pre_registration', 'club_join'];

    // Projette les tables métier vers un résumé commun, applique le filtre de type, puis calcule le total et la
    // page triée.
    public function index(Request $request): JsonResponse
    {
        $parameters = $request->validate([
            'limit' => ['sometimes', 'integer', 'min:1'],
            'offset' => ['sometimes', 'integer', 'min:0'],
            'type' => ['sometimes', 'string', Rule::in(self::TYPES)],
        ]);
        $limit = min(
            (int) ($parameters['limit'] ?? 50),
            (int) config('daara.admin_submissions_page_size_max', 100),
        );
        $offset = (int) ($parameters['offset'] ?? 0);
        $types = isset($parameters['type']) ? [$parameters['type']] : self::TYPES;
        $queries = array_map(fn (string $type): Builder => $this->summaryQuery($type), $types);
        $union = $queries[0];

        foreach (array_slice($queries, 1) as $query) {
            $union->unionAll($query);
        }

        // Le compteur porte sur tout le résultat filtré. La requête suivante
        // se limite à la fenêtre demandée et stabilise le tri à date identique.
        $total = (int) DB::query()->fromSub($union, 'submissions')->count();
        $items = DB::query()
            ->fromSub($union, 'submissions')
            ->orderByDesc('created_at')
            ->orderBy('reference')
            ->limit($limit)
            ->offset($offset)
            ->get()
            ->map(fn (object $item): array => SubmissionSummaryResource::make((array) $item)->resolve($request))
            ->all();

        return response()->json([
            'ok' => true,
            // count is this page; total is every dossier matching the filter,
            // which is what the interface needs to know there is a next page.
            'count' => count($items),
            'total' => $total,
            'limit' => $limit,
            'offset' => $offset,
            'items' => $items,
        ]);
    }

    // Résout une référence dans les quatre types de dossiers, enregistre la consultation et sérialise le
    // détail administratif.
    public function show(string $reference, Request $request): JsonResponse
    {
        $item = $this->applicationDetail($reference)
            ?? $this->contactDetail($reference)
            ?? $this->preRegistrationDetail($reference)
            ?? $this->clubJoinDetail($reference);

        abort_if($item === null, 404);

        $admin = $request->user();
        abort_unless($admin instanceof User, 401);
        $this->audit($admin, 'view_detail', (string) $item['type'], $reference, $request);

        return response()->json([
            'ok' => true,
            'item' => SubmissionDetailResource::make($item)->resolve($request),
        ]);
    }

    // Contrôle la permission puis verrouille la candidature pendant la modification. Le statut et l’entrée
    // d’historique suivent la même transaction.
    public function updateStatus(string $reference, Request $request): JsonResponse
    {
        $admin = $request->user();
        abort_unless($admin instanceof User, 401);

        if (! $admin->can_update_submission_status) {
            $this->audit($admin, 'status_update_denied', 'application', $reference, $request);

            return response()->json([
                'success' => false,
                'error' => 'Accès refusé.',
                'details' => (object) [],
            ], 403);
        }

        $validated = $request->validate([
            'status' => ['required', 'string', Rule::in(array_map(
                static fn (ApplicationStatus $status): string => $status->value,
                ApplicationStatus::cases(),
            ))],
            'note' => ['sometimes', 'nullable', 'string', 'max:'.config('daara.admin_status_note_max_length')],
        ]);
        $newStatus = ApplicationStatus::from($validated['status']);

        return DB::transaction(function () use ($reference, $request, $admin, $newStatus, $validated): JsonResponse {
            $application = Application::query()
                ->where('reference', $reference)
                ->lockForUpdate()
                ->first();

            if (! $application) {
                $isOtherDossier = Contact::query()->where('reference', $reference)->exists()
                    || PreRegistration::query()->where('reference', $reference)->exists()
                    || ClubJoin::query()->where('reference', $reference)->exists();

                if ($isOtherDossier) {
                    return response()->json([
                        'success' => false,
                        'error' => 'Le statut ne peut être modifié que pour une candidature.',
                        'details' => (object) [],
                    ], 422);
                }

                abort(404);
            }

            // Seule une différence de statut crée une transition. L’audit enregistre
            // aussi une demande autorisée qui laisse la valeur courante en place.
            $currentStatus = $application->status;
            if ($currentStatus !== $newStatus) {
                $application->status = $newStatus;
                $application->save();
                $application->statusHistories()->create([
                    'user_id' => $admin->getKey(),
                    'from_status' => $currentStatus,
                    'to_status' => $newStatus,
                    'note' => $validated['note'] ?? null,
                ]);
            }

            $this->audit($admin, 'update_status', 'application', $reference, $request);

            $history = $application->statusHistories()
                ->orderBy('created_at')
                ->orderBy('id')
                ->get(['from_status', 'to_status', 'note', 'created_at'])
                ->map(static fn (ApplicationStatusHistory $entry): array => [
                    'fromStatus' => $entry->from_status?->value,
                    'toStatus' => $entry->to_status->value,
                    'note' => $entry->note,
                    'createdAt' => $entry->created_at->toIso8601String(),
                ])
                ->all();

            return response()->json([
                'ok' => true,
                'item' => [
                    'reference' => $application->reference,
                    'status' => $application->status->value,
                    'statusHistory' => $history,
                ],
            ]);
        });
    }

    // Vérifie la permission avant la suppression et journalise son résultat. Les fichiers physiques sont
    // effacés par les événements des modèles associés.
    public function destroy(string $reference, Request $request): JsonResponse
    {
        $admin = $request->user();
        abort_unless($admin instanceof User, 401);

        if (! $admin->can_delete_submissions) {
            $this->audit($admin, 'delete_denied', 'dossier', $reference, $request);

            return response()->json([
                'success' => false,
                'error' => 'Accès refusé.',
                'details' => (object) [],
            ], 403);
        }

        return DB::transaction(function () use ($reference, $request, $admin): JsonResponse {
            $dossier = $this->lockDossier($reference);
            abort_if($dossier === null, 404);

            // Application::deleting takes the attachments and their content
            // with it, and refuses the deletion if any content remains.
            if ($dossier['model']->delete() === false) {
                $this->audit($admin, 'delete_failed', $dossier['type'], $reference, $request);

                return response()->json([
                    'success' => false,
                    'error' => 'Le dossier n’a pas pu être supprimé entièrement. Réessayez plus tard.',
                    'details' => (object) [],
                ], 409);
            }

            // Retire les intentions liées à la demande supprimée. Les jobs déjà
            // publiés relisent le dossier et gèrent eux-mêmes le cas où il a disparu.
            DB::table('submission_notification_intents')
                ->where('dossier_type', $dossier['type'])
                ->where('dossier_id', $dossier['id'])
                ->delete();

            $this->audit($admin, 'delete', $dossier['type'], $reference, $request);

            return response()->json([
                'ok' => true,
                'reference' => $reference,
                'type' => $dossier['type'],
            ]);
        });
    }

    /** @return array{model: Model, type: string, id: int}|null */
    private function lockDossier(string $reference): ?array
    {
        $application = Application::query()->where('reference', $reference)->lockForUpdate()->first();
        if ($application !== null) {
            return ['model' => $application, 'type' => 'application', 'id' => (int) $application->getKey()];
        }

        $contact = Contact::query()->where('reference', $reference)->lockForUpdate()->first();
        if ($contact !== null) {
            return ['model' => $contact, 'type' => 'contact', 'id' => (int) $contact->getKey()];
        }

        $registration = PreRegistration::query()->where('reference', $reference)->lockForUpdate()->first();
        if ($registration !== null) {
            return ['model' => $registration, 'type' => 'pre_registration', 'id' => (int) $registration->getKey()];
        }

        $clubJoin = ClubJoin::query()->where('reference', $reference)->lockForUpdate()->first();

        return $clubJoin !== null
            ? ['model' => $clubJoin, 'type' => 'club_join', 'id' => (int) $clubJoin->getKey()]
            : null;
    }

    /**
     * A json column can decode to something other than an array, so the
     * callers get a shape they can index without checking every time.
     *
     * @return array<string, mixed>
     */
    private function payloadOf(Model $submission): array
    {
        $payload = $submission->getAttribute('payload');

        return is_array($payload) ? $payload : [];
    }

    // Conserve la trace de l’action avec son acteur et la ressource visée. Les appels donnent le nom de
    // l’événement selon le résultat du traitement.
    private function audit(User $admin, string $action, string $resourceType, string $reference, Request $request): void
    {
        AdminAuditLog::query()->create([
            'admin_id' => $admin->getKey(),
            'action' => $action,
            'resource_type' => $resourceType,
            'resource_id' => $reference,
            'ip_address' => $request->ip(),
            'created_at' => now(),
        ]);
    }

    // Projette le type demandé vers les colonnes communes de la liste. La forme homogène permet de réunir les
    // requêtes avec UNION ALL.
    private function summaryQuery(string $type): Builder
    {
        // Each literal is written out rather than interpolated from $type, so
        // no value is ever concatenated into raw SQL here. The column order
        // has to stay identical across the four branches for the union.
        return match ($type) {
            'application' => DB::table('applications')->select('reference', DB::raw("'application' as type"), 'created_at', 'status', DB::raw('parcours as title')),
            'contact' => DB::table('contacts')->select('reference', DB::raw("'contact' as type"), 'created_at', DB::raw('null as status'), DB::raw('objet as title')),
            'pre_registration' => DB::table('pre_registrations')->select('reference', DB::raw("'pre_registration' as type"), 'created_at', DB::raw('null as status'), DB::raw('programme as title')),
            'club_join' => DB::table('club_joins')->select('reference', DB::raw("'club_join' as type"), 'created_at', DB::raw('null as status'), DB::raw('club as title')),
            default => throw new LogicException('Type de dossier non pris en charge.'),
        };
    }

    /** @return array<string, mixed>|null */
    private function applicationDetail(string $reference): ?array
    {
        $application = Application::query()
            ->with(['files', 'statusHistories' => fn ($query) => $query->orderBy('created_at')->orderBy('id')])
            ->where('reference', $reference)
            ->first();

        if (! $application) {
            return null;
        }

        $rawPayload = $application->getRawOriginal('payload');
        $payload = is_string($rawPayload) ? json_decode($rawPayload, true, 512, JSON_THROW_ON_ERROR) : [];
        $payload = is_array($payload) ? $payload : [];

        return [
            'reference' => $application->reference,
            'type' => 'application',
            'createdAt' => $application->created_at,
            'status' => $application->getRawOriginal('status'),
            'statusHistory' => $application->statusHistories->map(static fn (ApplicationStatusHistory $entry): array => [
                'fromStatus' => $entry->from_status?->value,
                'toStatus' => $entry->to_status->value,
                'note' => $entry->note,
                'createdAt' => $entry->created_at->toIso8601String(),
            ])->all(),
            'parcours' => $application->parcours,
            'prenom' => $application->prenom,
            'nom' => $application->nom,
            'email' => $application->email,
            'telephone' => $application->telephone,
            'rgpdChecked' => $application->rgpd_checked,
            'adminNote' => $application->admin_note,
            'motivation' => $payload['motivation'] ?? null,
            'dateNaissance' => $payload['dateNaissance'] ?? null,
            'genre' => $payload['genre'] ?? null,
            'nationalite' => $payload['nationalite'] ?? null,
            'paysResidence' => $payload['paysResidence'] ?? null,
            'telephoneParent' => $payload['telephoneParent'] ?? null,
            'campus' => $payload['campus'] ?? null,
            'diplome' => $payload['diplome'] ?? null,
            'anneeDiplome' => $payload['anneeDiplome'] ?? null,
            'programmesSelectionnes' => $payload['programmesSelectionnes'] ?? [],
            'niveauxSelectionnes' => $payload['niveauxSelectionnes'] ?? [],
            'sources' => $payload['sources'] ?? [],
            'files' => $application->files->map(fn ($file): array => [
                'id' => $file->id,
                'docKey' => $file->doc_key,
                'originalName' => $file->original_name,
                'mimeType' => $file->mime_type,
                'size' => $file->size,
            ])->all(),
        ];
    }

    /** @return array<string, mixed>|null */
    private function contactDetail(string $reference): ?array
    {
        $contact = Contact::query()->where('reference', $reference)->first();

        if (! $contact) {
            return null;
        }

        // The form collects more than the table has columns for; the rest only
        // exists in the payload, and used to be invisible to the reader.
        $payload = $this->payloadOf($contact);

        return [
            'reference' => $contact->reference,
            'type' => 'contact',
            'createdAt' => $contact->created_at,
            'prenom' => $contact->prenom,
            'nom' => $contact->nom,
            'email' => $contact->email,
            'telephone' => $contact->telephone,
            'objet' => $contact->objet,
            'message' => $contact->message,
            'consent' => $contact->consent,
            'profile' => $payload['profile'] ?? null,
            'ville' => $payload['ville'] ?? null,
            'source' => $payload['source'] ?? null,
            'sujet' => $payload['sujet'] ?? null,
            'urgence' => $payload['urgence'] ?? null,
            'contactPref' => $payload['contact_pref'] ?? null,
            'prog' => $payload['prog'] ?? null,
            'campus' => $payload['campus'] ?? null,
            'rentree' => $payload['rentree'] ?? null,
            'niveau' => $payload['niveau'] ?? null,
            'internat' => $payload['internat'] ?? null,
        ];
    }

    /** @return array<string, mixed>|null */
    private function preRegistrationDetail(string $reference): ?array
    {
        $registration = PreRegistration::query()->where('reference', $reference)->first();

        if (! $registration) {
            return null;
        }

        $payload = $this->payloadOf($registration);

        return [
            'reference' => $registration->reference,
            'type' => 'pre_registration',
            'createdAt' => $registration->created_at,
            'sourcePage' => $registration->source_page,
            'fullName' => $registration->full_name,
            'prenom' => $registration->prenom,
            'nom' => $registration->nom,
            'email' => $registration->email,
            'telephone' => $registration->telephone,
            'programme' => $registration->programme,
            'campus' => $registration->campus,
            'internat' => $registration->internat,
            'niveauEtudes' => $registration->niveau_etudes,
            'consent' => $registration->consent,
            'motivation' => $payload['motivation'] ?? null,
            'nationalite' => $payload['nationalite'] ?? null,
            'pays' => $payload['pays'] ?? null,
            'dateNaissance' => $payload['dateNaissance'] ?? null,
            'sources' => $payload['sources'] ?? null,
        ];
    }

    /** @return array<string, mixed>|null */
    private function clubJoinDetail(string $reference): ?array
    {
        $clubJoin = ClubJoin::query()->where('reference', $reference)->first();

        return $clubJoin ? [
            'reference' => $clubJoin->reference,
            'type' => 'club_join',
            'createdAt' => $clubJoin->created_at,
            'club' => $clubJoin->club,
            'prenom' => $clubJoin->prenom,
            'nom' => $clubJoin->nom,
            'email' => $clubJoin->email,
            'whatsapp' => $clubJoin->whatsapp,
            'anneeEtudes' => $clubJoin->annee_etudes,
            'campus' => $clubJoin->campus,
            'motivations' => $clubJoin->motivations,
            'competences' => $clubJoin->competences,
            'consent' => $clubJoin->consent,
        ] : null;
    }
}
