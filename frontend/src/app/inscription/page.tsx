"use client";

import InscriptionForm from '../../components/InscriptionForm';

export default function InscriptionPage() {
  return (
    <div className="page-inscription">
      {/* LAYOUT PRINCIPAL */}
      <div className="split-layout" id="main-layout">
        
        {/* ─── PANNEAU GAUCHE ─── */}
        <aside className="left-panel" id="left-panel">
          <div className="lp-bg">
            <div className="lp-pattern"></div>
            <div className="lp-glow" id="lp-glow"></div>
          </div>
          <div className="lp-content">
            <div className="lp-top">
              <div className="lp-eyelet">
                <div className="lp-eyelet-line"></div>
                <span className="lp-eyelet-txt">Votre avenir commence ici</span>
              </div>
              <div className="lp-ar-quote" id="lp-quote-ar">طَلَبُ العِلمِ فَرِيضَةٌ</div>
              <div className="lp-fr-quote" id="lp-quote-fr">« La recherche du savoir est une obligation pour tout musulman »</div>
              <div className="lp-quote-ref" id="lp-quote-ref">Hadith · Ibn Majah</div>
            </div>

            <div className="lp-parcours">
              <div className="lp-parcours-card" id="lp-parcours-card">
                <span className="lp-ico" id="lp-ico">🎓</span>
                <div className="lp-parcours-name" id="lp-parcours-name">Choisissez votre parcours</div>
                <div className="lp-parcours-desc" id="lp-parcours-desc">
                  Sélectionnez le parcours qui correspond à votre projet sur la droite pour découvrir ce qui vous attend à Daara Taysiroul Hassir.
                </div>
              </div>

              <div className="lp-stats" id="lp-stats">
                <div className="lp-stat">
                  <span className="lp-stat-num" id="lp-s1">8</span>
                  <span className="lp-stat-lbl" id="lp-l1">Campus</span>
                </div>
                <div className="lp-stat">
                  <span className="lp-stat-num" id="lp-s2">95%</span>
                  <span className="lp-stat-lbl" id="lp-l2">Insertion pro</span>
                </div>
                <div className="lp-stat">
                  <span className="lp-stat-num" id="lp-s3">2004</span>
                  <span className="lp-stat-lbl" id="lp-l3">Fondée en</span>
                </div>
              </div>

              <div className="lp-testimonial">
                <div className="lp-test-quote" id="lp-test-quote">
                  « Daara Taysiroul Hassir m'a donné les deux choses dont j'avais besoin : la rigueur spirituelle et les compétences techniques pour changer l'Afrique. »
                </div>
                <div className="lp-test-author">
                  <div className="lp-test-av" id="lp-test-av">👨‍💻</div>
                  <div>
                    <div className="lp-test-name" id="lp-test-name">Moussa Thiongane</div>
                    <div className="lp-test-role" id="lp-test-role">Chef de projet · Sonatel · Promo 2018</div>
                  </div>
                </div>
                <div className="lp-deco-num" id="lp-deco">✦</div>
              </div>
            </div>
            {/* Barre de progression gérée par le composant InscriptionForm */}
          </div>
        </aside>

        {/* ─── PANNEAU DROIT — FORMULAIRE ─── */}
        <main className="right-panel" id="right-panel" style={{ padding: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <InscriptionForm />
        </main>
        
      </div>
    </div>
  );
}
