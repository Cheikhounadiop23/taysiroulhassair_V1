// Présentation institutionnelle. Présente les quatre sections et les démarches confirmées.


import Link from 'next/link';

export default function Daara() {
  return (
    <main className="page-daara">
      <div className="geo-fixed"></div>

      <section className="daara-hero">
        <div className="daara-hero-bg"></div>

        <div className="daara-hero-geo">
          <svg viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="#c8a94b" strokeWidth="0.8">
              <polygon points="450,40 670,165 730,390 630,600 450,680 270,600 170,390 230,165"/>
              <polygon points="450,80 640,190 694,390 604,570 450,640 296,570 206,390 260,190"/>
              <polygon points="450,140 600,230 648,390 578,530 450,588 322,530 252,390 300,230"/>
              <circle cx="450" cy="390" r="120"/>
              <circle cx="450" cy="390" r="80"/>
              <circle cx="450" cy="390" r="40"/>
              <circle cx="450" cy="390" r="12" fill="rgba(200,169,75,0.15)"/>
              <line x1="450" y1="40" x2="450" y2="390"/>
              <line x1="670" y1="165" x2="450" y2="390"/>
              <line x1="730" y1="390" x2="450" y2="390"/>
              <line x1="630" y1="600" x2="450" y2="390"/>
              <line x1="450" y1="680" x2="450" y2="390"/>
              <line x1="270" y1="600" x2="450" y2="390"/>
              <line x1="170" y1="390" x2="450" y2="390"/>
              <line x1="230" y1="165" x2="450" y2="390"/>
            </g>
          </svg>
        </div>

        <div className="daara-hero-content">
          <div className="daara-hero-left">
            <div className="daara-hero-badge">
              <span className="daara-hero-badge-dot"></span>
              المَدرَسَة القُرآنِيَّة — La Daara
            </div>
            <h1 className="daara-hero-h1">
              La Daara<em>Taysiroul Hassir</em>
              <span>Vivre · Apprendre · S'épanouir</span>
            </h1>

            <div className="daara-hero-verse-block">
              <span className="daara-hero-verse-ar">طَلَبُ العِلمِ فَرِيضَةٌ عَلَى كُلِّ مُسلِم</span>
              <span className="daara-hero-verse-fr">« La quête du savoir est une obligation pour tout musulman »</span>
              <span className="daara-hero-verse-ref">— Hadith Ibn Mâja · Recueil authentifié</span>
            </div>

            <p className="daara-hero-p">Daara Taysiroul Hassir est un organisme d’enseignement islamique situé à Touba, au Sénégal. Il propose quatre sections : Coranique, Majaliss, Primaire accéléré de trois ans et Primaire normal de six ans.</p>

            <div className="daara-hero-actions">
              <Link href="/programmes" className="btn-gold">Découvrir les quatre sections</Link>
              <Link href="/contact" className="btn-outline">Préparer une visite</Link>
            </div>
          </div>

          <aside className="daara-hero-right">
            <div className="day-card" style={{ padding: '2rem' }}>
              <h2 style={{ color: 'var(--gold)', fontSize: '1.6rem', marginBottom: '1rem' }}>Préparer votre démarche</h2>
              <p style={{ lineHeight: 1.8 }}>Découvrez les sections, puis transmettez une préinscription sans pièce jointe. Le Daara vous appellera pour expliquer la suite, sans délai fixe annoncé.</p>
              <p style={{ lineHeight: 1.8, marginTop: '1rem' }}>L’inscription définitive se fait sur place. Les frais, les pièces et les conditions d’admission restent à confirmer auprès du Daara.</p>
            </div>
          </aside>
        </div>

        <div className="daara-hero-breadcrumb">
          <Link href="/">Accueil</Link><span>›</span><span>La Daara</span>
        </div>
      </section>

    </main>
  );
}
