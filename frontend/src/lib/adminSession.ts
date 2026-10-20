const SESSION_KEY = 'taysir_session';

let legacyTokenMigrationAttempted = false;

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
