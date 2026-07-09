'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Programmes() {
  const [activeFilter, setActiveFilter] = useState('tous');
  const [activeAcc, setActiveAcc] = useState(0);

  return (
    <main>
      <div className="geo-bg"></div>

      {/* ═══ PAGE HERO ═══ */}
      <section className="page-hero">
        <div className="hero-rings">
          <div className="hero-ring"></div><div className="hero-ring"></div>
          <div className="hero-ring"></div><div className="hero-ring"></div>
        </div>
        <div className="page-hero-eyelet">اَلبَرَامِج</div>
        <div className="page-hero-line"></div>
        <h1>Nos <em>Programmes</em></h1>
        <div className="page-hero-sub">Éducation Islamique & Excellence Pédagogique</div>
        <p>Des programmes d'enseignement adaptés à tous les âges pour l'apprentissage du Coran, de la langue arabe et des sciences religieuses.</p>
        <div className="hero-breadcrumb">
          <Link href="/">Accueil</Link>
          <span>›</span>
          <span>Programmes</span>
        </div>
      </section>

      {/* ═══ STATS BAND ═══ */}
      <div className="stats-band">
        <div className="stat-item">
          <div className="stat-num">4</div>
          <div className="stat-label">Sections d'études</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">100%</div>
          <div className="stat-label">Éducation Islamique</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">∞</div>
          <div className="stat-label">Sagesse partagée</div>
        </div>
      </div>

      {/* ═══ FILTER BAR ═══ */}
      <div className="filter-bar">
        <button className={`filter-tab ${activeFilter === 'tous' ? 'active' : ''}`} onClick={() => setActiveFilter('tous')}>Toutes les sections <span className="filter-count">4</span></button>
        <button className={`filter-tab ${activeFilter === 'coranique' ? 'active' : ''}`} onClick={() => setActiveFilter('coranique')}>Coranique <span className="filter-count">1</span></button>
        <button className={`filter-tab ${activeFilter === 'primaire' ? 'active' : ''}`} onClick={() => setActiveFilter('primaire')}>Primaire <span className="filter-count">2</span></button>
        <button className={`filter-tab ${activeFilter === 'majaliss' ? 'active' : ''}`} onClick={() => setActiveFilter('majaliss')}>Majaliss <span className="filter-count">1</span></button>
      </div>

      {/* ═══ PROGRAMMES PHARES ═══ */}
      <section className="section">
        <div className="section-inner">
          <div className="section-header">
            <div className="eyelet">
              <div className="eyelet-line"></div>
              <span className="eyelet-text">Nos Sections</span>
            </div>
            <h2 className="section-title">Les 4 Piliers de <em>l'Institut</em></h2>
            <p className="section-desc">Découvrez les différentes sections de Daara Taysiroul Hassir, conçues pour accompagner les apprenants à chaque étape de leur cheminement spirituel et intellectuel.</p>
          </div>

          <div className="featured-grid">

            {/* Card 1 — Grande (span 2 rows) */}
            <div className="prog-featured" onClick={() => setActiveAcc(0)}>
              <div className="prog-num-big">I</div>
              <div className="prog-badge"><span className="prog-badge-dot"></span> Section Fondamentale</div>
              <span className="prog-arabic">قِسْمُ القُرْآنِ الكَرِيمِ</span>
              <h2 className="prog-title">Section Coranique</h2>
              <p className="prog-desc">Dédiée à l'apprentissage, la mémorisation (Hifz) et la parfaite récitation du Saint Coran avec les règles du Tajwid.</p>
              <div className="prog-pills">
                <span className="pill">📖 Mémorisation du Coran</span>
                <span className="pill">🗣️ Tajwid</span>
                <span className="pill">✨ Récitation</span>
              </div>
              <div className="prog-footer">
                <div className="prog-meta-item">
                  <span className="prog-meta-label">Public</span>
                  <span className="prog-meta-value">Enfants et Adolescents</span>
                </div>
                <button className="btn-prog btn-prog-fill">Détails de la section</button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="prog-featured" onClick={() => setActiveAcc(1)}>
              <div className="prog-num-big">II</div>
              <span className="prog-arabic">الابْتِدَائِيُّ المُسَرَّعُ</span>
              <h2 className="prog-title">Primaire Accéléré</h2>
              <p className="prog-desc">Un programme intensif permettant aux élèves d'acquérir les bases de l'éducation primaire en un temps réduit, idéal pour les élèves ayant commencé par le mémorisation du Coran.</p>
              <div className="prog-pills"><span className="pill">Intensif</span><span className="pill">Bases académiques</span></div>
              <div className="prog-footer">
                <button className="btn-prog">Détails</button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="prog-featured" onClick={() => setActiveAcc(2)}>
              <div className="prog-num-big">III</div>
              <span className="prog-arabic">الابْتِدَائِيُّ النِّظَامِيُّ</span>
              <h2 className="prog-title">Primaire Classique</h2>
              <p className="prog-desc">Cursus primaire régulier combinant l'enseignement académique standard et l'éducation religieuse islamique fondamentale.</p>
              <div className="prog-pills"><span className="pill">Cursus complet</span><span className="pill">Bilingue</span></div>
              <div className="prog-footer">
                <button className="btn-prog">Détails</button>
              </div>
            </div>

            {/* Card 4 */}
            <div className="prog-featured" onClick={() => setActiveAcc(3)}>
              <div className="prog-num-big">IV</div>
              <span className="prog-arabic">المَجَالِسُ</span>
              <h2 className="prog-title">Section Majaliss</h2>
              <p className="prog-desc">Cercles de savoir pour l'étude approfondie des sciences islamiques, de la jurisprudence (Fiqh) et de la langue arabe.</p>
              <div className="prog-pills"><span className="pill">Fiqh</span><span className="pill">Aqida</span><span className="pill">Langue arabe</span></div>
              <div className="prog-footer">
                <button className="btn-prog">Détails</button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══ PROGRAMME DETAIL ACCORDION ═══ */}
      <section className="section prog-accordion-section">
        <div className="section-inner">
          <div className="section-header">
            <h2 className="section-title">Détails des <em>Sections</em></h2>
          </div>

          <div className="prog-accordion-grid">
            {/* Sidebar */}
            <div className="accordion-sidebar">
              <div className={`acc-item ${activeAcc === 0 ? 'active' : ''}`} onClick={() => setActiveAcc(0)}>
                <span className="acc-item-ar">قِسْمُ القُرْآنِ الكَرِيمِ</span>
                <div className="acc-item-name">Section Coranique</div>
                <div className="acc-item-level">Mémorisation & Tajwid</div>
              </div>
              <div className={`acc-item ${activeAcc === 1 ? 'active' : ''}`} onClick={() => setActiveAcc(1)}>
                <span className="acc-item-ar">الابْتِدَائِيُّ المُسَرَّعُ</span>
                <div className="acc-item-name">Primaire Accéléré</div>
                <div className="acc-item-level">Programme intensif</div>
              </div>
              <div className={`acc-item ${activeAcc === 2 ? 'active' : ''}`} onClick={() => setActiveAcc(2)}>
                <span className="acc-item-ar">الابْتِدَائِيُّ النِّظَامِيُّ</span>
                <div className="acc-item-name">Primaire Classique</div>
                <div className="acc-item-level">Cursus régulier</div>
              </div>
              <div className={`acc-item ${activeAcc === 3 ? 'active' : ''}`} onClick={() => setActiveAcc(3)}>
                <span className="acc-item-ar">المَجَالِسُ</span>
                <div className="acc-item-name">Section Majaliss</div>
                <div className="acc-item-level">Sciences avancées & Fiqh</div>
              </div>
            </div>

            {/* Panels */}
            {/* Panel 0: Coranique */}
            <div id="panel-0" className={`accordion-panel ${activeAcc === 0 ? 'visible' : ''}`}>
              <div className="panel-header">
                <span className="panel-ar">قِسْمُ القُرْآنِ الكَرِيمِ</span>
                <h3 className="panel-title">Section Coranique</h3>
                <span className="panel-sub">Apprentissage et Mémorisation</span>
              </div>
              <p className="panel-body-text">La section coranique est le cœur de Daara Taysiroul Hassir. Elle est consacrée à la mémorisation complète du Saint Coran (Hifz), accompagnée de l'apprentissage des règles de lecture (Tajwid). L'objectif est de former des porteurs du Coran imprégnés des valeurs morales et spirituelles de l'Islam.</p>
              <div className="panel-modules">
                <h4>Programme d'enseignement</h4>
                <div className="modules-grid">
                  <div className="module-item"><span className="module-dot"></span>Mémorisation du Coran (Hifz)</div>
                  <div className="module-item"><span className="module-dot"></span>Règles de Tajwid</div>
                  <div className="module-item"><span className="module-dot"></span>Éthique et comportement (Tarbiyyah)</div>
                  <div className="module-item"><span className="module-dot"></span>Initiation à la lecture arabe</div>
                </div>
              </div>
              <div className="panel-actions">
                <Link href="/inscription" className="btn-prog btn-prog-fill">S'inscrire à cette section</Link>
              </div>
            </div>

            {/* Panel 1: Primaire Accéléré */}
            <div id="panel-1" className={`accordion-panel ${activeAcc === 1 ? 'visible' : ''}`}>
              <div className="panel-header">
                <span className="panel-ar">الابْتِدَائِيُّ المُسَرَّعُ</span>
                <h3 className="panel-title">Primaire Accéléré</h3>
                <span className="panel-sub">Cursus intensif de rattrapage</span>
              </div>
              <p className="panel-body-text">Conçu spécifiquement pour les élèves plus âgés ou ceux ayant consacré leurs premières années exclusivement à la mémorisation du Coran. Ce programme accéléré condense les apprentissages du cycle primaire pour leur permettre d'acquérir rapidement les compétences fondamentales (lecture, écriture, calcul) et de réintégrer le cursus normal ou secondaire.</p>
              <div className="panel-modules">
                <h4>Matières principales</h4>
                <div className="modules-grid">
                  <div className="module-item"><span className="module-dot"></span>Lecture et écriture intensives</div>
                  <div className="module-item"><span className="module-dot"></span>Mathématiques de base</div>
                  <div className="module-item"><span className="module-dot"></span>Langue arabe et française</div>
                  <div className="module-item"><span className="module-dot"></span>Éducation religieuse de base</div>
                </div>
              </div>
              <div className="panel-actions">
                <Link href="/inscription" className="btn-prog btn-prog-fill">S'inscrire à cette section</Link>
              </div>
            </div>

            {/* Panel 2: Primaire Classique */}
            <div id="panel-2" className={`accordion-panel ${activeAcc === 2 ? 'visible' : ''}`}>
              <div className="panel-header">
                <span className="panel-ar">الابْتِدَائِيُّ النِّظَامِيُّ</span>
                <h3 className="panel-title">Primaire Classique</h3>
                <span className="panel-sub">Cursus académique et spirituel</span>
              </div>
              <p className="panel-body-text">Cette section offre un cursus complet correspondant à l'enseignement élémentaire officiel, tout en l'enrichissant d'un solide programme d'éducation islamique. Les élèves y développent leurs connaissances académiques et religieuses de manière équilibrée.</p>
              <div className="panel-modules">
                <h4>Matières enseignées</h4>
                <div className="modules-grid">
                  <div className="module-item"><span className="module-dot"></span>Enseignement général (Programme officiel)</div>
                  <div className="module-item"><span className="module-dot"></span>Langue Arabe</div>
                  <div className="module-item"><span className="module-dot"></span>Éducation Islamique (Tarbiya)</div>
                  <div className="module-item"><span className="module-dot"></span>Histoire Islamique (Sira)</div>
                </div>
              </div>
              <div className="panel-actions">
                <Link href="/inscription" className="btn-prog btn-prog-fill">S'inscrire à cette section</Link>
              </div>
            </div>

            {/* Panel 3: Majaliss */}
            <div id="panel-3" className={`accordion-panel ${activeAcc === 3 ? 'visible' : ''}`}>
              <div className="panel-header">
                <span className="panel-ar">المَجَالِسُ</span>
                <h3 className="panel-title">Section Majaliss</h3>
                <span className="panel-sub">Études approfondies des sciences islamiques</span>
              </div>
              <p className="panel-body-text">Les "Majaliss" (cercles de savoir) représentent l'enseignement supérieur traditionnel du Daara. Cette section est destinée aux adultes et aux étudiants avancés souhaitant approfondir leur compréhension de la religion à travers l'étude minutieuse des textes classiques (Mutun) de la jurisprudence (Fiqh), du dogme (Aqida) et de la langue arabe.</p>
              <div className="panel-modules">
                <h4>Sciences étudiées</h4>
                <div className="modules-grid">
                  <div className="module-item"><span className="module-dot"></span>Fiqh Malékite (Jurisprudence)</div>
                  <div className="module-item"><span className="module-dot"></span>Aqida (Dogme islamique)</div>
                  <div className="module-item"><span className="module-dot"></span>Tafsir et Hadith</div>
                  <div className="module-item"><span className="module-dot"></span>Nahw et Sarf (Grammaire arabe)</div>
                  <div className="module-item"><span className="module-dot"></span>Tassawouf (Spiritualité)</div>
                  <div className="module-item"><span className="module-dot"></span>Sira (Biographie du Prophète)</div>
                </div>
              </div>
              <div className="panel-actions">
                <Link href="/inscription" className="btn-prog btn-prog-fill">S'inscrire à cette section</Link>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* ═══ CTA FINAL ═══ */}
      <section className="cta-section">
        <div className="cta-rings">
          <div className="cta-ring"></div><div className="cta-ring"></div><div className="cta-ring"></div>
        </div>
        <div className="cta-inner">
          <span className="cta-ar">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</span>
          <span className="cta-ar-tr">Rejoignez Daara Taysiroul Hassir</span>
          <div className="cta-line"></div>
          <h2>Bâtissons l'<em>Avenir</em> ensemble</h2>
          <p>Notre institut vous ouvre ses portes pour un enseignement de qualité, alliant la mémorisation du Coran, la maîtrise de la langue arabe et l'excellence académique.</p>
          <div className="cta-btns">
            <Link href="/inscription" className="btn-fill-gold">Formulaire d'inscription</Link>
            <Link href="/contact" className="btn-ghost">Nous contacter</Link>
          </div>
        </div>
      </section>

    </main>
  );
}
