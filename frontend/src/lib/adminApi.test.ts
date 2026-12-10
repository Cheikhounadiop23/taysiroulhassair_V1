// Teste les réactions du client administratif aux réponses simulées. Le stockage de session et le transport remplacé permettent de vérifier les effets dans le navigateur.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  AdminApiError,
  deleteDossier,
  getAdminApiErrorMessage,
  listDossiers,
  login,
  me,
} from './adminApi';
import { setAdminToken } from './adminSession';

const SESSION_KEY = 'taysir_session';

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
  window.sessionStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('login', () => {
  it('posts form-encoded credentials without an authorization header', async () => {
    setAdminToken('must-not-be-sent');
    fetchMock.mockResolvedValue(json({ access_token: 'tok', token_type: 'bearer' }));

    await login('admin', 'secret');

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://api.test/api/v1/auth/login');
    expect(init.method).toBe('POST');
    expect(new Headers(init.headers).get('Authorization')).toBeNull();
    expect(String(init.body)).toBe('username=admin&password=secret');
  });

  it('reports a rejected password differently from an expired session', async () => {
    fetchMock.mockResolvedValue(json({}, 401));

    await expect(login('admin', 'wrong')).rejects.toThrow('Identifiant ou mot de passe incorrect.');
  });
});

describe('authenticated requests', () => {
  it('attaches the stored token as a bearer', async () => {
    setAdminToken('stored-token');
    fetchMock.mockResolvedValue(json({ id: 1 }));

    await me();

    const [, init] = fetchMock.mock.calls[0];
    expect(new Headers(init.headers).get('Authorization')).toBe('Bearer stored-token');
  });

  it('clears the session when the API answers 401', async () => {
    setAdminToken('stale-token');
    fetchMock.mockResolvedValue(json({}, 401));

    await expect(me()).rejects.toThrow('Session expirée. Veuillez vous reconnecter.');
    expect(window.sessionStorage.getItem(SESSION_KEY)).toBeNull();
  });

  it('keeps 403 distinct, because the session is valid and the permission is not', async () => {
    setAdminToken('tok');
    fetchMock.mockResolvedValue(json({}, 403));

    await expect(me()).rejects.toThrow('Accès refusé.');
    expect(window.sessionStorage.getItem(SESSION_KEY)).toBe('tok');
  });

  it('turns Retry-After into a delay the reader can act on', async () => {
    setAdminToken('tok');
    fetchMock.mockResolvedValue(json({}, 429, { 'Retry-After': '1' }));

    await expect(me()).rejects.toThrow('Trop de tentatives. Réessayez dans 1 seconde.');
  });

  it('does not blame the user for a server fault', async () => {
    setAdminToken('tok');
    fetchMock.mockResolvedValue(json({}, 503));

    await expect(me()).rejects.toThrow('Le service est temporairement indisponible.');
  });

  it('distinguishes an unreachable service from a rejected request', async () => {
    setAdminToken('tok');
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(me()).rejects.toThrow('Impossible de joindre le service. Réessayez plus tard.');
  });
});

describe('dossier endpoints', () => {
  it('passes paging and the type filter in the query string', async () => {
    setAdminToken('tok');
    fetchMock.mockResolvedValue(json({ ok: true, count: 0, total: 0, limit: 20, offset: 40, items: [] }));

    await listDossiers(20, 40, 'application');

    expect(fetchMock.mock.calls[0][0]).toBe(
      'http://api.test/api/v1/admin/dossiers?limit=20&offset=40&type=application',
    );
  });

  it('omits the filter when no type is asked for', async () => {
    setAdminToken('tok');
    fetchMock.mockResolvedValue(json({ ok: true, count: 0, total: 0, limit: 20, offset: 0, items: [] }));

    await listDossiers(20, 0);

    expect(fetchMock.mock.calls[0][0]).not.toContain('type=');
  });

  it('deletes by reference with the DELETE method and escapes the reference', async () => {
    setAdminToken('tok');
    fetchMock.mockResolvedValue(json({ ok: true, reference: 'APP 1', type: 'application' }));

    await deleteDossier('APP 1');

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://api.test/api/v1/admin/dossiers/APP%201');
    expect(init.method).toBe('DELETE');
  });
});

describe('getAdminApiErrorMessage', () => {
  it('passes through a known API error', () => {
    expect(getAdminApiErrorMessage(new AdminApiError('Accès refusé.', 403))).toBe('Accès refusé.');
  });

  it('never leaks an unexpected error to the interface', () => {
    expect(getAdminApiErrorMessage(new Error('ECONNRESET at line 42'))).toBe(
      'Une erreur est survenue. Réessayez.',
    );
  });
});
