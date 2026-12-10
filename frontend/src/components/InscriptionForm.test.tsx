import { fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import InscriptionForm from './InscriptionForm';

function next() {
  fireEvent.click(screen.getByRole('button', { name: /ÉTAPE SUIVANTE/ }));
}

describe('Préinscription : corrections de relecture', () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

  it('envoie vers une URL canonique même si la configuration se termine par une barre oblique', async () => {
    vi.stubEnv('NEXT_PUBLIC_API_URL', 'https://api.example.test/api/v1/');
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    render(<InscriptionForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Choisir Primaire normal' }));
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
    next(); next(); next();
    fireEvent.click(screen.getByRole('button', { name: /VÉRIFIER MON DOSSIER/ }));
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /ENVOYER MA PRÉINSCRIPTION/ }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock.mock.calls[0][0]).toBe('https://api.example.test/api/v1/pre-registrations');
    expect(await screen.findByText('Préinscription reçue !')).toBeInTheDocument();
  });
  it('présente quatre sections et distingue le premier contact de l’admission', () => {
    render(<InscriptionForm />);
    expect(screen.getAllByRole('button', { name: /^Choisir / })).toHaveLength(4);
    expect(screen.getByRole('button', { name: 'Choisir Primaire normal' })).toBeInTheDocument();
    expect(screen.queryByText(/Primaire Classique/)).not.toBeInTheDocument();
    expect(screen.getByText(/sans dépôt de pièces/)).toHaveTextContent('Elle ne vaut pas admission définitive.');
  });

  it('permet de relire et corriger intégralement un message multiligne sans perdre la section choisie', () => {
    render(<InscriptionForm />);
    fireEvent.click(screen.getByRole('button', { name: 'Choisir Primaire normal' }));
    fireEvent.change(screen.getByLabelText('Nom complet'), { target: { value: 'Apprenant Démonstration' } });
    next();
    const message = 'Je souhaite connaître les conditions.\nMerci de préciser les pièces à fournir. ' + 'Texte long '.repeat(50);
    fireEvent.change(screen.getByLabelText('Votre message ou votre démarche'), { target: { value: message } });
    next();
    expect(screen.getByRole('heading', { name: 'Comment nous avez-vous connus ?' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('checkbox', { name: 'WhatsApp' }));
    next();
    fireEvent.click(screen.getByRole('button', { name: /VÉRIFIER MON DOSSIER/ }));
    const review = screen.getByRole('region', { name: 'Projet & motivations' });
    expect(review.querySelector('dd[class]')?.textContent).toBe(message);
    expect(screen.getByText('Primaire normal')).toBeInTheDocument();
    fireEvent.click(within(review).getByRole('button', { name: /Modifier/ }));
    expect(screen.getByLabelText('Votre message ou votre démarche')).toHaveValue(message);
    fireEvent.change(screen.getByLabelText('Votre message ou votre démarche'), { target: { value: 'Message corrigé' } });
    next(); next();
    fireEvent.click(screen.getByRole('button', { name: /VÉRIFIER MON DOSSIER/ }));
    expect(screen.getByText('Message corrigé')).toBeInTheDocument();
  });
});
