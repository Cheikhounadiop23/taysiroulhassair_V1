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
