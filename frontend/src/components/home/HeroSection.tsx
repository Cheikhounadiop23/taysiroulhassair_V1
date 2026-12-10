// Premier écran de l’accueil. Assemble le message d’introduction, les appels à l’action et le visuel, avec des styles propres à la section.

import Link from 'next/link';
import Image from 'next/image';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={`hero ${styles.hero}`}>
      <div className="hero-bg"></div>

      <div className="hero-left">
        <div className="hero-ar">دار تيسير العسير</div>
        <span className="hero-ar-small">نُورٌ عَلَى نُور — Lumière sur Lumière</span>
        <h1 className="hero-h1">
          L'excellence islamique<br />
          au service de l'<strong>Afrique numérique</strong>.<br />
          <em>Sciences, Foi, Technologie.</em>
        </h1>
        <p className="hero-desc">
          Daara Taysiroul Hassir forme les apprenants dans une tradition islamique vivante à Touba.
          Découvrez ses quatre sections et commencez votre démarche de préinscription en ligne.
        </p>
        <div className="hero-btns">
          <Link href="/inscription" className="btn-gold">Me préinscrire</Link>
          <Link href="/programmes" className="btn-out">Découvrir les programmes</Link>
        </div>
        <div className="hero-scroll">
          <div className="hero-scroll-line"></div>
          Défiler pour explorer
        </div>
      </div>

      <figure className={styles.photo}>
        <Image
          src="/hero-daara.webp"
          alt="Mosquée au minaret et à la coupole verts, entourée d’arbres"
          fill
          sizes="(max-width: 900px) 160vw, max(50vw, 160vh)"
          loading="eager"
          fetchPriority="high"
          className={styles.image}
        />
        <div className={styles.fade} aria-hidden="true" />
        <figcaption className={styles.caption}>
          <span className={styles.captionRule} aria-hidden="true" />
          <span className={styles.captionArabic} lang="ar" dir="rtl">نور على نور</span>
          <span className={styles.captionText}>Lumière sur Lumière</span>
        </figcaption>
      </figure>
    </section>
  );
}
