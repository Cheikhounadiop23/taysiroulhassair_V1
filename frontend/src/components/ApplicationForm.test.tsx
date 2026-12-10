// Scénarios de candidature dans un DOM de test. Les réponses fetch et les fichiers synthétiques permettent de vérifier les plafonds, les erreurs et la réutilisation de clé sans solliciter l’API.

import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ApplicationForm from './ApplicationForm';

const MB = 1024 * 1024;

// A real File with a declared size, so a 20 MB case costs no 20 MB allocation.
function file(name: string, bytes: number, type = 'application/pdf'): File {
  const created = new File(['x'], name, { type });
  Object.defineProperty(created, 'size', { value: bytes });
  return created;
}

function select(files: File[]) {
  // fireEvent rather than userEvent.upload on purpose: upload filters on the
  // accept attribute, which is a hint a visitor can bypass. The validation
  // under test is what has to hold when they do.
  fireEvent.change(screen.getByLabelText('Pièces justificatives'), { target: { files } });
}

function fill() {
  const values: Array<[RegExp, string]> = [
    [/^Prénom/, 'Awa'],
    [/^Nom/, 'Ba'],
    [/^Adresse e-mail/, 'awa@example.test'],
    [/^Téléphone/, '+221700000000'],
    [/^Programme ou parcours/, 'Licence'],
    [/^Motivation/, 'Une motivation suffisamment longue pour passer la limite.'],
  ];
  for (const [label, value] of values) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(screen.getByRole('checkbox'));
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('attachment rules', () => {
  it('accepts a PDF and shows its name and size', () => {
    render(<ApplicationForm />);
    select([file('diplome.pdf', 512 * 1024)]);

    expect(screen.getByText('diplome.pdf')).toBeInTheDocument();
    expect(screen.getByText('512 Ko')).toBeInTheDocument();
  });

  it('refuses a type the server would reject anyway', () => {
    render(<ApplicationForm />);
    select([file('virus.exe', 1024, 'application/octet-stream')]);

    expect(screen.getByText(/seuls les fichiers PDF, JPG et PNG/i)).toBeInTheDocument();
    expect(screen.queryByText('virus.exe')).not.toBeInTheDocument();
  });

  it('refuses a file over five megabytes', () => {
    render(<ApplicationForm />);
    select([file('scan.pdf', 5 * MB + 1)]);

    expect(screen.getByText(/dépasse 5/i)).toBeInTheDocument();
    expect(screen.queryByText('scan.pdf')).not.toBeInTheDocument();
  });

  it('refuses an empty file', () => {
    render(<ApplicationForm />);
    select([file('vide.pdf', 0)]);

    expect(screen.getByText(/est vide/i)).toBeInTheDocument();
  });

  it('stops at five files', () => {
    render(<ApplicationForm />);
    select(Array.from({ length: 6 }, (_, index) => file(`piece-${index}.pdf`, 1024)));

    expect(screen.getByText(/plus de 5 fichiers/i)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /^Retirer/ })).toHaveLength(5);
  });

  it('stops at twenty megabytes in total', () => {
    render(<ApplicationForm />);
    select(Array.from({ length: 5 }, (_, index) => file(`gros-${index}.pdf`, 4.5 * MB)));

    expect(screen.getByText(/taille totale des pièces jointes dépasse 20/i)).toBeInTheDocument();
    // Four fit under the ceiling, the fifth does not.
    expect(screen.getAllByRole('button', { name: /^Retirer/ })).toHaveLength(4);
  });

  it('ignores the same file selected twice', () => {
    render(<ApplicationForm />);
    select([file('diplome.pdf', 2048)]);
    select([file('diplome.pdf', 2048)]);

    expect(screen.getAllByRole('button', { name: /^Retirer/ })).toHaveLength(1);
  });

  it('lets a file be taken back out before sending', () => {
    render(<ApplicationForm />);
    select([file('garder.pdf', 2048), file('retirer.pdf', 2048)]);

    fireEvent.click(screen.getByRole('button', { name: 'Retirer retirer.pdf' }));

    expect(screen.getByText('garder.pdf')).toBeInTheDocument();
    expect(screen.queryByText('retirer.pdf')).not.toBeInTheDocument();
  });
});

describe('submission', () => {
  it('names each attachment files[], which is what makes PHP build an array', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ reference: 'APP-2026-1234', files: [{}, {}] }));
    render(<ApplicationForm />);
    fill();
    select([file('un.pdf', 1024), file('deux.pdf', 1024)]);

    fireEvent.click(screen.getByRole('button', { name: /Envoyer ma candidature/ }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    const body = fetchMock.mock.calls[0][1].body as FormData;

    // Several parts named "files" would collapse to the last one in PHP.
    expect(body.getAll('files[]')).toHaveLength(2);
    expect(body.getAll('files')).toHaveLength(0);
    expect(body.get('rgpdChecked')).toBe('true');
    expect(body.get('prenom')).toBe('Awa');
  });

  it('sets no content type, so the browser can add the multipart boundary', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ reference: 'APP-2026-1234' }));
    render(<ApplicationForm />);
    fill();

    fireEvent.click(screen.getByRole('button', { name: /Envoyer ma candidature/ }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    const headers = new Headers(fetchMock.mock.calls[0][1].headers);
    expect(headers.get('Content-Type')).toBeNull();
    expect(headers.get('Idempotency-Key')).toMatch(/^[0-9a-f-]{36}$/);
  });

  it('confirms how many attachments the server stored', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ reference: 'APP-2026-9999', files: [{}, {}] }));
    render(<ApplicationForm />);
    fill();

    fireEvent.click(screen.getByRole('button', { name: /Envoyer ma candidature/ }));

    const panel = await screen.findByRole('status');
    expect(within(panel).getByText('APP-2026-9999')).toBeInTheDocument();
    expect(within(panel).getByText(/pièces justificatives/)).toBeInTheDocument();
  });

  it('shows the verdict the server itself returned on the attachments', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(
        { details: { errors: { files: ['Les noms avec double extension sont refusés.'] } } },
        422,
      ),
    );
    render(<ApplicationForm />);
    fill();

    fireEvent.click(screen.getByRole('button', { name: /Envoyer ma candidature/ }));

    expect(
      await screen.findByText('Les noms avec double extension sont refusés.'),
    ).toBeInTheDocument();
  });

  it('reports a 413 against the attachments, not as a generic failure', async () => {
    fetchMock.mockResolvedValue(new Response('', { status: 413 }));
    render(<ApplicationForm />);
    fill();

    fireEvent.click(screen.getByRole('button', { name: /Envoyer ma candidature/ }));

    expect(
      await screen.findByText(/pièces jointes dépassent la taille autorisée/i),
    ).toBeInTheDocument();
  });
});
