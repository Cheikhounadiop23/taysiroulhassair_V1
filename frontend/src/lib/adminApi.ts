// Client HTTP partagé de l’espace admin. Définit les contrats TypeScript, transmet le jeton et convertit les réponses et erreurs de Laravel en valeurs utilisables par les écrans.

import { clearAdminSession, getAdminToken } from '@/lib/adminSession';

// Adresse d’API fournie au build. Cette valeur publique est visible dans le client.
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');

export type DossierType = 'application' | 'contact' | 'pre_registration' | 'club_join';
export type ApplicationStatus = 'new' | 'reviewing' | 'pending_documents' | 'accepted' | 'rejected';

export interface ApplicationStatusHistoryEntry {
  fromStatus: ApplicationStatus | null;
  toStatus: ApplicationStatus;
  note: string | null;
  createdAt: string;
}

export interface AdminProfile {
  id: number;
  nom: string;
  username: string;
  email: string;
  is_admin: boolean;
  can_download_documents: boolean;
  can_update_submission_status: boolean;
  can_delete_submissions: boolean;
}

export interface DossierSummary {
  reference: string;
  type: DossierType;
  createdAt: string;
  status: string | null;
  title: string;
}

export interface DossierFile {
  id: number;
  docKey: string;
  originalName: string;
  mimeType: string;
  size: number;
}

export interface DossierDetail extends Record<string, unknown> {
  reference: string;
  type: DossierType;
  createdAt: string;
  status?: ApplicationStatus | null;
  statusHistory?: ApplicationStatusHistoryEntry[];
  files?: DossierFile[];
}

export interface DossierPage {
  ok: true;
  /** Items on this page. */
  count: number;
  /** Every dossier matching the filter, across all pages. */
  total: number;
  limit: number;
  offset: number;
  items: DossierSummary[];
}

export class AdminApiError extends Error {
  constructor(
    message: string,
    public readonly status: number | null,
  ) {
    super(message);
    this.name = 'AdminApiError';
  }
}

// Traduit le statut HTTP selon le contexte de la requête, notamment le cas particulier des identifiants de connexion.
function errorMessage(response: Response, loginRequest = false): string {
  if (response.status === 401) {
    return loginRequest ? 'Identifiant ou mot de passe incorrect.' : 'Session expirée. Veuillez vous reconnecter.';
  }

  if (response.status === 403) {
    return 'Accès refusé.';
  }

  if (response.status === 429) {
    const retryAfter = response.headers.get('Retry-After');
    const retrySeconds = retryAfter && /^\d+$/.test(retryAfter)
      ? Math.max(1, Number(retryAfter))
      : retryAfter
        ? Math.max(1, Math.ceil((Date.parse(retryAfter) - Date.now()) / 1000))
        : 60;

    return `Trop de tentatives. Réessayez dans ${retrySeconds} seconde${retrySeconds === 1 ? '' : 's'}.`;
  }

  if (response.status >= 500) {
    return 'Le service est temporairement indisponible.';
  }

  return 'Une erreur est survenue. Réessayez.';
}

// Pour une session administrative devenue invalide, efface le jeton local et ramène l’utilisateur vers la connexion.
function handleUnauthorized(loginRequest: boolean): void {
  clearAdminSession();

  if (
    !loginRequest
    && typeof window !== 'undefined'
    && window.location.pathname !== '/admin/login'
  ) {
    window.location.replace('/admin/login');
  }
}

// Point de passage des appels admin. Un appel de connexion peut désactiver le jeton,
// tandis que les autres reprennent par défaut la session présente dans le navigateur.
async function request(
  path: string,
  init: RequestInit = {},
  options: { loginRequest?: boolean; authenticated?: boolean } = {},
): Promise<Response> {
  const headers = new Headers(init.headers);
  const token = options.authenticated === false ? null : getAdminToken();

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  try {
    if (!API_BASE_URL) {
      throw new AdminApiError('Le service est temporairement indisponible.', null);
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers,
    });

    // Le serveur décide de la validité de la session. Après un refus 401, l’écran
    // doit abandonner le jeton avant de proposer une nouvelle authentification.
    if (response.status === 401) {
      handleUnauthorized(options.loginRequest === true);
    }

    if (!response.ok) {
      throw new AdminApiError(errorMessage(response, options.loginRequest), response.status);
    }

    return response;
  } catch (error) {
    if (error instanceof AdminApiError) {
      throw error;
    }

    throw new AdminApiError('Impossible de joindre le service. Réessayez plus tard.', null);
  }
}

