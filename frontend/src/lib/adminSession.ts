// Cycle de vie du jeton côté navigateur. Centralise la lecture, l’écriture et l’effacement en sessionStorage ainsi que le nettoyage de l’ancienne clé persistante.

const SESSION_KEY = 'taysir_session';

let legacyTokenMigrationAttempted = false;

// Retire l’ancienne copie persistante avant de recourir à la session de l’onglet.
function removeLegacyToken(): void {
  if (legacyTokenMigrationAttempted || typeof window === 'undefined') {
    return;
  }

  legacyTokenMigrationAttempted = true;

  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Browser storage can be unavailable in private or restricted contexts.
  }
}

// Lit le jeton courant, en traitant séparément le rendu sans fenêtre et l’indisponibilité du stockage.
export function getAdminToken(): string | null {
  removeLegacyToken();

  if (typeof window === 'undefined') {
    return null;
  }

  try {
    return window.sessionStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

// Indique si le jeton a pu être enregistré pour les prochains appels authentifiés de l’onglet.
export function setAdminToken(token: string): boolean {
  removeLegacyToken();

  if (typeof window === 'undefined') {
    return false;
  }

  try {
    window.sessionStorage.setItem(SESSION_KEY, token);
    return true;
  } catch {
    return false;
  }
}

// Efface les traces locales du jeton. La révocation distante se fait via le point d’entrée de déconnexion.
export function clearAdminSession(): void {
  removeLegacyToken();

  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Best-effort cleanup when browser storage is unavailable.
  }
}
