import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-bg"></div>

      <div className="hero-left">
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          Dakar, Sénégal · 8 campus · Fondée en 2004
        </div>
        <div className="hero-ar">دار تيسير العسير</div>
        <span className="hero-ar-small">نُورٌ عَلَى نُور — Lumière sur Lumière</span>
        <h1 className="hero-h1">
          L'excellence islamique<br />
          au service de l'<strong>Afrique numérique</strong>.<br />
          <em>Sciences, Foi, Technologie.</em>
        </h1>
        <p className="hero-desc">
          Daara Taysiroul Hassir forme les ingénieurs, juristes et leaders de demain dans une tradition
          islamique vivante, ancrée à Dakar depuis 2004. 3 200 étudiants. 18 pays. Un seul objectif : l'excellence au
          service d'Allah.
        </p>
        <div className="hero-btns">
          <Link href="/inscription" className="btn-gold">S'inscrire — Session 2025</Link>
          <Link href="/programmes" className="btn-out">Découvrir les programmes</Link>
        </div>
        <div className="hero-scroll">
          <div className="hero-scroll-line"></div>
          Défiler pour explorer
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-visual">
          <div className="hero-ring"></div>
          <div className="hero-ring"></div>

          <div className="hero-lantern">
            <div className="hl-content">
              <span className="hl-mosque">
                <Image src="/Fichier 5.svg" alt="Logo de Daara Taysiroul Hassir" width={70} height={70} priority />
              </span>
              <div className="hl-title-ar">دار تيسير العسير</div>
              <div className="hl-separator"></div>
              <div className="hl-tagline-fr">Lumière sur Lumière<br />Science · Foi · Excellence</div>
              <div className="hl-year">Dakar · Sénégal · 2004</div>
            </div>
          </div>

          <div className="hero-stat-float"><span className="hsf-n">3 200</span><span className="hsf-l">Étudiants actifs</span></div>
          <div className="hero-stat-float"><span className="hsf-n">95%</span><span className="hsf-l">Insertion pro</span></div>
          <div className="hero-stat-float"><span className="hsf-n">18</span><span className="hsf-l">Pays représentés</span></div>
          <div className="hero-stat-float"><span className="hsf-n">2004</span><span className="hsf-l">Fondée</span></div>
        </div>
      </div>
    </section>
  );
}
