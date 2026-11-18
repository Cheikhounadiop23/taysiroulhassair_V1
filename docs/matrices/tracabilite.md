# Matrice de traçabilité

Chaque exigence fonctionnelle est reliée à l'écran qui la porte, à l'endpoint,
au code qui l'implémente et aux tests qui la prouvent. La dernière colonne montre
ce qui **n'est pas** couvert.

État au 2026-11-17. Tests backend dans `backend/tests/Feature/` ; tests frontend
dans `frontend/src/`.

**Couverture :** ✅ testée · ⚠️ partiellement · ❌ aucun test

## Soumissions publiques

| ID | Exigence | Écran | Endpoint | Code | Tests backend | Tests frontend | Écarts |
|---|---|---|---|---|---|---|---|
| EX-01 | Envoyer un message de contact | `/contact` — `ContactForm` | `POST /contacts` | `ContactController`, `ContactStoreRequest` | ✅ `PublicSubmissionTest` (champs déclarés, consentement, limite 3/min), `InputLimitsTest::test_contact_text_field_…` | ❌ | `alert()` ; valeur par défaut périmée (DT-09) |
| EX-02 | Se préinscrire | `/inscription` — `InscriptionForm` | `POST /pre-registrations` | `PreRegistrationController`, `PreRegistrationStoreRequest` | ✅ `PublicSubmissionTest`, `ConsentJsonContractTest::test_pre_registration_…` | ❌ | Message d'erreur technique visible du public (DT-09) |
| EX-03 | Adhérer à un club | `/vie-associative` | `POST /club-joins` | `ClubJoinController`, `ClubJoinStoreRequest` | ✅ `PublicSubmissionTest::test_club_join_rejects_…`, `InputLimitsTest::test_club_motivations_…`, `SubmissionIdempotencyTest::test_same_club_join_key_…` | ❌ | Aucune notification (DT-05) |
| EX-04 | Déposer une candidature avec pièces jointes | `/candidature` — `ApplicationForm` | `POST /applications` (multipart) | `ApplicationController`, `ApplicationStoreRequest`, `SubmissionService::createApplicationWithFiles` | ✅ `ApplicationDocumentsTest` (9 tests : stockage privé, types, doubles extensions, limites, nettoyage sur échec) | ✅ `ApplicationForm.test.tsx` (13 tests) | — |
| EX-05 | Consentement obligatoire, horodaté et versionné | Tous les formulaires | Les 4 ci-dessus | `RequiresTrueConsent`, `SubmissionService::consentVersion` | ✅ `ConsentJsonContractTest` (5), `PublicSubmissionTest::test_required_true_consent_…` | ⚠️ via `ApplicationForm` seulement | — |
| EX-06 | Un double envoi ne crée pas deux dossiers | Tous les formulaires | Les 4 ci-dessus | `RequireSubmissionIdempotencyKey`, `lib/idempotency.ts` | ✅ `SubmissionIdempotencyTest` (12, dont la concurrence et l'échec après création) | ✅ `idempotency.test.ts` (4) | Rejeu sur deadlock (DT-02, atténué) |
| EX-07 | Rejeter les requêtes trop volumineuses | Tous les formulaires | Les 4 ci-dessus | `RejectOversizedPost`, `config/daara.php` | ✅ `InputLimitsTest` (6, dont l'alias `/api`), `ApplicationDocumentsTest::test_invalid_json_and_php_post_limit_…` | ✅ limites de fichiers dans `ApplicationForm.test.tsx` | — |
| EX-08 | Prévenir l'administration et confirmer au candidat par email | — | — | `SubmissionNotificationDispatcher`, `SendSubmissionEmail`, gabarits `resources/views/emails/` | ✅ `SendSubmissionEmailTest` (8), `SubmissionNotificationIntentTest` (4), `SubmissionNotificationConcurrencyTest` | — | Verrous tenus pendant SMTP (DT-03) ; Brevo codé en dur (DT-04) |

## Espace d'administration

| ID | Exigence | Écran | Endpoint | Code | Tests backend | Tests frontend | Écarts |
|---|---|---|---|---|---|---|---|
| EX-09 | Se connecter | `/admin/login` | `POST /auth/login` | `AuthController::login`, limiteur `auth-login` | ✅ `AdminAuthenticationTest` (refus générique, limites IP + identifiant, pas d'identifiants dans les journaux) | ⚠️ `adminApi.test.ts` (appel), page non testée | Durée de réponse révélatrice (DT-15) |
| EX-10 | Session expirée ou déconnexion | Toutes les pages admin | `POST /auth/logout`, `GET /auth/me` | `AuthController`, `lib/adminSession.ts` | ✅ `test_expired_token_is_rejected_after_eight_hours`, `test_logout_revokes_the_current_token` | ✅ `adminApi.test.ts` (401 efface la session, 403 la conserve) | — |
| EX-11 | Lister les dossiers des 4 types | `/admin/dashboard` | `GET /admin/dossiers` | `DossierController::index` | ✅ `AdminSubmissionReadTest` (pagination, plafond, filtre, champs minimaux) | ⚠️ `adminApi.test.ts` (requête), page non testée | Pas de recherche (DT-24) |
| EX-12 | Consulter le détail d'un dossier | `/admin/dashboard/dossiers/[reference]` | `GET /admin/dossiers/{reference}` | `DossierController::show`, `SubmissionDetailResource` | ✅ `AdminSubmissionReadTest` (liste blanche, champs de `payload`, `payload` invalide) | ❌ | — |
| EX-13 | Télécharger une pièce jointe | Détail du dossier | `GET /admin/dossiers/{reference}/files/{id}` | `DocumentDownloadController`, `LocalPrivateDocumentStorage::readStream` | ✅ `AdminDocumentDownloadTest` (6 : permission, intégrité, traversée de chemin) | ❌ `downloadDocument` non testé | Pas d'antivirus (DT-23) |
| EX-14 | Changer le statut d'une candidature | Détail du dossier | `POST /admin/dossiers/{reference}/status` | `DossierController::updateStatus` | ✅ `AdminApplicationStatusUpdateTest` (11) | ❌ | — |
| EX-15 | Supprimer définitivement un dossier | Détail du dossier | `DELETE /admin/dossiers/{reference}` | `DossierController::destroy`, hooks `deleting` des modèles | ✅ `AdminSubmissionDeleteTest` (8) | ⚠️ `adminApi.test.ts` (appel), interface non testée | — |
| EX-16 | Journaliser chaque action et chaque refus | — | Endpoints admin | `audit()` dans les contrôleurs admin | ✅ dans les tests EX-12 à EX-15 | — | Pas de rétention (ADR 0009) |

## Exploitation

| ID | Exigence | Code | Tests | Écarts |
|---|---|---|---|---|
| EX-17 | Sonde de santé avec la base | `routes/api.php` (`/health`) | ✅ `HealthEndpointTest` (2) | — |
| EX-18 | Contrôler la configuration avant la mise en ligne | `CheckEnvironment` | ⚠️ `CheckEnvironmentTest` (2 : CORS de production, destinataire admin) | Limites d'upload, stockage, SMTP non testés |
| EX-19 | Créer un administrateur sans droits par défaut | `CreateAdmin` | ⚠️ `CreateAdminCommandTest` (4) | Octroi de `can_delete_submissions` non testé |
| EX-20 | Purges planifiées | `routes/console.php`, `PurgeExpiredDocuments`, `PruneExpiredIdempotencyKeys` | ✅ `DocumentRetentionScheduleTest`, `FailedJobRetentionTest`, `test_expired_idempotency_records_are_pruned_hourly` | — |
| EX-21 | En-têtes de sécurité et CSP | `frontend/next.config.ts` | ❌ | Aucun test automatique ; vérification manuelle (ADR 0012) |
| EX-22 | Compatibilité `/api` | `routes/api.php` | ✅ `ApiCompatibilityAliasTest`, tests « legacy » dans les autres fichiers | Date de retrait (ADR 0010) |
| EX-23 | Migrations réversibles | `database/migrations/` | ✅ `SchemaMigrationTest` | — |
| EX-24 | Les tests ne touchent jamais une autre base | `tests/Support/TestDatabaseGuard.php` | ✅ `TestDatabaseGuardTest` (6) | — |

## Bilan

- **Backend :** les 24 exigences ont au moins un test ; 119 tests au total.
- **Frontend :** seuls la candidature, le client de l'API admin et la génération
  de clé sont testés. Contact, préinscription, adhésion et toutes les pages admin
  n'ont aucun test (DT-11) : c'est désormais le trou le plus important.

## Tenir la matrice à jour

Toute pull request qui ajoute une exigence, un endpoint ou un écran ajoute ou
modifie sa ligne ici, avec le nom des tests qui la couvrent.
