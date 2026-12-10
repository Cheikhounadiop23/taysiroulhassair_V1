// Point d’entrée /admin. Résout la destination de l’utilisateur via la navigation Next.js afin de concentrer la connexion dans la route dédiée.

import { redirect } from 'next/navigation';

export default function AdminPage() {
  redirect('/admin/login');
}
