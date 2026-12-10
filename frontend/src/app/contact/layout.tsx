// Layout de la route Contact. Associe ses métadonnées au segment et transmet le contenu enfant à la mise en page racine.

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact - Daara Taysiroul Hassir',
  description: 'Contactez-nous pour toute information concernant nos programmes.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
