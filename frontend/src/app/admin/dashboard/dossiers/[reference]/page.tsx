// Détail administratif résolu par la référence de route. Affiche les champs projetés par Laravel et pilote le téléchargement, le changement de statut et la suppression selon le profil.

'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  AdminApiError,
  ApplicationStatus,
  ApplicationStatusHistoryEntry,
  AdminProfile,
  DossierDetail,
  getAdminApiErrorMessage,
  getDossier,
  hasAdminSession,
  me,
  deleteDossier,
  downloadDocument,
  logout,
  updateStatus,
} from '@/lib/adminApi';
import { clearAdminSession } from '@/lib/adminSession';
import AdminWorkspace from '../../../AdminWorkspace';
import styles from '../../../admin.module.css';

function displayValue(value: unknown): string {
  if (value === null || value === undefined || value === '') {
    return '—';
  }
  if (typeof value === 'boolean') {
    return value ? 'Oui' : 'Non';
  }
  if (Array.isArray(value)) {
    return value.length ? value.map((entry) => displayValue(entry)).join(', ') : '—';
  }
  if (typeof value === 'object') {
    return JSON.stringify(value);
  }
  return String(value);
}

function fieldLabel(field: string): string {
  const labels: Record<string, string> = {
    application: 'Candidature',
    contact: 'Contact',
    pre_registration: 'Préinscription',
    club_join: 'Adhésion au club',
    parcours: 'Parcours',
    prenom: 'Prénom',
    nom: 'Nom',
    email: 'E-mail',
    telephone: 'Téléphone',
    rgpdChecked: 'Consentement RGPD',
    adminNote: 'Note interne',
    motivation: 'Motivation',
    dateNaissance: 'Date de naissance',
    genre: 'Genre',
    nationalite: 'Nationalité',
    paysResidence: 'Pays de résidence',
    telephoneParent: 'Téléphone du parent',
    campus: 'Campus',
    diplome: 'Diplôme',
    anneeDiplome: 'Année du diplôme',
    programmesSelectionnes: 'Programmes sélectionnés',
    niveauxSelectionnes: 'Niveaux sélectionnés',
    sources: 'Sources',
    sourcePage: 'Page source',
    fullName: 'Nom complet',
    programme: 'Programme',
    internat: 'Internat',
    niveauEtudes: 'Niveau d’études',
    objet: 'Objet',
    message: 'Message',
    consent: 'Consentement',
    club: 'Club',
    whatsapp: 'WhatsApp',
    anneeEtudes: 'Année d’études',
    motivations: 'Motivations',
    competences: 'Compétences',
  };
  return labels[field] ?? field;
}

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  new: 'Nouvelle',
  reviewing: 'En cours d’examen',
  pending_documents: 'Documents en attente',
  accepted: 'Acceptée',
  rejected: 'Refusée',
};

function isApplicationStatus(value: string): value is ApplicationStatus {
  return Object.prototype.hasOwnProperty.call(STATUS_LABELS, value);
}

function formatStatusDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date inconnue'
    : date.toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function AdminDossierDetail() {
  const router = useRouter();
  const params = useParams<{ reference: string }>();
  const reference = params.reference;
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [dossier, setDossier] = useState<DossierDetail | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [downloadingFileId, setDownloadingFileId] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus>('new');
  const [statusNote, setStatusNote] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isStatusConfirmationOpen, setIsStatusConfirmationOpen] = useState(false);
  const statusUpdateLock = useRef(false);
  const statusDialogRef = useRef<HTMLDialogElement>(null);
  const statusCancelButtonRef = useRef<HTMLButtonElement>(null);
  const statusTriggerRef = useRef<HTMLButtonElement>(null);
  const [error, setError] = useState('');
  const [isDeleteConfirmationOpen, setIsDeleteConfirmationOpen] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const deleteLock = useRef(false);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);
  const deleteCancelButtonRef = useRef<HTMLButtonElement>(null);
  const deleteTriggerRef = useRef<HTMLButtonElement>(null);

  // Synchronise le dialogue natif avec l’état React et place le focus sur le contrôle d’annulation.
  useEffect(() => {
    const dialog = statusDialogRef.current;
    if (!dialog) {
      return;
    }

    if (isStatusConfirmationOpen && !dialog.open) {
      dialog.showModal();
      statusCancelButtonRef.current?.focus();
    } else if (!isStatusConfirmationOpen && dialog.open) {
      dialog.close();
      statusTriggerRef.current?.focus();
    }
  }, [isStatusConfirmationOpen]);

  // Synchronise le dialogue natif avec l’état React et place le focus sur le contrôle d’annulation.
  useEffect(() => {
    const dialog = deleteDialogRef.current;
    if (!dialog) {
      return;
    }

    if (isDeleteConfirmationOpen && !dialog.open) {
      dialog.showModal();
      deleteCancelButtonRef.current?.focus();
    } else if (!isDeleteConfirmationOpen && dialog.open) {
      dialog.close();
      deleteTriggerRef.current?.focus();
    }
  }, [isDeleteConfirmationOpen]);

  // Valide le profil auprès du serveur au montage et protège la mise à jour d’état si l’écran est quitté pendant l’appel.
  useEffect(() => {
    let isCurrent = true;

    // Valide une session locale auprès de l’API avant d’exposer les données et opérations de l’écran.
    async function checkSession() {
      // This guard improves navigation only; the API enforces authorization on every request.
      if (!hasAdminSession()) {
        router.replace('/admin/login');
        return;
      }

      try {
        const currentProfile = await me();
        if (!isCurrent) {
          return;
        }
        if (!currentProfile.is_admin) {
          clearAdminSession();
          router.replace('/admin/login');
          return;
        }
        setProfile(currentProfile);
      } catch (requestError) {
        if (isCurrent && !(requestError instanceof AdminApiError && requestError.status === 401)) {
          setError(getAdminApiErrorMessage(requestError));
        }
      } finally {
        if (isCurrent) {
          setIsCheckingSession(false);
        }
      }
    }

    void checkSession();
    return () => {
      isCurrent = false;
    };
  }, [router]);

  // Récupère le dossier associé à la référence active après validation de la session.
  useEffect(() => {
    if (!profile) {
      return;
    }

    let isCurrent = true;

    void getDossier(reference)
      .then((response) => {
        if (isCurrent) {
          setDossier(response.item);
          setSelectedStatus(response.item.status ?? 'new');
          setError('');
        }
      })
      .catch((requestError: unknown) => {
        if (isCurrent && !(requestError instanceof AdminApiError && requestError.status === 401)) {
          setError(getAdminApiErrorMessage(requestError));
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [profile, reference]);

  // Orchestre la demande de révocation et la sortie locale de l’espace administratif.
  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await logout();
    } catch {
      // The browser session is cleared below even if the API is unavailable.
    } finally {
      clearAdminSession();
      router.replace('/admin/login');
    }
  }

  // Gère l’état de téléchargement pour une pièce et répercute les erreurs de l’API dans l’écran.
  async function handleDownload(fileId: number) {
    setDownloadingFileId(fileId);
    setError('');
    try {
      await downloadDocument(reference, fileId);
    } catch (requestError) {
      setError(getAdminApiErrorMessage(requestError));
    } finally {
      setDownloadingFileId(null);
    }
  }

  // Applique le changement au dossier courant après confirmation. Le verrou local empêche deux validations simultanées.
  async function handleStatusUpdate() {
    if (!dossier || dossier.type !== 'application' || statusUpdateLock.current || isUpdatingStatus) {
      return;
    }

    statusUpdateLock.current = true;
    setIsUpdatingStatus(true);
    setError('');
    try {
      const response = await updateStatus(dossier.reference, selectedStatus, statusNote);
      setDossier((current) => current
        ? { ...current, status: response.item.status, statusHistory: response.item.statusHistory }
        : current);
      setStatusNote('');
      setIsStatusConfirmationOpen(false);
    } catch (requestError) {
      setError(getAdminApiErrorMessage(requestError));
    } finally {
      setIsUpdatingStatus(false);
      statusUpdateLock.current = false;
    }
  }

  // Déclenche la suppression confirmée et traite navigation, verrou local et message d’erreur selon le résultat.
  async function handleDelete() {
    if (!dossier || deleteLock.current || isDeleting) {
      return;
    }

    deleteLock.current = true;
    setIsDeleting(true);
    setDeleteError('');
    try {
      await deleteDossier(dossier.reference);
      router.replace('/admin/dashboard');
    } catch (requestError) {
      setDeleteError(getAdminApiErrorMessage(requestError));
      setIsDeleting(false);
    } finally {
      deleteLock.current = false;
    }
  }

  if (isCheckingSession || !profile) {
    return error ? (
      <main className={styles.loginPage}>
        <p className={styles.loginError} role="alert">{error}</p>
      </main>
    ) : null;
  }

  const fields = dossier
    ? Object.entries(dossier).filter(([key]) => !['reference', 'type', 'createdAt', 'status', 'statusHistory', 'files'].includes(key))
    : [];
  const createdAt = dossier ? new Date(dossier.createdAt) : null;
  const formattedDate = createdAt && !Number.isNaN(createdAt.getTime())
    ? createdAt.toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })
    : '—';

  return (
    <AdminWorkspace profile={profile} isLoggingOut={isLoggingOut} onLogout={handleLogout}>
      <main className={styles.pageMain}>
        <Link href="/admin/dashboard" className={styles.backLink}>
          <span aria-hidden="true">←</span> Retour aux dossiers
        </Link>

        <header className={styles.detailHeading}>
          <div>
            <p className={styles.eyebrow}>Consultation</p>
            <h1 className={styles.pageTitle}>{dossier?.reference ?? 'Détail du dossier'}</h1>
            <p className={styles.pageSubtitle}>Informations transmises lors de la soumission.</p>
          </div>
          {dossier && (
            <div className={styles.detailBadges}>
              <span className={styles.typeBadge}>{fieldLabel(dossier.type)}</span>
              <span className={styles.statusBadge}>{formattedDate}</span>
            </div>
          )}
        </header>

        {error && <p role="alert" className={styles.alert}>{error}</p>}
        {isLoading ? (
          <div className={`${styles.panel} ${styles.loadingState}`} role="status">
            <span className={styles.spinner} aria-hidden="true" />
            Chargement du dossier…
          </div>
        ) : dossier ? (
          <section className={`${styles.panel} ${styles.detailPanel}`} aria-label="Informations du dossier">
            {dossier.type === 'application' && (
              <div className={styles.attachmentSection}>
                <h2 className={styles.detailSectionTitle}>Statut de la candidature</h2>
                {profile.can_update_submission_status && (
                  <div className={styles.formField}>
                    <label className={styles.inputLabel} htmlFor="application-status">Nouveau statut</label>
                    <select
                      id="application-status"
                      className={styles.select}
                      value={selectedStatus}
                      onChange={(event) => {
                        if (isApplicationStatus(event.target.value)) {
                          setSelectedStatus(event.target.value);
                        }
                      }}
                      disabled={isUpdatingStatus}
                    >
                      {Object.entries(STATUS_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                    <label className={styles.inputLabel} htmlFor="application-status-note">Note facultative</label>
                    <textarea
                      id="application-status-note"
                      className={styles.input}
                      rows={3}
                      value={statusNote}
                      onChange={(event) => setStatusNote(event.target.value)}
                      disabled={isUpdatingStatus}
                    />
                    <button
                      type="button"
                      className={styles.loginButton}
                      ref={statusTriggerRef}
                      onClick={() => {
                        setError('');
                        setIsStatusConfirmationOpen(true);
                      }}
                      disabled={isUpdatingStatus}
                    >
                      Enregistrer le statut
                    </button>
                  </div>
                )}
                <div className={styles.field}>
                  <p className={styles.fieldLabel}>Statut actuel</p>
                  <p className={styles.fieldValue}>
                    {dossier.status ? STATUS_LABELS[dossier.status] : '—'}
                  </p>
                </div>
                <h3 className={styles.inputLabel}>Historique</h3>
                {dossier.statusHistory?.length ? (
                  <div className={styles.attachmentList}>
                    {dossier.statusHistory.map((entry: ApplicationStatusHistoryEntry, index) => (
                      <article key={`${entry.createdAt}-${index}`} className={styles.attachment}>
                        <div className={styles.attachmentInfo}>
                          <div>
                            <p className={styles.fieldValue}>
                              {entry.fromStatus ? STATUS_LABELS[entry.fromStatus] : 'Création'}
                              {' → '}
                              {STATUS_LABELS[entry.toStatus]}
                            </p>
                            <p className={styles.fileMeta}>{formatStatusDate(entry.createdAt)}</p>
                            {entry.note && <p className={styles.fieldValue}>{entry.note}</p>}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className={styles.fieldValue}>Aucun changement enregistré.</p>
                )}
              </div>
            )}
            {fields.length > 0 ? (
              <dl className={styles.fieldGrid}>
                {fields.map(([field, value]) => (
                  <div key={field} className={styles.field}>
                    <dt className={styles.fieldLabel}>{fieldLabel(field)}</dt>
                    <dd className={styles.fieldValue}>{displayValue(value)}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className={styles.emptyState}>
                <p className={styles.emptyTitle}>Aucune information complémentaire</p>
              </div>
            )}

            {dossier.files && dossier.files.length > 0 && (
              <section className={styles.attachmentSection} aria-labelledby="attachments-heading">
                <h2 id="attachments-heading" className={styles.detailSectionTitle}>Pièces jointes</h2>
                <div className={styles.attachmentList}>
                  {dossier.files.map((file) => (
                    <article key={file.id} className={styles.attachment}>
                      <div className={styles.attachmentInfo}>
                        <span className={styles.fileIcon} aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M13.5 3H6.75A1.75 1.75 0 0 0 5 4.75v14.5A1.75 1.75 0 0 0 6.75 21h10.5A1.75 1.75 0 0 0 19 19.25V8.5Z" />
                            <path d="M13 3v6h6M8 14h8M8 17h6" />
                          </svg>
                        </span>
                        <span style={{ minWidth: 0 }}>
                          <span className={styles.fileName}>{file.originalName}</span>
                          <span className={styles.fileMeta}>
                            {file.mimeType} · {file.size.toLocaleString('fr-FR')} octets
                          </span>
                        </span>
                      </div>
                      {profile.can_download_documents && (
                        <button
                          type="button"
                          onClick={() => void handleDownload(file.id)}
                          disabled={downloadingFileId !== null}
                          className={styles.downloadButton}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
                          </svg>
                          {downloadingFileId === file.id ? 'Téléchargement…' : 'Télécharger'}
                        </button>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}
            {profile.can_delete_submissions && (
              <section className={styles.panel}>
                <h2 className={styles.panelTitle}>Supprimer ce dossier</h2>
                <p className={styles.emptyDescription}>
                  La suppression est définitive : le dossier, ses pièces jointes et leur contenu
                  sont effacés sans possibilité de restauration.
                </p>
                <button
                  type="button"
                  ref={deleteTriggerRef}
                  className={styles.dangerButton}
                  onClick={() => {
                    setDeleteError('');
                    setDeleteConfirmation('');
                    setIsDeleteConfirmationOpen(true);
                  }}
                >
                  Supprimer définitivement
                </button>
              </section>
            )}
          </section>
        ) : error ? null : (
          <div className={`${styles.panel} ${styles.emptyState}`}>
            <p className={styles.emptyTitle}>Dossier introuvable</p>
            <p className={styles.emptyDescription}>Le dossier demandé n’est pas disponible.</p>
          </div>
        )}
      </main>
      {/* Dialogue de confirmation. Les contrôles et gestionnaires ci-dessous pilotent l’action et son annulation. */}
      <dialog
        ref={statusDialogRef}
        className={styles.statusDialog}
        aria-labelledby="status-confirmation-title"
        aria-describedby="status-confirmation-description"
        onCancel={(event) => {
          event.preventDefault();
          if (!isUpdatingStatus) {
            setIsStatusConfirmationOpen(false);
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget && !isUpdatingStatus) {
            setIsStatusConfirmationOpen(false);
          }
        }}
      >
        <div className={styles.statusDialogContent}>
          <span className={styles.statusDialogIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 8v4m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.74 3h14.92a2 2 0 0 0 1.74-3l-7.46-13.1a2 2 0 0 0-3.48 0Z" />
            </svg>
          </span>
          <p className={styles.statusDialogEyebrow}>Confirmation requise</p>
          <h2 id="status-confirmation-title" className={styles.statusDialogTitle}>
            Modifier le statut ?
          </h2>
          <p id="status-confirmation-description" className={styles.statusDialogDescription}>
            Le statut de cette candidature passera à :
          </p>
          <div className={styles.statusDialogValue}>{STATUS_LABELS[selectedStatus]}</div>
          <p className={styles.statusDialogNote}>
            {statusNote.trim()
              ? 'La note saisie sera ajoutée à l’historique du dossier.'
              : 'Cette modification sera ajoutée à l’historique du dossier.'}
          </p>
          {error && <p className={styles.statusDialogError} role="alert">{error}</p>}
          <div className={styles.statusDialogActions}>
            <button
              ref={statusCancelButtonRef}
              type="button"
              className={styles.statusDialogCancel}
              onClick={() => setIsStatusConfirmationOpen(false)}
              disabled={isUpdatingStatus}
            >
              Annuler
            </button>
            <button
              type="button"
              className={styles.statusDialogConfirm}
              onClick={() => void handleStatusUpdate()}
              disabled={isUpdatingStatus}
            >
              {isUpdatingStatus ? (
                <>
                  <span className={styles.statusDialogSpinner} aria-hidden="true" />
                  Enregistrement…
                </>
              ) : 'Confirmer le changement'}
            </button>
          </div>
        </div>
      </dialog>
      {/* Dialogue de confirmation. Les contrôles et gestionnaires ci-dessous pilotent l’action et son annulation. */}
      <dialog
        ref={deleteDialogRef}
        className={styles.statusDialog}
        aria-labelledby="delete-confirmation-title"
        aria-describedby="delete-confirmation-description"
        onCancel={(event) => {
          event.preventDefault();
          if (!isDeleting) {
            setIsDeleteConfirmationOpen(false);
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget && !isDeleting) {
            setIsDeleteConfirmationOpen(false);
          }
        }}
      >
        <div className={styles.statusDialogContent}>
          <span className={`${styles.statusDialogIcon} ${styles.statusDialogIconDanger}`} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 7h16M9 7V4h6v3m-7 0 1 13h6l1-13" />
            </svg>
          </span>
          <p className={styles.statusDialogEyebrow}>Action irréversible</p>
          <h2 id="delete-confirmation-title" className={styles.statusDialogTitle}>
            Supprimer ce dossier ?
          </h2>
          <p id="delete-confirmation-description" className={styles.statusDialogDescription}>
            Pour confirmer, saisissez la référence du dossier :
          </p>
          <div className={styles.statusDialogValue}>{dossier?.reference}</div>
          <input
            className={styles.input}
            value={deleteConfirmation}
            onChange={(event) => setDeleteConfirmation(event.target.value)}
            disabled={isDeleting}
            aria-label="Référence du dossier à supprimer"
            autoComplete="off"
          />
          <p className={styles.statusDialogNote}>
            Le dossier, ses pièces jointes et leur contenu seront effacés définitivement.
            L’opération est enregistrée dans le journal d’audit.
          </p>
          {deleteError && <p className={styles.statusDialogError} role="alert">{deleteError}</p>}
          <div className={styles.statusDialogActions}>
            <button
              ref={deleteCancelButtonRef}
              type="button"
              className={styles.statusDialogCancel}
              onClick={() => setIsDeleteConfirmationOpen(false)}
              disabled={isDeleting}
            >
              Annuler
            </button>
            <button
              type="button"
              className={styles.statusDialogDanger}
              onClick={() => void handleDelete()}
              disabled={isDeleting || deleteConfirmation.trim() !== dossier?.reference}
            >
              {isDeleting ? (
                <>
                  <span className={styles.statusDialogSpinner} aria-hidden="true" />
                  Suppression…
                </>
              ) : 'Supprimer définitivement'}
            </button>
          </div>
        </div>
      </dialog>
    </AdminWorkspace>
  );
}
