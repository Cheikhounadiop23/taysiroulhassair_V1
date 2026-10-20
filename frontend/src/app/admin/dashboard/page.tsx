'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
  const router = useRouter();
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [items, setItems] = useState<DossierSummary[]>([]);
  const [selectedType, setSelectedType] = useState<DossierType | ''>('');
  const [offset, setOffset] = useState(0);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState('');
  const [listError, setListError] = useState('');

  useEffect(() => {
    let isCurrent = true;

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

  useEffect(() => {
    if (!profile) {
      return;
    }

    let isCurrent = true;

    void listDossiers(PAGE_SIZE, offset, selectedType || undefined)
      .then((page) => {
        if (isCurrent) {
          setItems(page.items);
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
      <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--bg)', color: 'var(--fg)' }}>
        <p role="alert">{error}</p>
      </main>
    ) : null;
  }

  const hasNextPage = items.length === PAGE_SIZE;
  const initials = profile.nom.trim().charAt(0).toLocaleUpperCase('fr-FR') || 'A';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--fg)', display: 'flex', fontFamily: 'var(--font-jost)' }}>
      <aside style={{
        width: '280px',
        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
        background: 'rgba(0, 0, 0, 0.5)',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
      }} className="hidden md:flex">
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold)' }}>
            Daara Admin
          </h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <Link href="/admin/dashboard" aria-current="page" style={{
            padding: '1rem 1.25rem',
            background: 'rgba(201, 168, 76, 0.1)',
            border: '1px solid rgba(201, 168, 76, 0.2)',
            color: 'var(--gold)',
            borderRadius: '1rem',
            fontWeight: 600,
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}>
            <span aria-hidden="true" style={{ fontSize: '1.2rem' }}>📊</span> Dossiers
          </Link>
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          style={{
            padding: '1rem',
            color: '#ef4444',
            background: 'transparent',
            border: 'none',
            borderRadius: '1rem',
            textAlign: 'left',
            cursor: isLoggingOut ? 'wait' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            fontWeight: 600,
          }}
          className="hover:bg-red-500/10 transition-colors"
        >
          <span aria-hidden="true" style={{ fontSize: '1.2rem' }}>🚪</span>
          {isLoggingOut ? 'Déconnexion…' : 'Déconnexion'}
        </button>
      </aside>

      <main style={{ flex: 1, padding: 'clamp(1.25rem, 4vw, 3rem)', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.5rem', fontWeight: 700 }}>Dossiers</h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.5)' }}>Consultation des soumissions reçues</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: 0 }}>
            <span style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.65)', overflowWrap: 'anywhere' }}>{profile.nom}</span>
            <div aria-hidden="true" style={{
              flex: '0 0 40px',
              width: '40px',
              height: '40px',
              background: 'var(--gold)',
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              color: 'black',
              fontWeight: 'bold',
            }}>{initials}</div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="md:hidden"
            style={{ padding: '0.7rem', color: '#ef4444', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '0.75rem' }}
          >
            {isLoggingOut ? 'Déconnexion…' : 'Déconnexion'}
          </button>
        </header>

        {error && <p role="alert" style={{ color: '#f87171', marginBottom: '1rem' }}>{error}</p>}

        <section aria-labelledby="dossier-list-heading" style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '2.5rem',
          padding: 'clamp(1.25rem, 3vw, 2.5rem)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <h2 id="dossier-list-heading" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-cormorant)', fontWeight: 700 }}>
              Soumissions
            </h2>
            <label style={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              Type
              <select
                value={selectedType}
                onChange={(event) => {
                  setSelectedType(event.target.value as DossierType | '');
                  setOffset(0);
                  setIsLoading(true);
                  setListError('');
                }}
                style={{
                  color: 'var(--fg)',
                  background: '#171717',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '0.75rem',
                  padding: '0.7rem 0.9rem',
                }}
              >
                {DOSSIER_TYPES.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
          </div>

          {listError && <p role="alert" style={{ color: '#f87171', marginBottom: '1rem' }}>{listError}</p>}
          {isLoading ? (
            <p role="status" style={{ color: 'rgba(255,255,255,0.6)' }}>Chargement des dossiers…</p>
          ) : listError ? null : items.length === 0 ? (
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>Aucun dossier à afficher.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {items.map((item) => (
                <article key={`${item.type}:${item.reference}`} style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1fr) auto',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '1.25rem',
                  background: 'rgba(0,0,0,0.3)',
                }}>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontWeight: 600, fontSize: '1.05rem', overflowWrap: 'anywhere' }}>{item.title || item.reference}</p>
                    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                      {typeLabel(item.type)} · {item.reference} · {formatDate(item.createdAt)}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                      Statut : {item.status || '—'}
                    </p>
                  </div>
                  <Link
                    href={`/admin/dashboard/dossiers/${encodeURIComponent(item.reference)}`}
                    style={{
                      padding: '0.75rem 1.1rem',
                      background: 'var(--gold)',
                      color: 'black',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      borderRadius: '1rem',
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Consulter
                  </Link>
                </article>
              ))}
            </div>
          )}

          <nav aria-label="Pagination des dossiers" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' }}>
            <button
              type="button"
              disabled={offset === 0 || isLoading}
              onClick={() => {
                setIsLoading(true);
                setListError('');
                setOffset((current) => Math.max(0, current - PAGE_SIZE));
              }}
              style={{ padding: '0.7rem 1rem', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: 'var(--fg)', opacity: offset === 0 ? 0.45 : 1 }}
            >
              Précédent
            </button>
            <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem' }}>Page {Math.floor(offset / PAGE_SIZE) + 1}</span>
            <button
              type="button"
              disabled={!hasNextPage || isLoading}
              onClick={() => {
                setIsLoading(true);
                setListError('');
                setOffset((current) => current + PAGE_SIZE);
              }}
              style={{ padding: '0.7rem 1rem', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: 'var(--fg)', opacity: !hasNextPage ? 0.45 : 1 }}
            >
              Suivant
            </button>
          </nav>
        </section>
      </main>
    </div>
  );
}
