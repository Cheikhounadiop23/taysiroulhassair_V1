// Liste administrative des dossiers. Vérifie le profil avant de charger les résultats, puis synchronise le filtre et le décalage avec la pagination API.

'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import DossierDetail from './dossiers/DossierDetail';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  AdminApiError,
  AdminProfile,
  DossierSummary,
  DossierType,
  getAdminApiErrorMessage,
  hasAdminSession,
  listDossiers,
  logout,
  me,
} from '@/lib/adminApi';
import { clearAdminSession } from '@/lib/adminSession';
import AdminWorkspace from '../AdminWorkspace';
import styles from '../admin.module.css';

const PAGE_SIZE = 20;
const DOSSIER_TYPES: { value: DossierType | ''; label: string }[] = [
  { value: '', label: 'Tous les dossiers' },
  { value: 'application', label: 'Candidatures' },
  { value: 'contact', label: 'Contacts' },
  { value: 'pre_registration', label: 'Préinscriptions' },
  { value: 'club_join', label: 'Adhésions au club' },
];

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString('fr-FR');
}

function typeLabel(type: DossierType): string {
  return DOSSIER_TYPES.find((option) => option.value === type)?.label ?? 'Dossier';
}

export default function AdminDashboard() {
  return (
    <Suspense fallback={<p>Chargement…</p>}>
      <DashboardContent />
    </Suspense>
  );
}

function DashboardContent() {
  const reference = useSearchParams().get('dossier');
  return reference
    ? <DossierDetail key={reference} reference={reference} />
    : <DossierList />;
}

function DossierList() {
  const router = useRouter();
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [items, setItems] = useState<DossierSummary[]>([]);
  const [selectedType, setSelectedType] = useState<DossierType | ''>('');
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState('');
  const [listError, setListError] = useState('');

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

  // Recharge la page de résultats lorsque le contexte de consultation ou les paramètres de filtrage changent.
  useEffect(() => {
    if (!profile) {
      return;
    }

    let isCurrent = true;

    void listDossiers(PAGE_SIZE, offset, selectedType || undefined)
      .then((page) => {
        if (isCurrent) {
          setItems(page.items);
          setTotal(page.total);
        }
      })
      .catch((requestError: unknown) => {
        if (isCurrent && !(requestError instanceof AdminApiError && requestError.status === 401)) {
          setListError(getAdminApiErrorMessage(requestError));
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
  }, [profile, offset, selectedType]);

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

  if (isCheckingSession || !profile) {
    return error ? (
      <main className={styles.loginPage}>
        <p className={styles.loginError} role="alert">{error}</p>
      </main>
    ) : null;
  }

  // Counting the page's own length cannot tell a full last page from a full
  // middle one, and offered a next page that was empty.
  const hasNextPage = offset + items.length < total;
  const pageNumber = Math.floor(offset / PAGE_SIZE) + 1;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <AdminWorkspace profile={profile} isLoggingOut={isLoggingOut} onLogout={handleLogout}>
      <main className={styles.pageMain}>
        <header className={styles.pageHeader}>
          <div>
            <p className={styles.eyebrow}>Espace de gestion</p>
            <h1 className={styles.pageTitle}>Dossiers</h1>
            <p className={styles.pageSubtitle}>Consultez les soumissions reçues par l’établissement.</p>
          </div>
        </header>

        {error && <p role="alert" className={styles.alert}>{error}</p>}

        {/* Présente la liste des soumissions, son filtre et ses commandes de pagination après validation du profil. */}
        <section className={styles.panel} aria-labelledby="dossier-list-heading">
          <div className={styles.panelHeader}>
            <div>
              <h2 id="dossier-list-heading" className={styles.panelTitle}>Soumissions</h2>
              <p className={styles.pageSubtitle}>Parcourez les dossiers et ouvrez leur détail.</p>
            </div>
            <label className={styles.filterLabel} htmlFor="dossier-type">
              Type de dossier
              <select
                id="dossier-type"
                className={styles.select}
                value={selectedType}
                onChange={(event) => {
                  setSelectedType(event.target.value as DossierType | '');
                  setOffset(0);
                  setIsLoading(true);
                  setListError('');
                }}
              >
                {DOSSIER_TYPES.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
          </div>

          {listError && <p role="alert" className={styles.alert}>{listError}</p>}
          {isLoading ? (
            <div className={styles.loadingState} role="status">
              <span className={styles.spinner} aria-hidden="true" />
              Chargement des dossiers…
            </div>
          ) : listError ? null : items.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={styles.emptyIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6 3.75h8l4 4v12.5H6a2 2 0 0 1-2-2v-13a1.5 1.5 0 0 1 2-1.5Z" />
                  <path d="M14 4v4h4M8 13h8M8 16.5h5" />
                </svg>
              </span>
              <p className={styles.emptyTitle}>Aucun dossier à afficher</p>
              <p className={styles.emptyDescription}>
                Les nouvelles soumissions apparaîtront ici dès leur réception.
              </p>
            </div>
          ) : (
            <div className={styles.listContent}>
              {items.map((item) => (
                <article key={`${item.type}:${item.reference}`} className={styles.dossierCard}>
                  <div className={styles.dossierInfo}>
                    <p className={styles.dossierTitle}>{item.title || item.reference}</p>
                    <div className={styles.dossierMeta}>
                      <span className={styles.typeBadge}>{typeLabel(item.type)}</span>
                      <span className={styles.metaReference}>{item.reference}</span>
                      <time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time>
                      {item.status && <span className={styles.statusBadge}>{item.status}</span>}
                    </div>
                  </div>
                  <Link
                    href={`/admin/dashboard?dossier=${encodeURIComponent(item.reference)}`}
                    className={styles.viewLink}
                    aria-label={`Consulter le dossier ${item.reference}`}
                  >
                    Consulter
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </article>
              ))}
            </div>
          )}

          <nav className={styles.pagination} aria-label="Pagination des dossiers">
            <button
              type="button"
              className={styles.paginationButton}
              disabled={offset === 0 || isLoading}
              onClick={() => {
                setIsLoading(true);
                setListError('');
                setOffset((current) => Math.max(0, current - PAGE_SIZE));
              }}
            >
              ← Précédent
            </button>
            <span className={styles.paginationLabel}>
              Page {pageNumber} sur {pageCount}
              {total > 0 && ` · ${total} dossier${total > 1 ? 's' : ''}`}
            </span>
            <button
              type="button"
              className={styles.paginationButton}
              disabled={!hasNextPage || isLoading}
              onClick={() => {
                setIsLoading(true);
                setListError('');
                setOffset((current) => current + PAGE_SIZE);
              }}
            >
              Suivant →
            </button>
          </nav>
        </section>
      </main>
    </AdminWorkspace>
  );
}
