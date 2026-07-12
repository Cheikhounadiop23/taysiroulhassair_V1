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
        <div className="lp-eyelet"><div className="lp-eyelet-line"></div><span className="lp-eyelet-txt">Votre avenir commence ici</span></div>
        <div className="lp-ar-quote" id="lp-quote-ar">طَلَبُ العِلمِ فَرِيضَةٌ</div>
        <div className="lp-fr-quote" id="lp-quote-fr">« La recherche du savoir est une obligation pour tout musulman »</div>
        <div className="lp-quote-ref" id="lp-quote-ref">Hadith · Ibn Majah</div>
      </div>

      <div className="lp-parcours">
        <div className="lp-parcours-card" id="lp-parcours-card">
          <span className="lp-ico" id="lp-ico">🎓</span>
          <div className="lp-parcours-name" id="lp-parcours-name">Choisissez votre parcours</div>
          <div className="lp-parcours-desc" id="lp-parcours-desc">Sélectionnez le parcours qui correspond à votre projet sur la droite pour découvrir ce qui vous attend à Daara Taysiroul Hassir.</div>
        </div>

        <div className="lp-stats" id="lp-stats">
          <div className="lp-stat">
            <span className="lp-stat-num daara-taysiroul-hassir-inscription-inl-001" id="lp-s1">8</span>
            <span className="lp-stat-lbl" id="lp-l1">Campus</span>
          </div>
          <div className="lp-stat">
            <span className="lp-stat-num daara-taysiroul-hassir-inscription-inl-001" id="lp-s2">95%</span>
            <span className="lp-stat-lbl" id="lp-l2">Insertion pro</span>
          </div>
          <div className="lp-stat">
            <span className="lp-stat-num daara-taysiroul-hassir-inscription-inl-001" id="lp-s3">2004</span>
            <span className="lp-stat-lbl" id="lp-l3">Fondée en</span>
          </div>
        </div>

        <div className="lp-testimonial">
          <div className="lp-test-quote daara-taysiroul-hassir-inscription-inl-002" id="lp-test-quote">« Daara Taysiroul Hassir m'a donné les deux choses dont j'avais besoin : la rigueur spirituelle et les compétences techniques pour changer l'Afrique. »</div>
          <div className="lp-test-author">
            <div className="lp-test-av daara-taysiroul-hassir-inscription-inl-003" id="lp-test-av">👨‍💻</div>
            <div>
              <div className="lp-test-name" id="lp-test-name">Moussa Thiongane</div>
              <div className="lp-test-role" id="lp-test-role">Chef de projet · Sonatel · Promo 2018</div>
            </div>
          </div>
          <div className="lp-deco-num" id="lp-deco">✦</div>
        </div>
      </div>

      {/* Barre de progression */}
      </div>
          <div className="lp-prog-step" data-step="1"><div className="lp-prog-dot">2</div><div className="lp-prog-label">Identité</div></div>
          <div className="lp-prog-step" data-step="2"><div className="lp-prog-dot">3</div><div className="lp-prog-label">Projet</div></div>
          <div className="lp-prog-step" data-step="3"><div className="lp-prog-dot">4</div><div className="lp-prog-label">Docs</div></div>
          <div className="lp-prog-step" data-step="4"><div className="lp-prog-dot">5</div><div className="lp-prog-label">Récap</div></div>
        </div>
        <div className="lp-prog-bar-wrap"><div className="lp-prog-bar-fill daara-taysiroul-hassir-inscription-inl-004" id="prog-bar"></div></div>
      </div>
    </div>
  </aside>

  {/* ─── PANNEAU DROIT — FORMULAIRE ─── */}
  
<main className="right-panel" id="right-panel" style={{ padding: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
  <InscriptionForm />
</main>
{/* /right-panel */}
</div>{/* /split-layout */}

{/* ─── ÉCRAN DE SUCCÈS ─── */}
<div className="success-screen" id="success-screen">
  <div className="success-rings">
    <div className="success-ring"></div>
    <div className="success-ring"></div>
    <div className="success-ring"></div>
    <div className="success-icon-wrap"><span className="success-icon">✦</span></div>
  </div>
  <span className="success-ar">أَهلًا وَسَهلًا</span>
  <span className="success-ar-tr">« Soyez les bienvenus »</span>
  <h2 className="success-title">Candidature <em>reçue</em> !</h2>
  <p className="success-desc" id="success-desc">Votre dossier a été transmis avec succès à notre équipe. Un email de confirmation vous a été envoyé. Notre équipe vous contactera sur WhatsApp sous 48 à 72 heures.</p>
  <div className="success-ref" id="success-ref">Référence dossier : DAN-2025-XXXX</div>
  <div className="success-next">
    <a href="index.html" className="success-cta">Retour à l'accueil</a>
    <a href="daara_taysiroul_hassir_programmes.html" className="success-outline">Explorer le site</a>
  </div>
</div>
    </div>
  );
}
