// Catalogue illustratif des programmes. Le filtre règle les cartes visibles et l’index de modale identifie le programme dont le détail est affiché.

'use client';
import SiteIcon from '@/components/SiteIcon';
import { useState } from 'react';
import Link from 'next/link';
import './modal.css';

export default function Programmes() {
  const [activeFilter, setActiveFilter] = useState('tous');
  const [activeModal, setActiveModal] = useState<number | null>(null);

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
          <div className="stat-num">3 ans</div>
          <div className="stat-label">Primaire accéléré</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">6 ans</div>
          <div className="stat-label">Primaire normal</div>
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
      {/* Expose les axes de formation avant le catalogue et ses interactions. */}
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
            {(activeFilter === 'tous' || activeFilter === 'coranique') && <div className="prog-featured" onClick={() => setActiveModal(0)}>
              <div className="prog-num-big">I</div>
              <div className="prog-badge"><span className="prog-badge-dot"></span> Section Fondamentale</div>
              <span className="prog-arabic">قِسْمُ القُرْآنِ الكَرِيمِ</span>
              <h2 className="prog-title">Section Coranique</h2>
              <p className="prog-desc">Dédiée à l'apprentissage, la mémorisation (Hifz) et la parfaite récitation du Saint Coran avec les règles du Tajwid.</p>
              <div className="prog-pills">
                <span className="pill"><SiteIcon symbol="📖" /> Mémorisation du Coran</span>
                <span className="pill"><SiteIcon symbol="🗣️" /> Tajwid</span>
                <span className="pill"><SiteIcon symbol="✨" /> Récitation</span>
              </div>
              <div className="prog-footer">
                <div className="prog-meta-item">
                  <span className="prog-meta-label">Public</span>
                  <span className="prog-meta-value">Enfants et Adolescents</span>
                </div>
                <button className="btn-prog btn-prog-fill">Détails de la section</button>
              </div>
            </div>}

            {/* Card 2 */}
            {(activeFilter === 'tous' || activeFilter === 'primaire') && <div className="prog-featured" onClick={() => setActiveModal(1)}>
              <div className="prog-num-big">II</div>
              <span className="prog-arabic">الابْتِدَائِيُّ المُسَرَّعُ</span>
              <h2 className="prog-title">Primaire Accéléré</h2>
              <p className="prog-desc">Une section de trois ans dont le programme est distinct de celui du Primaire normal de six ans. Les contenus détaillés et les conditions d’admission restent à confirmer.</p>
              <div className="prog-pills"><span className="pill">3 ans</span><span className="pill">Programme distinct</span></div>
              <div className="prog-footer">
                <button className="btn-prog">Détails</button>
              </div>
            </div>}

            {/* Card 3 */}
            {(activeFilter === 'tous' || activeFilter === 'primaire') && <div className="prog-featured" onClick={() => setActiveModal(2)}>
              <div className="prog-num-big">III</div>
              <span className="prog-arabic">الابْتِدَائِيُّ النِّظَامِيُّ</span>
              <h2 className="prog-title">Primaire normal</h2>
              <p className="prog-desc">Cursus primaire régulier combinant l'enseignement académique standard et l'éducation religieuse islamique fondamentale.</p>
              <div className="prog-pills"><span className="pill">6 ans</span><span className="pill">Bilingue</span></div>
              <div className="prog-footer">
                <button className="btn-prog">Détails</button>
              </div>
            </div>}

            {/* Card 4 */}
            {(activeFilter === 'tous' || activeFilter === 'majaliss') && <div className="prog-featured" onClick={() => setActiveModal(3)}>
              <div className="prog-num-big">IV</div>
              <span className="prog-arabic">المَجَالِسُ</span>
              <h2 className="prog-title">Section Majaliss</h2>
              <p className="prog-desc">Cercles de savoir pour l'étude approfondie des sciences islamiques, de la jurisprudence (Fiqh) et de la langue arabe.</p>
              <div className="prog-pills"><span className="pill">Fiqh</span><span className="pill">Aqida</span><span className="pill">Langue arabe</span></div>
              <div className="prog-footer">
                <button className="btn-prog">Détails</button>
              </div>
            </div>}

          </div>
        </div>
      </section>

      {/* ═══ MODAL DETAIL SECTIONS ═══ */}
      {activeModal !== null && (
        <div className="prog-modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="prog-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="prog-modal-close" onClick={() => setActiveModal(null)}>×</button>

            {activeModal === 0 && (
              <div className="accordion-panel visible">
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
            )}

            {activeModal === 1 && (
              <div className="accordion-panel visible">
                <div className="panel-header">
                  <span className="panel-ar">الابْتِدَائِيُّ المُسَرَّعُ</span>
                  <h3 className="panel-title">Primaire Accéléré</h3>
                  <span className="panel-sub">Section de trois ans</span>
                </div>
                <p className="panel-body-text">Le Primaire accéléré est une section distincte d’une durée de trois ans. Son programme diffère de celui du Primaire normal de six ans. Les matières ci-dessous sont des exemples de démonstration ; la progression, les contenus officiels, les conditions d’admission, les pièces et les frais restent à confirmer auprès de la Daara.</p>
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
            )}

            {activeModal === 2 && (
              <div className="accordion-panel visible">
                <div className="panel-header">
                  <span className="panel-ar">الابْتِدَائِيُّ النِّظَامِيُّ</span>
                  <h3 className="panel-title">Primaire normal</h3>
                  <span className="panel-sub">Section de six ans — cursus académique et spirituel</span>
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
            )}

            {activeModal === 3 && (
              <div className="accordion-panel visible">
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
            )}

          </div>
        </div>
      )}

      {/* ═══ CTA FINAL ═══ */}
      {/* Appel à poursuivre vers le parcours de formation après la consultation des programmes. */}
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
