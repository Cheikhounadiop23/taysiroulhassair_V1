import { describe, expect, it } from 'vitest';
import { toutesLesListes } from './temoignages';

const entrees = Object.entries(toutesLesListes).flatMap(([liste, items]) =>
  items.map((t) => [`${liste} — ${t.nom}`, t] as const),
);

describe('témoignages publiés', () => {
  it.each(entrees)('%s a un accord écrit daté', (_, t) => {
    expect(t.accord.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(t.accord.support.trim()).not.toBe('');
  });

  it.each(entrees)('%s a une photo locale ou aucune', (_, t) => {
    if (t.photo !== undefined) {
      expect(t.photo).toMatch(/^\/temoignages\/[\w.-]+\.(jpe?g|png|webp)$/);
    }
  });

  it('ne contient aucune photo générée ni de banque d’images', () => {
    const texte = JSON.stringify(toutesLesListes);
    expect(texte).not.toMatch(/randomuser|unsplash|pravatar|https?:\/\//);
  });
});
