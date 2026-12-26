'use client';

import { useParams } from 'next/navigation';
import DossierDetail from '../DossierDetail';

export default function DossierPage() {
  const { reference } = useParams<{ reference: string }>();
  return <DossierDetail key={reference} reference={reference} />;
}
