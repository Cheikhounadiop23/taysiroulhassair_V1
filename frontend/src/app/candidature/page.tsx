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

        <section className={styles.intro}>
          <p className={styles.eyebrow}>Admissions</p>
          <h1>Déposer une candidature</h1>
          <p>Renseignez les informations nécessaires à l’étude de votre dossier.</p>
          <p className={styles.preregistrationLink}>
            Vous souhaitez d’abord manifester votre intérêt ?{' '}
            <Link href="/inscription">Accéder à la préinscription</Link>
          </p>
        </section>

        <ApplicationForm />

        <footer className={styles.footer}>
          <Link href="/">Retour à l’accueil</Link>
          <span>Dakar · Sénégal</span>
        </footer>
      </div>
    </main>
  );
}
