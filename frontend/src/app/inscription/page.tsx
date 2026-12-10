// Page de préinscription. Présente la démarche et ses informations pratiques, puis délègue la saisie et l’appel API à InscriptionForm.

import SiteIcon from '@/components/SiteIcon';
import Link from 'next/link';
import InscriptionForm from '../../components/InscriptionForm';
import styles from './inscription.module.css';

export default function InscriptionPage() {
  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.pattern} aria-hidden="true" />

      <div className={styles.content}>
        <header className={styles.header}>
          <Link href="/" className={styles.brand} aria-label="Daara Taysiroul Hassir, accueil">
            <span className={styles.brandMark}>
              <img src="/Fichier 5.svg" alt="" width="42" height="42" />
            </span>
            <span className={styles.brandCopy}>
              <span className={styles.brandArabic}>دار تيسير العسير</span>
              <span className={styles.brandName}>Daara Taysiroul Hassir</span>
            </span>
          </Link>
          <Link href="/candidature" className={styles.headerNote}>
            Dossier avec pièces : candidature <span aria-hidden="true"><SiteIcon symbol="↗" /></span>
          </Link>
        </header>

        <InscriptionForm />

        <footer className={styles.footer}>
          <span>Un parcours pensé pour votre ambition.</span>
          <span className={styles.footerSeal}>
            <span aria-hidden="true">✦</span>
            Touba · Sénégal · démonstration
          </span>
        </footer>
      </div>
    </main>
  );
}
