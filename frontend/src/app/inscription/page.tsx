// @ts-nocheck
"use client";

import Link from 'next/link';
import { useEffect } from 'react';

export default function InscriptionPage() {
  useEffect(() => {
    // Basic interaction script translation
    const inputs = document.querySelectorAll('.f-input, .f-select');
    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
      });
      input.addEventListener('blur', () => {
        if (!input.value) {
          input.parentElement.classList.remove('focused');
        }
      });
      
      // Check initial values
      if (input.value) {
        input.parentElement.classList.add('focused');
      }
    });

    // Custom Select logic
    const customSelects = document.querySelectorAll('.custom-select');
    customSelects.forEach(select => {
      const trigger = select.querySelector('.select-trigger');
      const options = select.querySelectorAll('.select-option');
      const realInput = document.getElementById(select.dataset.target);
      const textSpan = trigger.querySelector('span');

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.custom-select').forEach(s => {
          if (s !== select) s.classList.remove('open');
        });
        select.classList.toggle('open');
      });

      options.forEach(opt => {
        opt.addEventListener('click', () => {
          const val = opt.dataset.value;
          const text = opt.textContent;
          realInput.value = val;
          textSpan.textContent = text;
          textSpan.style.color = '#E8E4DD';
          select.classList.remove('open');
          
          options.forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
        });
      });
    });

    document.addEventListener('click', () => {
      document.querySelectorAll('.custom-select').forEach(s => s.classList.remove('open'));
    });

    // Step logic
    const steps = document.querySelectorAll('.form-step');
    const trackers = document.querySelectorAll('.step');
    const btnNext = document.getElementById('btn-next');
    const btnPrev = document.getElementById('btn-prev');
    const btnSubmit = document.getElementById('btn-submit');
    const formActions = document.querySelector('.form-actions');
    const formPanel = document.getElementById('form-panel');
    const leftPanel = document.getElementById('left-panel');
    let currentStep = 1;

    function updateSteps() {
      steps.forEach(s => s.classList.remove('active'));
      document.getElementById('step-' + currentStep).classList.add('active');
      
      trackers.forEach(t => {
        const s = parseInt(t.dataset.step);
        t.classList.remove('active', 'completed');
        if (s === currentStep) t.classList.add('active');
        if (s < currentStep) t.classList.add('completed');
      });

      if (currentStep === 1) {
        btnPrev.style.display = 'none';
        btnNext.style.display = 'flex';
        btnSubmit.style.display = 'none';
      } else if (currentStep === 3) {
        btnPrev.style.display = 'flex';
        btnNext.style.display = 'none';
        btnSubmit.style.display = 'flex';
      } else {
        btnPrev.style.display = 'flex';
        btnNext.style.display = 'flex';
        btnSubmit.style.display = 'none';
      }
    }

    if(btnNext) {
      btnNext.addEventListener('click', () => {
        if (currentStep < 3) {
          currentStep++;
          updateSteps();
        }
      });
    }

    if(btnPrev) {
      btnPrev.addEventListener('click', () => {
        if (currentStep > 1) {
          currentStep--;
          updateSteps();
        }
      });
    }

    if(btnSubmit) {
      btnSubmit.addEventListener('click', () => {
        formActions.style.opacity = '0';
        setTimeout(() => formActions.style.display = 'none', 300);
        formPanel.classList.add('submitting');
        leftPanel.classList.add('submitting');
        setTimeout(() => {
          document.getElementById('success-overlay').classList.add('active');
        }, 800);
      });
    }

  }, []);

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
      <div className="lp-progress">
        <div className="lp-prog-steps" id="prog-steps">
          <div className="lp-prog-step active" data-step="0"><div className="lp-prog-dot">1</div><div className="lp-prog-label">Parcours</div></div>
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
  <main className="right-panel" id="right-panel">
    <div className="form-wrapper">

      {/* ══════════════════════════════════════
           ÉTAPE 0 — CHOIX DU PARCOURS
      ══════════════════════════════════════ */}
      <div className="form-step active" id="step-0">
        <div className="step-header">
          <div className="step-eyelet"><div className="step-eyelet-line"></div><span className="step-num">Étape 1 sur 5</span></div>
          <h1 className="step-title">Quel est votre <em>projet</em> ?</h1>
          <p className="step-desc">Choisissez le parcours qui correspond à votre ambition. Votre formulaire sera adapté en conséquence — précis, sans questions inutiles.</p>
        </div>

        <div className="parcours-grid">
          {/* Daara présentiel */}
          <div className="parcours-choice" data-action="invoke" data-fn="selectParcours" data-args="&#x27;daara&#x27;,this" data-p="daara">
            <div className="pc-radio"><div className="pc-radio-inner"></div></div>
            <span className="pc-main-ico">🕌</span>
            <div className="pc-name">Daara Taysiroul Hassir</div>
            <div className="pc-tagline">Formation présentielle — Hifz, Sciences islamiques &amp; Informatique sur campus</div>
            <div className="pc-meta-row">
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-005">Présentiel</span>
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-005">3–5 ans</span>
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-005">8 campus</span>
            </div>
            <div className="pc-deco">🕌</div>
          </div>

          {/* E-learning */}
          <div className="parcours-choice" data-action="invoke" data-fn="selectParcours" data-args="&#x27;elearning&#x27;,this" data-p="elearning">
            <div className="pc-radio"><div className="pc-radio-inner"></div></div>
            <span className="pc-main-ico">💻</span>
            <div className="pc-name">E-Learning Taysiroul Hassir</div>
            <div className="pc-tagline">Apprenez à votre rythme, depuis n'importe où — 320+ cours en ligne avec certificat</div>
            <div className="pc-meta-row">
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-006">En ligne</span>
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-006">Flexible</span>
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-006">18 pays</span>
            </div>
            <div className="pc-deco">💻</div>
          </div>

          {/* Vie associative */}
          <div className="parcours-choice" data-action="invoke" data-fn="selectParcours" data-args="&#x27;asso&#x27;,this" data-p="asso">
            <div className="pc-radio"><div className="pc-radio-inner"></div></div>
            <span className="pc-main-ico">🤝</span>
            <div className="pc-name">Vie Associative</div>
            <div className="pc-tagline">Rejoignez l'une de nos 6 associations étudiantes — tech, Coran, sport, arts, débat, solidarité</div>
            <div className="pc-meta-row">
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-007">Étudiant DAN</span>
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-007">6 clubs</span>
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-007">480 membres</span>
            </div>
            <div className="pc-deco">🤝</div>
          </div>

          {/* Partenariat */}
          <div className="parcours-choice" data-action="invoke" data-fn="selectParcours" data-args="&#x27;partner&#x27;,this" data-p="partner">
            <div className="pc-radio"><div className="pc-radio-inner"></div></div>
            <span className="pc-main-ico">🏛️</span>
            <div className="pc-name">Partenariat / Institution</div>
            <div className="pc-tagline">Vous représentez une école, mosquée, entreprise ou ONG souhaitant collaborer</div>
            <div className="pc-meta-row">
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-008">Institution</span>
              <span className="pc-tag daara-taysiroul-hassir-inscription-inl-008">Sur mesure</span>
            </div>
            <div className="pc-deco">🏛️</div>
          </div>
        </div>

        <div className="form-nav">
          <div></div>{/* spacer */}
          <button className="btn-next" data-action="invoke" data-fn="goNext" id="btn-next-0" disabled>
            Continuer <span>→</span>
          </button>
          <div className="form-nav-info">Sélectionnez un parcours pour continuer. Vous pourrez modifier votre choix à tout moment.</div>
        </div>
      </div>

      {/* ══════════════════════════════════════
           ÉTAPE 1 — INFORMATIONS PERSONNELLES
      ══════════════════════════════════════ */}
      <div className="form-step" id="step-1">
        <div className="step-header">
          <div className="step-eyelet"><div className="step-eyelet-line"></div><span className="step-num">Étape 2 sur 5</span></div>
          <h2 className="step-title">Qui <em>êtes-vous</em> ?</h2>
          <p className="step-desc">Informations de base pour créer votre dossier de candidature. Tout reste strictement confidentiel.</p>
        </div>

        <div className="form-section">
          <div className="form-section-title">Identité civile</div>
          <div className="frow cols2">
            <div className="fg"><label>Prénom <span className="req">*</span></label><input type="text" id="f-prenom" placeholder="Ibrahim" data-action="invoke" data-fn="validateField" data-event="input" data-args="this" /></div>
            <div className="fg"><label>Nom <span className="req">*</span></label><input type="text" id="f-nom" placeholder="Sow" data-action="invoke" data-fn="validateField" data-event="input" data-args="this" /></div>
          </div>
          <div className="frow cols2">
            <div className="fg"><label>Date de naissance <span className="req">*</span></label><input type="date" id="f-dob" /></div>
            <div className="fg">
              <label>Genre</label>
              <select id="f-genre">
                <option value="">— Sélectionner —</option>
                <option>Masculin</option>
                <option>Féminin</option>
              </select>
            </div>
          </div>
          <div className="frow cols2">
            <div className="fg"><label>Nationalité <span className="req">*</span></label>
              <select id="f-nationalite">
                <option value="">— Pays —</option>
                <option>Sénégalaise</option><option>Guinéenne</option><option>Malienne</option><option>Mauritanienne</option><option>Gambienne</option><option>Ivoirienne</option><option>Burkinabè</option><option>Nigériane</option><option>Française</option><option>Autre</option>
              </select>
            </div>
            <div className="fg"><label>Pays de résidence</label>
              <select id="f-pays">
                <option value="">— Pays —</option>
                <option>Sénégal</option><option>Guinée</option><option>Mali</option><option>Mauritanie</option><option>Gambie</option><option>Côte d'Ivoire</option><option>Burkina Faso</option><option>France</option><option>Belgique</option><option>Canada</option><option>Autre</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-title">Coordonnées</div>
          <div className="frow">
            <div className="fg"><label>Email <span className="req">*</span></label><input type="email" id="f-email" placeholder="ibrahim.sow@email.com" data-action="invoke" data-fn="validateEmail" data-event="input" data-args="this" /><span className="helper">Votre dossier et les convocations seront envoyés à cette adresse.</span></div>
          </div>
          <div className="frow cols2">
            <div className="fg"><label>WhatsApp / Téléphone <span className="req">*</span></label><input type="tel" id="f-tel" placeholder="+221 77 000 00 00" /></div>
            <div className="fg"><label>WhatsApp parent / tuteur</label><input type="tel" id="f-tel-parent" placeholder="+221 77 000 00 00" /><span className="helper">Optionnel — pour les candidats mineurs</span></div>
          </div>
        </div>

        {/* Champ conditionnel : campus (daara présentiel seulement) */}
        <div className="form-section daara-taysiroul-hassir-inscription-inl-009" id="campus-section">
          <div className="form-section-title">Campus souhaité</div>
          <div className="frow">
            <div className="fg"><label>Campus de préférence <span className="req">*</span></label>
              <select id="f-campus">
                <option value="">— Choisir un campus —</option>
                <option>Plateau (Principal)</option><option>Ouakam</option><option>Almadies</option><option>Hann</option><option>Parcelles Assainies</option><option>Pikine</option><option>Guédiawaye</option><option>Rufisque</option>
              </select>
            </div>
          </div>
          <div className="frow">
            <div className="fg">
              <label>Hébergement souhaité</label>
              <div className="level-selector">
                <div className="level-opt" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;hberg&#x27;"><span className="lo-icon">🏠</span>Externe</div>
                <div className="level-opt" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;hberg&#x27;"><span className="lo-icon">🛏️</span>Internat</div>
                <div className="level-opt" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;hberg&#x27;"><span className="lo-icon">🤔</span>À définir</div>
              </div>
            </div>
          </div>
        </div>

        <div className="form-nav">
          <button className="btn-prev" data-action="invoke" data-fn="goPrev">← Retour</button>
          <button className="btn-next" data-action="invoke" data-fn="goNext">Continuer →</button>
        </div>
      </div>

      {/* ══════════════════════════════════════
           ÉTAPE 2 — PROJET & MOTIVATIONS
      ══════════════════════════════════════ */}
      <div className="form-step" id="step-2">
        <div className="step-header">
          <div className="step-eyelet"><div className="step-eyelet-line"></div><span className="step-num">Étape 3 sur 5</span></div>
          <h2 className="step-title">Votre <em>projet</em></h2>
          <p className="step-desc">Aidez-nous à mieux vous connaître pour vous orienter vers le parcours le plus adapté à vos besoins et votre niveau.</p>
        </div>

        {/* Niveau études */}
        <div className="form-section">
          <div className="form-section-title">Niveau académique</div>
          <div className="frow cols2">
            <div className="fg"><label>Dernier diplôme obtenu <span className="req">*</span></label>
              <select id="f-diplome">
                <option value="">— Niveau —</option>
                <option>Aucun diplôme</option><option>CFEE / Primaire</option><option>BFEM / Collège</option><option>Baccalauréat</option><option>Licence / Bac+3</option><option>Master / Bac+5</option><option>Doctorat</option>
              </select>
            </div>
            <div className="fg"><label>Année d'obtention</label><input type="number" id="f-annee-diplome" placeholder="2023" min="1990" max="2025" /></div>
          </div>
        </div>

        {/* Niveau arabe/Coran — affiché sauf partenariat */}
        <div className="form-section" id="arab-coran-section">
          <div className="form-section-title">Niveau arabe &amp; Coran</div>
          <div className="frow">
            <div className="fg">
              <label>Niveau en langue arabe</label>
              <div className="level-selector">
                <div className="level-opt" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;arabe-lvl&#x27;"><span className="lo-icon">🌱</span>Débutant</div>
                <div className="level-opt" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;arabe-lvl&#x27;"><span className="lo-icon">📘</span>Notions</div>
                <div className="level-opt" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;arabe-lvl&#x27;"><span className="lo-icon">📗</span>Interméd.</div>
                <div className="level-opt" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;arabe-lvl&#x27;"><span className="lo-icon">⭐</span>Avancé</div>
              </div>
            </div>
          </div>
          <div className="frow">
            <div className="fg">
              <label>Juz mémorisés (sur 30)</label>
              <div className="level-selector daara-taysiroul-hassir-inscription-inl-010">
                <div className="level-opt daara-taysiroul-hassir-inscription-inl-011" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;juz-lvl&#x27;"><span className="lo-icon">0️⃣</span>0</div>
                <div className="level-opt daara-taysiroul-hassir-inscription-inl-011" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;juz-lvl&#x27;"><span className="lo-icon">✨</span>1–5</div>
                <div className="level-opt daara-taysiroul-hassir-inscription-inl-011" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;juz-lvl&#x27;"><span className="lo-icon">📿</span>6–15</div>
                <div className="level-opt daara-taysiroul-hassir-inscription-inl-011" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;juz-lvl&#x27;"><span className="lo-icon">🌙</span>16–25</div>
                <div className="level-opt daara-taysiroul-hassir-inscription-inl-011" data-action="invoke" data-fn="selectOpt" data-args="this,&#x27;juz-lvl&#x27;"><span className="lo-icon">🏆</span>30</div>
              </div>
            </div>
          </div>
        </div>

        {/* Programme visé (conditionnel) */}
        <div className="form-section" id="programme-section">
          <div className="form-section-title" id="prog-section-title">Programme visé</div>
          <div id="prog-choices">
            {/* injecté dynamiquement par JS selon le parcours */}
          </div>
        </div>

        {/* Motivations */}
        <div className="form-section">
          <div className="form-section-title" id="motiv-title">Motivations &amp; compétences</div>
          <div className="frow">
            <div className="fg"><label id="motiv-label">Parlez-nous de votre projet et de vos motivations <span className="req">*</span></label>
              <textarea id="f-motivation" placeholder="Décrivez pourquoi vous souhaitez rejoindre Daara Taysiroul Hassir, votre projet de vie, vos compétences actuelles…"></textarea>
              <span className="helper">Minimum 80 mots. Soyez précis et sincère — nous lisons chaque candidature.</span>
            </div>
          </div>
        </div>

        {/* Source */}
        <div className="form-section">
          <div className="form-section-title">Comment nous avez-vous connus ?</div>
          <div className="check-grid">
            <div className="check-item" data-action="toggle-check-item"><div className="check-box"></div><span className="check-label">Bouche à oreille / famille</span></div>
            <div className="check-item" data-action="toggle-check-item"><div className="check-box"></div><span className="check-label">Réseaux sociaux</span></div>
            <div className="check-item" data-action="toggle-check-item"><div className="check-box"></div><span className="check-label">Mosquée / imam</span></div>
            <div className="check-item" data-action="toggle-check-item"><div className="check-box"></div><span className="check-label">Journée Portes Ouvertes</span></div>
            <div className="check-item" data-action="toggle-check-item"><div className="check-box"></div><span className="check-label">Un alumni de la daara</span></div>
            <div className="check-item" data-action="toggle-check-item"><div className="check-box"></div><span className="check-label">Médias / presse</span></div>
          </div>
        </div>

        <div className="form-nav">
          <button className="btn-prev" data-action="invoke" data-fn="goPrev">← Retour</button>
          <button className="btn-next" data-action="invoke" data-fn="goNext">Continuer →</button>
        </div>
      </div>

      {/* ══════════════════════════════════════
           ÉTAPE 3 — DOCUMENTS
      ══════════════════════════════════════ */}
      <div className="form-step" id="step-3">
        <div className="step-header">
          <div className="step-eyelet"><div className="step-eyelet-line"></div><span className="step-num">Étape 4 sur 5</span></div>
          <h2 className="step-title">Vos <em>documents</em></h2>
          <p className="step-desc">Ces documents nous permettent de valider votre candidature. Tous les formats sont acceptés. Vous pourrez aussi les envoyer par email après soumission.</p>
        </div>

        <div className="form-section">
          <div className="form-section-title">Pièces d'identité</div>
          <div className="upload-zone" data-action="invoke" data-fn="simulUpload" data-args="&#x27;id-upload&#x27;,&#x27;piece-identite&#x27;">
            <span className="upload-icon" id="id-icon">📄</span>
            <div className="upload-text">Pièce d'identité <span className="daara-taysiroul-hassir-inscription-inl-012">(CNI, passeport, extrait de naissance)</span></div>
            <div className="upload-hint">PDF, JPG, PNG — max 5 Mo</div>
          </div>
          <div id="id-upload"></div>
        </div>

        <div className="form-section">
          <div className="form-section-title">Diplômes &amp; relevés de notes</div>
          <div className="upload-zone" data-action="invoke" data-fn="simulUpload" data-args="&#x27;diplome-upload&#x27;,&#x27;diplome-scolaire&#x27;">
            <span className="upload-icon">🎓</span>
            <div className="upload-text">Dernier diplôme ou relevé de notes</div>
            <div className="upload-hint">PDF, JPG, PNG — max 10 Mo</div>
          </div>
          <div id="diplome-upload"></div>
        </div>

        {/* Document Coran — affiché pour daara et elearning */}
        <div className="form-section" id="ijaza-section">
          <div className="form-section-title">Attestation coranique <span className="daara-taysiroul-hassir-inscription-inl-013">(optionnel)</span></div>
          <div className="upload-zone" data-action="invoke" data-fn="simulUpload" data-args="&#x27;coran-upload&#x27;,&#x27;attestation-coran&#x27;">
            <span className="upload-icon">📖</span>
            <div className="upload-text">Attestation de Hifz ou de Tajwid <span className="daara-taysiroul-hassir-inscription-inl-012">(si vous en possédez une)</span></div>
            <div className="upload-hint">Scan ou photo — max 5 Mo</div>
          </div>
          <div id="coran-upload"></div>
        </div>

        {/* Photo */}
        <div className="form-section">
          <div className="form-section-title">Photo de candidature</div>
          <div className="upload-zone" data-action="invoke" data-fn="simulUpload" data-args="&#x27;photo-upload&#x27;,&#x27;photo-identite&#x27;">
            <span className="upload-icon">🤳</span>
            <div className="upload-text">Photo d'identité récente <span className="daara-taysiroul-hassir-inscription-inl-012">(fond uni)</span></div>
            <div className="upload-hint">JPG, PNG — max 2 Mo</div>
          </div>
          <div id="photo-upload"></div>
        </div>

        <div className="daara-taysiroul-hassir-inscription-inl-014">
          <strong className="daara-taysiroul-hassir-inscription-inl-015">Note :</strong> Ces documents sont optionnels à cette étape. Si vous ne les avez pas sous la main, passez à l'étape suivante — notre équipe vous contactera par WhatsApp pour vous guider.
        </div>

        <div className="form-nav">
          <button className="btn-prev" data-action="invoke" data-fn="goPrev">← Retour</button>
          <button className="btn-next" data-action="invoke" data-fn="goNext">Vérifier mon dossier →</button>
        </div>
      </div>

      {/* ══════════════════════════════════════
           ÉTAPE 4 — RÉCAPITULATIF
      ══════════════════════════════════════ */}
      <div className="form-step" id="step-4">
        <div className="step-header">
          <div className="step-eyelet"><div className="step-eyelet-line"></div><span className="step-num">Étape 5 sur 5</span></div>
          <h2 className="step-title">Vérifiez votre <em>dossier</em></h2>
          <p className="step-desc">Relisez les informations avant de soumettre votre candidature. Cliquez sur « Modifier » pour corriger une section.</p>
        </div>

        {/* Badge parcours */}
        <div className="daara-taysiroul-hassir-inscription-inl-016" id="recap-parcours-badge"></div>

        <div className="recap-layout">
          {/* Section identité */}
          <div className="recap-section">
            <div className="recap-section-head">
              <div className="recap-section-title">Identité &amp; coordonnées</div>
              <span className="recap-edit" data-action="invoke" data-fn="goToStep" data-args="1">✏ Modifier</span>
            </div>
            <div className="recap-rows" id="recap-identity">
              <div className="recap-row"><span className="recap-key">Nom complet</span><span className="recap-val" id="rc-nom">—</span></div>
              <div className="recap-row"><span className="recap-key">Date de naissance</span><span className="recap-val" id="rc-dob">—</span></div>
              <div className="recap-row"><span className="recap-key">Nationalité</span><span className="recap-val" id="rc-nat">—</span></div>
              <div className="recap-row"><span className="recap-key">Pays de résidence</span><span className="recap-val" id="rc-pays">—</span></div>
              <div className="recap-row"><span className="recap-key">Email</span><span className="recap-val" id="rc-email">—</span></div>
              <div className="recap-row"><span className="recap-key">WhatsApp</span><span className="recap-val" id="rc-tel">—</span></div>
            </div>
          </div>

          {/* Section projet */}
          <div className="recap-section">
            <div className="recap-section-head">
              <div className="recap-section-title">Projet &amp; niveau</div>
              <span className="recap-edit" data-action="invoke" data-fn="goToStep" data-args="2">✏ Modifier</span>
            </div>
            <div className="recap-rows">
              <div className="recap-row"><span className="recap-key">Dernier diplôme</span><span className="recap-val" id="rc-diplome">—</span></div>
              <div className="recap-row" id="rc-campus-row"><span className="recap-key">Campus souhaité</span><span className="recap-val" id="rc-campus">—</span></div>
              <div className="recap-row"><span className="recap-key">Motivation</span><span className="recap-val daara-taysiroul-hassir-inscription-inl-017" id="rc-motiv">—</span></div>
            </div>
          </div>

          {/* Section documents */}
          <div className="recap-section">
            <div className="recap-section-head">
              <div className="recap-section-title">Documents</div>
              <span className="recap-edit" data-action="invoke" data-fn="goToStep" data-args="3">✏ Modifier</span>
            </div>
            <div className="recap-rows" id="rc-docs">
              <div className="recap-row"><span className="recap-key">Pièce d'identité</span><span className="recap-val" id="rc-doc1">Non fournie</span></div>
              <div className="recap-row"><span className="recap-key">Diplôme</span><span className="recap-val" id="rc-doc2">Non fourni</span></div>
              <div className="recap-row"><span className="recap-key">Photo</span><span className="recap-val" id="rc-doc3">Non fournie</span></div>
            </div>
          </div>
        </div>

        {/* RGPD */}
        <div className="daara-taysiroul-hassir-inscription-inl-018">
          <div className="rgpd-box" id="rgpd-box" data-action="invoke" data-fn="toggleRgpd">
            <div className="rgpd-cb" id="rgpd-cb"></div>
            <div className="rgpd-text">J'accepte que Daara Taysiroul Hassir traite mes données personnelles dans le cadre de ma candidature, conformément à sa <a href="#confidentialite">politique de confidentialité</a>. Mes données ne seront jamais partagées avec des tiers sans mon consentement explicite.</div>
          </div>

          <div className="daara-taysiroul-hassir-inscription-inl-014">
            <strong className="daara-taysiroul-hassir-inscription-inl-015">Prochaines étapes :</strong> Après soumission, vous recevrez un email de confirmation dans les 5 minutes. Notre équipe vous contactera sur WhatsApp sous <strong>48–72h</strong> pour vous informer de la suite. بارك الله فيكم
          </div>
        </div>

        <div className="form-nav">
          <button className="btn-prev" data-action="invoke" data-fn="goPrev">← Retour</button>
          <button className="btn-next" data-action="invoke" data-fn="submitForm" id="submit-btn" disabled>Soumettre ma candidature ✦</button>
        </div>
      </div>

    </div>{/* /form-wrapper */}
  </main>{/* /right-panel */}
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
