// Bandeau qui indique la nature illustrative du contenu public. Son affichage dépend du chemin courant et n’affecte pas la soumission des formulaires.

'use client';

import { usePathname } from 'next/navigation';

export default function DemoNotice() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) return null;

  return (
    <aside className="demo-notice" aria-label="Avertissement sur les données de démonstration">
      <strong>VERSION DE DÉMONSTRATION</strong>
      <span>Projet étudiant. Les informations pratiques non confirmées sont signalées dans les pages concernées.</span>
    </aside>
  );
}
