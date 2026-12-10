// Page publique de candidature. Présente les étapes et les pièces attendues autour du composant qui gère la validation et la soumission.

import Link from 'next/link';
import ApplicationForm from '@/components/ApplicationForm';
import styles from './candidature.module.css';

export default function CandidaturePage() {
  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.pattern} aria-hidden="true" />

      <div className={styles.content}>
        <header className={styles.header}>
          <Link href="/" className={styles.brand} aria-label="Daara Taysiroul Hassir, accueil">
            <img src="/Fichier 5.svg" alt="" width="42" height="42" />
            <span>
              <span className={styles.brandArabic}>دار تيسير العسير</span>
              <span className={styles.brandName}>Daara Taysiroul Hassir</span>
            </span>
          </Link>
          <span className={styles.headerNote}>Dossier de candidature</span>
        </header>

        {/* Présente la démarche de candidature et installe le bloc de dépôt au sein de la page publique. */}
        <section className={styles.intro}>
          <p className={styles.eyebrow}>Admissions</p>
          <h1>Déposer une candidature</h1>
          <p>La candidature permet de transmettre un dossier avec des pièces jointes. Elle se distingue de la préinscription, qui est un premier contact sans document à déposer. Aucun de ces envois ne vaut admission définitive.</p>
          <p className={styles.preregistrationLink}>
            Pour une première démarche ou si les pièces à fournir ne vous ont pas été précisées, commencez par la préinscription.{' '}
            <Link href="/inscription">Accéder à la préinscription</Link>
          </p>
        </section>

        <ApplicationForm />

        <footer className={styles.footer}>
          <Link href="/">Retour à l’accueil</Link>
          <span>Touba · Sénégal · démonstration</span>
        </footer>
      </div>
    </main>
  );
}
