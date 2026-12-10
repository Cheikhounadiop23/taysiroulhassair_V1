import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './EditorialPage.module.css';

/** Présentation des rubriques dont les informations attendent une validation. */
export default function EditorialPage({ title, eyebrow, description, children }: {
  title: string;
  eyebrow: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1>{title}</h1>
        <p className={styles.description}>{description}</p>
        {children && <div className={styles.panel}>{children}</div>}
        <div className={styles.actions}>
          <Link className="btn-gold" href="/contact">Demander un renseignement</Link>
          <Link className="btn-out" href="/programmes">Découvrir les sections</Link>
        </div>
      </div>
    </main>
  );
}
