import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Programmes from './page';

describe('Filtres des sections', () => {
  it('affiche uniquement la catégorie choisie puis restaure les quatre sections', () => {
    const { container } = render(<Programmes />);
    const titles = () => [...container.querySelectorAll('.prog-title')].map(e => e.textContent);
    expect(titles()).toHaveLength(4);
    fireEvent.click(screen.getByRole('button', { name: /^Primaire 2/ }));
    expect(titles()).toEqual(['Primaire Accéléré', 'Primaire normal']);
    fireEvent.click(screen.getByRole('button', { name: /^Coranique 1/ }));
    expect(titles()).toEqual(['Section Coranique']);
    fireEvent.click(screen.getByRole('button', { name: /^Majaliss 1/ }));
    expect(titles()).toEqual(['Section Majaliss']);
    fireEvent.click(screen.getByRole('button', { name: /^Toutes les sections/ }));
    expect(titles()).toHaveLength(4);
  });
});
