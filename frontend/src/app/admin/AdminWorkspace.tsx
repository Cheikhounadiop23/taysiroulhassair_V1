// Cadre partagé des écrans administratifs connectés. Présente le profil, la navigation et le point d’entrée de déconnexion autour du contenu fourni.

'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { AdminProfile } from '@/lib/adminApi';
import styles from './admin.module.css';

interface AdminWorkspaceProps {
  profile: AdminProfile;
  isLoggingOut: boolean;
  onLogout: () => void;
  children: ReactNode;
}

export default function AdminWorkspace({
  profile,
  isLoggingOut,
  onLogout,
  children,
}: AdminWorkspaceProps) {
  const initials = profile.nom.trim().charAt(0).toLocaleUpperCase('fr-FR') || 'A';

  return (
    <div className={styles.workspace}>
      <aside className={styles.sidebar}>
        <Link href="/admin/dashboard" className={styles.brand} aria-label="Daara Taysiroul Hassir, espace admin">
          <Image src="/Fichier 5.svg" alt="" width={44} height={44} priority />
          <span className={styles.brandText}>
            <span className={styles.brandArabic}>دار تيسير العسير</span>
            <span className={styles.brandEnglish}>ESPACE ADMIN</span>
          </span>
        </Link>

        <div className={styles.sidebarSectionLabel}>ESPACE DE TRAVAIL</div>
        <nav className={styles.sidebarNav} aria-label="Navigation administration">
          <Link href="/admin/dashboard" className={styles.sidebarLink} aria-current="page">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 5.75A1.75 1.75 0 0 1 5.75 4h12.5A1.75 1.75 0 0 1 20 5.75v12.5A1.75 1.75 0 0 1 18.25 20H5.75A1.75 1.75 0 0 1 4 18.25z" />
              <path d="M8 8h8M8 12h8M8 16h4" />
            </svg>
            <span>Dossiers</span>
            <span className={styles.navArrow} aria-hidden="true">›</span>
          </Link>
        </nav>

        <div className={styles.sidebarBottom}>
          <div className={styles.profileCard}>
            <span className={styles.avatar} aria-hidden="true">{initials}</span>
            <span className={styles.profileText}>
              <span className={styles.profileName}>{profile.nom}</span>
              <span className={styles.profileRole}>Administrateur</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onLogout}
            disabled={isLoggingOut}
            className={styles.logoutButton}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10 17l5-5-5-5M15 12H3" />
              <path d="M12 3h5.25A1.75 1.75 0 0 1 19 4.75v14.5A1.75 1.75 0 0 1 17.25 21H12" />
            </svg>
            {isLoggingOut ? 'Déconnexion…' : 'Se déconnecter'}
          </button>
        </div>
      </aside>

      <div className={styles.workspaceBody}>
        <header className={styles.mobileBar}>
          <Link href="/admin/dashboard" className={styles.mobileBrand}>
            <Image src="/Fichier 5.svg" alt="" width={34} height={34} priority />
            <span>Daara <strong>Admin</strong></span>
          </Link>
          <button
            type="button"
            onClick={onLogout}
            disabled={isLoggingOut}
            className={styles.mobileLogout}
          >
            {isLoggingOut ? 'Déconnexion…' : 'Quitter'}
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}
