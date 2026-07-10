import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Inscription - Daara Taysiroul Hassir',
  description: 'Inscrivez-vous à nos programmes.',
};

export default function InscriptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
