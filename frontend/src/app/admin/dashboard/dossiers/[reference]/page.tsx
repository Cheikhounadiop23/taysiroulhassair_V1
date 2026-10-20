'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  AdminApiError,
  AdminProfile,
  DossierDetail,
  getAdminApiErrorMessage,
  getDossier,
  hasAdminSession,
  me,
  downloadDocument,
  logout,
} from '@/lib/adminApi';
import { clearAdminSession } from '@/lib/adminSession';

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
  const [error, setError] = useState('');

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

    void getDossier(reference)
      .then((response) => {
        if (isCurrent) {
          setDossier(response.item);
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

  if (isCheckingSession || !profile) {
    return error ? (
      <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--bg)', color: 'var(--fg)' }}>
        <p role="alert">{error}</p>
      </main>
    ) : null;
  }

  const fields = dossier
    ? Object.entries(dossier).filter(([key]) => !['reference', 'type', 'createdAt', 'files'].includes(key))
    : [];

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
        <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold)', marginBottom: '3rem' }}>
          Daara Admin
        </h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <Link href="/admin/dashboard" style={{
            padding: '1rem 1.25rem',
            color: 'var(--gold)',
            borderRadius: '1rem',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}>
            ← Tous les dossiers
          </Link>
        </nav>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          style={{ padding: '1rem', color: '#ef4444', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', fontWeight: 600 }}
        >
          {isLoggingOut ? 'Déconnexion…' : 'Déconnexion'}
        </button>
      </aside>

      <main style={{ flex: 1, padding: 'clamp(1.25rem, 4vw, 3rem)', minWidth: 0 }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <Link href="/admin/dashboard" style={{ color: 'var(--gold)', textDecoration: 'none' }}>← Tous les dossiers</Link>
            <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.5rem', fontWeight: 700, marginTop: '0.75rem', overflowWrap: 'anywhere' }}>
              {dossier?.reference ?? 'Détail du dossier'}
            </h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="md:hidden"
            style={{ padding: '0.75rem', color: '#ef4444', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '0.75rem' }}
          >
            {isLoggingOut ? 'Déconnexion…' : 'Déconnexion'}
          </button>
        </header>

        {error && <p role="alert" style={{ color: '#f87171', marginBottom: '1rem' }}>{error}</p>}
        {isLoading ? (
          <p role="status" style={{ color: 'rgba(255,255,255,0.6)' }}>Chargement du dossier…</p>
        ) : dossier ? (
          <section style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '2.5rem',
            padding: 'clamp(1.25rem, 3vw, 2.5rem)',
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ color: 'rgba(255,255,255,0.55)' }}>Type : {dossier.type}</p>
              <p style={{ color: 'rgba(255,255,255,0.55)', marginTop: '0.35rem' }}>Date : {displayValue(dossier.createdAt)}</p>
            </div>

            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1rem 2rem' }}>
              {fields.map(([field, value]) => (
                <div key={field} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '0.75rem 0' }}>
                  <dt style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: '0.35rem' }}>{fieldLabel(field)}</dt>
                  <dd style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{displayValue(value)}</dd>
                </div>
              ))}
            </dl>

            {dossier.files && dossier.files.length > 0 && (
              <section aria-labelledby="attachments-heading" style={{ marginTop: '2.5rem' }}>
                <h2 id="attachments-heading" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.6rem', fontWeight: 700, marginBottom: '1rem' }}>
                  Pièces jointes
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {dossier.files.map((file) => (
                    <article key={file.id} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      flexWrap: 'wrap',
                      padding: '1rem',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '1rem',
                    }}>
                      <div style={{ minWidth: 0 }}>
                        <p style={{ overflowWrap: 'anywhere' }}>{file.originalName}</p>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                          {file.mimeType} · {file.size.toLocaleString('fr-FR')} octets
                        </p>
                      </div>
                      {profile.can_download_documents && (
                        <button
                          type="button"
                          onClick={() => void handleDownload(file.id)}
                          disabled={downloadingFileId !== null}
                          style={{
                            padding: '0.7rem 1rem',
                            border: 'none',
                            borderRadius: '0.8rem',
                            background: 'var(--gold)',
                            color: 'black',
                            fontWeight: 700,
                            cursor: downloadingFileId !== null ? 'wait' : 'pointer',
                          }}
                        >
                          {downloadingFileId === file.id ? 'Téléchargement…' : 'Télécharger'}
                        </button>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}
          </section>
        ) : error ? null : (
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>Dossier introuvable.</p>
        )}
      </main>
    </div>
  );
}