// Envoie les identifiants dans le format du point d’entrée Laravel et retourne la réponse contenant le jeton.
export async function login(username: string, password: string): Promise<{ access_token: string; token_type: string }> {
  const body = new URLSearchParams({ username, password });
  const response = await request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  }, { authenticated: false, loginRequest: true });

  return response.json() as Promise<{ access_token: string; token_type: string }>;
}

// Récupère l’identité et les permissions courantes associées au jeton.
export async function me(): Promise<AdminProfile> {
  const response = await request('/auth/me');
  return response.json() as Promise<AdminProfile>;
}

// Demande au serveur de révoquer le jeton présenté par le client.
export async function logout(): Promise<void> {
  await request('/auth/logout', { method: 'POST' });
}

// Encode filtre, limite et décalage dans la requête de liste pour recevoir les éléments et le total.
export async function listDossiers(
  limit: number,
  offset: number,
  type?: DossierType,
): Promise<DossierPage> {
  const query = new URLSearchParams({ limit: String(limit), offset: String(offset) });
  if (type) {
    query.set('type', type);
  }

  const response = await request(`/admin/dossiers?${query.toString()}`);
  return response.json() as Promise<DossierPage>;
}

// Encode la référence dans le chemin et récupère la projection détaillée du dossier.
export async function getDossier(reference: string): Promise<{ ok: true; item: DossierDetail }> {
  const response = await request(`/admin/dossiers/${encodeURIComponent(reference)}`);
  return response.json() as Promise<{ ok: true; item: DossierDetail }>;
}

// Demande la transition côté API avec la note éventuelle. Le succès fournit l’état et l’historique retenus par le serveur.
export async function updateStatus(
  reference: string,
  status: ApplicationStatus,
  note: string,
): Promise<{ ok: true; item: { reference: string; status: ApplicationStatus; statusHistory: ApplicationStatusHistoryEntry[] } }> {
  const response = await request(`/admin/dossiers/${encodeURIComponent(reference)}/status`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note ? { status, note } : { status }),
  });

  return response.json();
}

// Déclenche l’effacement sur la route canonique et retourne le résultat de l’opération.
export async function deleteDossier(
  reference: string,
): Promise<{ ok: true; reference: string; type: DossierType }> {
  const response = await request(`/admin/dossiers/${encodeURIComponent(reference)}`, {
    method: 'DELETE',
  });

  return response.json();
}

// Enlève les caractères indésirables du nom proposé au navigateur avant de déclencher le téléchargement.
function sanitizeFilename(filename: string): string {
  const sanitized = filename
    .split(/[\\/]/).pop()
    ?.replace(/[\u0000-\u001f\u007f<>:"|?*]/g, '')
    .trim()
    .replace(/[. ]+$/, '');

  return sanitized && sanitized !== '.' && sanitized !== '..' ? sanitized : 'document';
}

// Détermine un nom utilisable depuis Content-Disposition et recourt au nom de secours si nécessaire.
function safeFilename(contentDisposition: string | null, fallbackFilename: string): string {
  const fallback = sanitizeFilename(fallbackFilename);
  if (!contentDisposition) {
    return fallback;
  }

  const extended = contentDisposition.match(/filename\*\s*=\s*UTF-8''([^;]+)/i)?.[1];
  const ordinary = contentDisposition.match(/filename\s*=\s*"?([^";]+)"?/i)?.[1];
  let filename = extended ?? ordinary;
  if (extended) {
    try {
      filename = decodeURIComponent(extended);
    } catch {
      return fallback;
    }
  }

  return filename ? sanitizeFilename(filename) : fallback;
}

// Récupère le fichier avec le jeton et fournit au navigateur une URL objet temporaire nettoyée après usage.
export async function downloadDocument(reference: string, fileId: number): Promise<void> {
  const response = await request(
    `/admin/dossiers/${encodeURIComponent(reference)}/files/${fileId}`,
  );
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');

  try {
    link.href = objectUrl;
    link.download = safeFilename(response.headers.get('Content-Disposition'), `document-${fileId}`);
    link.hidden = true;
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }
}

export function getAdminApiErrorMessage(error: unknown): string {
  return error instanceof AdminApiError
    ? error.message
    : 'Une erreur est survenue. Réessayez.';
}

export function hasAdminSession(): boolean {
  return Boolean(getAdminToken());
}
