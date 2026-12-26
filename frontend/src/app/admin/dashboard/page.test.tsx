import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AdminDashboard from './page';
import { getDossier, listDossiers } from '@/lib/adminApi';

const router = vi.hoisted(() => ({ replace: vi.fn() }));
vi.mock('next/navigation', () => ({ useRouter: () => router, useSearchParams: () => new URLSearchParams(window.location.search) }));
vi.mock('@/lib/adminApi', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/lib/adminApi')>();
  return {
    ...original,
    hasAdminSession: () => true,
    me: vi.fn().mockResolvedValue({ id: 1, nom: 'Administration test', username: 'test', email: 'test@example.com', is_admin: true }),
    listDossiers: vi.fn(),
    getDossier: vi.fn(),
  };
});

describe('Liste administrative : interactions', () => {
  it('charge la référence demandée depuis le tableau de bord', async () => {
    window.history.replaceState(null, '', '/admin/dashboard?dossier=PRE-2026-8576');
    vi.mocked(getDossier).mockRejectedValueOnce(new Error('indisponible'));
    try {
      render(<AdminDashboard />);
      await waitFor(() => expect(getDossier).toHaveBeenCalledWith('PRE-2026-8576'));
    } finally {
      window.history.replaceState(null, '', '/admin/dashboard');
    }
  });

  it('parcourt les pages, désactive la suite en fin de liste et remet le filtre en première page', async () => {
    vi.mocked(listDossiers).mockImplementation(async (limit, offset, type) => {
      const total = type === 'contact' ? 2 : 21;
      const items = Array.from({ length: Math.min(limit ?? 20, Math.max(0, total - (offset ?? 0))) }, (_, i) => ({
        reference: `TEST-${type || 'all'}-${(offset ?? 0) + i + 1}`,
        type: 'contact' as const, title: `Demande ${(offset ?? 0) + i + 1}`,
        status: null, createdAt: '2026-12-03T10:00:00Z',
      }));
      return { ok: true, count: items.length, total, limit: limit ?? 20, offset: offset ?? 0, items };
    });
    render(<AdminDashboard />);
    expect(await screen.findByRole('link', { name: 'Consulter le dossier TEST-all-1' })).toHaveAttribute('href', '/admin/dashboard?dossier=TEST-all-1');
    expect(screen.getByRole('button', { name: /Précédent/ })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /Suivant/ }));
    expect(await screen.findByRole('link', { name: 'Consulter le dossier TEST-all-21' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Suivant/ })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /Précédent/ }));
    await screen.findByRole('link', { name: 'Consulter le dossier TEST-all-1' });
    fireEvent.click(screen.getByRole('button', { name: /Suivant/ }));
    await screen.findByRole('link', { name: 'Consulter le dossier TEST-all-21' });
    fireEvent.change(screen.getByLabelText('Type de dossier'), { target: { value: 'contact' } });
    expect(await screen.findByRole('link', { name: 'Consulter le dossier TEST-contact-1' })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('Page 1 sur 1 · 2 dossiers')).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /Précédent/ })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Suivant/ })).toBeDisabled();
  });
});
