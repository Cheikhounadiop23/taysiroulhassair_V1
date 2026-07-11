/* eslint-disable @typescript-eslint/no-unused-expressions */
// --- État global ---------------------------------------
const state = {
  currentStep: 0,
  parcours: null,
  rgpdChecked: false,
  uploadedDocs: {},
  uploadedFiles: {}
};
var API_BASE = window.__API_BASE__ || 'https://taysiroul-hassir-backend.onrender.com';

const STEPS = 5;
const uploadRules = {
  'piece-identite': { accept: '.pdf,.jpg,.jpeg,.png', maxMb: 5, containerId: 'id-upload', iconId: 'id-icon' },
  'diplome-scolaire': { accept: '.pdf,.jpg,.jpeg,.png', maxMb: 10, containerId: 'diplome-upload' },
  'attestation-coran': { accept: '.pdf,.jpg,.jpeg,.png', maxMb: 5, containerId: 'coran-upload' },
  'photo-identite': { accept: '.jpg,.jpeg,.png', maxMb: 2, containerId: 'photo-upload' }
};

// --- Données par parcours -------------------------------
const parcoursData = {
  daara: {
    color: '#c8a94b',
    glow: 'rgba(200,169,75,0.08)',
    ico: '🕌',
    name: 'Daara Taysiroul Hassir  Présentiel',
    desc: 'Formation sur campus alliant excellence coranique et expertise technologique. Un parcours unique en Afrique de l\'Ouest.',
    quote_ar: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
    quote_fr: '« Celui qui emprunte un chemin pour y chercher un savoir, Allah lui facilite un chemin vers le Paradis »',
    quote_ref: 'Hadith · Muslim',
    stats: [{n:'8',l:'Campus'},{n:'35',l:'Années'},{n:'95%',l:'Emploi'}],
    test_quote: '« Sur ce campus, j\'ai mémorisé 30 juz et obtenu ma licence en développement. Impossible ailleurs. »',
    test_name: 'Ibrahima Sow',
    test_role: 'Lead Développeur · Al-Mubtakir · Promo 2021',
    test_av: '👨‍💻',
    progs: [
      {id:'hifz-info', label:'🎓 Licence Hifz & Informatique'},
      {id:'sci-isl', label:'📚 Licence Sciences Islamiques'},
      {id:'bts-web', label:'💻 BTS Développement Web & Mobile'},
      {id:'geo', label:'🌍 Licence Géomatique & SIG'},
      {id:'master-ia', label:'🤖 Master IA & Éthique Islamique'},
    ]
  },
  elearning: {
    color: '#4ade80',
    glow: 'rgba(74,222,128,0.07)',
    ico: '💻',
    name: 'E-Learning Taysiroul Hassir',
    desc: 'Accédez à 320+ cours depuis n\'importe où dans le monde. Apprenez à votre rythme avec nos meilleurs instructeurs.',
    quote_ar: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
    quote_fr: '« Lis, au nom de ton Seigneur qui a créé »',
    quote_ref: 'Surah Al-Alaq · 96:1',
    stats: [{n:'320+',l:'Cours'},{n:'12k',l:'Apprenants'},{n:'18',l:'Pays'}],
    test_quote: '« Depuis Lyon, j\'apprends l\'arabe classique avec des professeurs d\'Al-Azhar. Aucune frontière ne m\'arrête. »',
    test_name: 'Kenza Benali',
    test_role: 'Étudiante e-learning · Lyon, France',
    test_av: '👩‍💻',
    progs: [
      {id:'tajwid', label:'📖 Cours de Tajwid — Débutant à Avancé'},
      {id:'python', label:'🐍 Python pour l\'IslamTech'},
      {id:'arabe', label:'🗣️ Arabe Classique Intensif'},
      {id:'fiqh-num', label:'⚖️ Fiqh des Muamalat numériques'},
      {id:'ia-eth', label:'🤖 IA & Éthique Islamique'},
      {id:'parc-cert', label:'🎓 Parcours certifiant complet'},
    ]
  },
  asso: {
    color: '#60a5fa',
    glow: 'rgba(96,165,250,0.07)',
    ico: '🤝',
    name: 'Vie Associative',
    desc: 'Rejoignez l\'une de nos 6 associations étudiantes. Développez vos compétences et servez la communauté.',
    quote_ar: 'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا',
    quote_fr: '« Attachez-vous tous ensemble au câble d\'Allah »',
    quote_ref: 'Surah Al-Imran · 3:103',
    stats: [{n:'6',l:'Clubs'},{n:'480',l:'Membres'},{n:'12',l:'Prix'}],
    test_quote: '« Al-Mubtakir m\'a donné un réseau, des compétences et des frères pour la vie. La daara c\'est une famille. »',
    test_name: 'Mariama Keïta',
    test_role: 'VP Projets · Al-Mubtakir · 3ème année',
    test_av: '🧕',
    progs: [
      {id:'mubtakir', label:'💻 Al-Mubtakir — Club Informatique'},
      {id:'halqa', label:'📖 Halqat Taysiroul Hassir — Cercle Coranique'},
      {id:'nafaa', label:'🤝 Nafâa — Service Communautaire'},
      {id:'fasaha', label:'🗣️ Al-Fasaha — Débat & Éloquence'},
      {id:'quwwa', label:'⚽ Al-Quwwa — Sport & Bien-être'},
      {id:'zakhraf', label:'🎨 Zakhraf — Arts Islamiques'},
    ]
  },
  partner: {
    color: '#a78bfa',
    glow: 'rgba(167,139,250,0.07)',
    ico: '🏛️',
    name: 'Partenariat / Institution',
    desc: 'Vous souhaitez collaborer avec Daara Taysiroul Hassir ? Nous accueillons les mosquées, écoles, entreprises et ONG avec des projets communs.',
    quote_ar: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى',
    quote_fr: '« Entraidez-vous dans la piété et la crainte d\'Allah »',
    quote_ref: 'Surah Al-Maida · 5:2',
    stats: [{n:'28',l:'Partenaires'},{n:'8',l:'Pays'},{n:'50+',l:'Accords'}],
    test_quote: '« Notre partenariat avec Daara Taysiroul Hassir a permis à 50 de nos étudiants d\'obtenir des bourses et des stages de qualité. »',
    test_name: 'Dir. Orange Fondation Sénégal',
    test_role: 'Partenaire institutionnel depuis 2022',
    test_av: '🏢',
    progs: [
      {id:'ecole', label:'🏫 École islamique partenaire'},
      {id:'mosquee', label:'🕌 Mosquée / Association islamique'},
      {id:'entreprise', label:'🏢 Entreprise — stages & emplois'},
      {id:'ong', label:'🤝 ONG / Organisation humanitaire'},
      {id:'media', label:'📺 Média & Communication islamique'},
    ]
  }
};

// --- Navigation ---------------------------------------
function goNext() {
  if (state.currentStep < STEPS - 1) {
    goToStep(state.currentStep + 1);
  }
}
function goPrev() {
  if (state.currentStep > 0) {
    goToStep(state.currentStep - 1);
  }
}
function goToStep(n) {
  document.getElementById('step-' + state.currentStep).classList.remove('active');
  state.currentStep = n;
  const nextStep = document.getElementById('step-' + n);
  nextStep.classList.add('active');
  nextStep.style.animation = 'none';
  nextStep.offsetHeight; // reflow
  nextStep.style.animation = '';
  updateProgress();
  updateNavTxt();
  // Scroll haut du formulaire
  document.querySelector('.form-wrapper').scrollIntoView({behavior:'smooth',block:'start'});
}

// --- Barre de progression -----------------------------
function updateProgress() {
  const steps = document.querySelectorAll('.lp-prog-step');
  steps.forEach((s, i) => {
    s.classList.remove('done', 'active');
    if (i < state.currentStep) s.classList.add('done');
    else if (i === state.currentStep) s.classList.add('active');
  });
  const pct = (state.currentStep / (STEPS - 1)) * 90 + 10;
  document.getElementById('prog-bar').style.width = pct + '%';
}

function updateNavTxt() { const el = document.getElementById('nav-step-txt'); if (el) { el.textContent = 'Etape ' + (state.currentStep + 1) + ' sur ' + STEPS; } }

// --- Sélection parcours -------------------------------
function selectParcours(key, el) {
  document.querySelectorAll('.parcours-choice').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  state.parcours = key;
  document.getElementById('btn-next-0').disabled = false;
  updateLeftPanel(key);
  updateConditionalFields(key);
  updateProgrammeChoices(key);
}

function updateLeftPanel(key) {
  const d = parcoursData[key];
  const c = d.color;

  // Couleur glow
  document.getElementById('lp-glow').style.background =
    'radial-gradient(ellipse,' + d.glow + ',transparent 65%)';

  // Quote
  document.getElementById('lp-quote-ar').textContent = d.quote_ar;
  document.getElementById('lp-quote-fr').textContent = d.quote_fr;
  document.getElementById('lp-quote-ref').textContent = d.quote_ref;

  // Parcours card
  document.getElementById('lp-ico').textContent = d.ico;
  document.getElementById('lp-parcours-name').textContent = d.name;
  document.getElementById('lp-parcours-desc').textContent = d.desc;
  const card = document.getElementById('lp-parcours-card');
  card.style.borderColor = 'rgba(' + hexToRgb(c) + ',0.3)';
  card.querySelector('::before');
  card.style.setProperty('--before-bg', c);

  // Ligne de couleur en haut de la card
  card.style.background = 'rgba(' + hexToRgb(c) + ',0.04)';

  // Stats
  d.stats.forEach((s, i) => {
    document.getElementById('lp-s' + (i+1)).textContent = s.n;
    document.getElementById('lp-s' + (i+1)).style.color = c;
    document.getElementById('lp-l' + (i+1)).textContent = s.l;
  });

  // Témoignage
  document.getElementById('lp-test-quote').textContent = d.test_quote;
  document.getElementById('lp-test-quote').style.borderColor = c;
  document.getElementById('lp-test-av').textContent = d.test_av;
  document.getElementById('lp-test-av').style.borderColor = 'rgba(' + hexToRgb(c) + ',0.3)';
  document.getElementById('lp-test-av').style.background = 'rgba(' + hexToRgb(c) + ',0.08)';
  document.getElementById('lp-test-name').textContent = d.test_name;
  document.getElementById('lp-test-role').textContent = d.test_role;

  // Prog bar color
  document.getElementById('prog-bar').style.background =
    'linear-gradient(90deg,' + c + ',' + lighten(c) + ')';

  // Styles choix parcours
  document.querySelectorAll('.parcours-choice').forEach(pc => {
    const pk = pc.dataset.p;
    const pc_c = parcoursData[pk].color;
    pc.style.setProperty('--choice-color', pc_c);
  });
  // Ligne top card sélectionnée
  document.querySelectorAll('.parcours-choice::before');
}

// --- Champs conditionnels -----------------------------
function updateConditionalFields(key) {
  // Section campus  uniquement daara présentiel
  document.getElementById('campus-section').style.display =
    key === 'daara' ? 'block' : 'none';

  // Section arabe/Coran  sauf partner
  document.getElementById('arab-coran-section').style.display =
    key === 'partner' ? 'none' : 'block';

  // Section ijaza doc  sauf partner et asso
  document.getElementById('ijaza-section').style.display =
    (key === 'daara' || key === 'elearning') ? 'block' : 'none';

  // Titres adaptatifs
  if (key === 'partner') {
    document.getElementById('motiv-label').innerHTML =
      'Décrivez votre organisation et le type de partenariat souhaité <span class="req">*</span>';
    document.getElementById('motiv-title').querySelector('[id]');
  } else if (key === 'asso') {
    document.getElementById('motiv-label').innerHTML =
      'Parlez-nous de vous et de ce que vous souhaitez apporter au club <span class="req">*</span>';
  } else {
    document.getElementById('motiv-label').innerHTML =
      'Parlez-nous de votre projet et de vos motivations <span class="req">*</span>';
  }
}

// --- Programmes dynamiques ----------------------------
function updateProgrammeChoices(key) {
  const d = parcoursData[key];
  const c = d.color;
  const container = document.getElementById('prog-choices');
  const sectionTitle = document.getElementById('prog-section-title');

  const titles = {
    daara: 'Programme visé',
    elearning: 'Parcours ou cours principal visé',
    asso: 'Association souhaitée',
    partner: 'Type de partenariat'
  };
  sectionTitle.textContent = titles[key];

  container.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'check-grid';
  const isRadioLike = key === 'daara' || key === 'asso';
  grid.setAttribute('role', isRadioLike ? 'radiogroup' : 'group');

  d.progs.forEach(prog => {
    const item = document.createElement('div');
    item.className = 'check-item';
    item.innerHTML = `<div class="check-box"></div><span class="check-label">${prog.label}</span>`;
    item.dataset.progId = prog.id;
    item.dataset.progLabel = prog.label;
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', isRadioLike ? 'radio' : 'checkbox');
    item.setAttribute('aria-checked', 'false');

    const setItemCheckedState = (node, checked) => {
      const checkBox = node.querySelector('.check-box');
      node.classList.toggle('checked', checked);
      node.setAttribute('aria-checked', checked ? 'true' : 'false');
      checkBox.textContent = checked ? '?' : '';
      checkBox.style.borderColor = checked ? c : '';
      checkBox.style.color = checked ? c : '';
    };

    const activateItem = () => {
      // For radio-like parcours, keep a single active choice.
      if (isRadioLike) {
        grid.querySelectorAll('.check-item').forEach(i => setItemCheckedState(i, false));
        setItemCheckedState(item, true);
        return;
      }
      setItemCheckedState(item, !item.classList.contains('checked'));
    };

    item.addEventListener('click', activateItem);
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activateItem();
      }
    });
    grid.appendChild(item);
  });
  container.appendChild(grid);
}

// --- Récapitulatif ------------------------------------
function populateRecap() {
  const prenom = document.getElementById('f-prenom').value;
  const nom = document.getElementById('f-nom').value;
  document.getElementById('rc-nom').textContent = (prenom + ' ' + nom).trim() || '';
  document.getElementById('rc-dob').textContent = document.getElementById('f-dob').value || '';
  document.getElementById('rc-nat').textContent = document.getElementById('f-nationalite').value || '';
  document.getElementById('rc-pays').textContent = document.getElementById('f-pays').value || '';
  document.getElementById('rc-email').textContent = document.getElementById('f-email').value || '';
  document.getElementById('rc-tel').textContent = document.getElementById('f-tel').value || '';
  document.getElementById('rc-diplome').textContent = document.getElementById('f-diplome').value || '';

  const campus = document.getElementById('f-campus').value;
  const campusRow = document.getElementById('rc-campus-row');
  if (state.parcours === 'daara' && campus) {
    campusRow.style.display = 'flex';
    document.getElementById('rc-campus').textContent = campus;
  } else {
    campusRow.style.display = 'none';
  }

  const motiv = document.getElementById('f-motivation').value;
  document.getElementById('rc-motiv').textContent = motiv ? (motiv.substring(0, 120) + (motiv.length > 120 ? '' : '')) : '';

  // Documents
  ['rc-doc1','rc-doc2','rc-doc3'].forEach(id => {
    const el = document.getElementById(id);
    if (el.textContent.includes('?')) return;
  });
  document.getElementById('rc-doc1').textContent = state.uploadedDocs['piece-identite'] ? '✓ ' + state.uploadedDocs['piece-identite'] : 'Non fournie  à envoyer par email';
  document.getElementById('rc-doc2').textContent = state.uploadedDocs['diplome-scolaire'] ? '✓ ' + state.uploadedDocs['diplome-scolaire'] : 'Non fourni  à envoyer par email';
  document.getElementById('rc-doc3').textContent = state.uploadedDocs['photo-identite'] ? '✓ ' + state.uploadedDocs['photo-identite'] : 'Non fournie  à envoyer par email';

  // Badge parcours
  if (state.parcours) {
    const d = parcoursData[state.parcours];
    document.getElementById('recap-parcours-badge').innerHTML = `
      <div class="recap-parcours-badge" style="color:${d.color};border-color:${d.color}40">
        <span>${d.ico}</span> ${d.name}
      </div>`;
  }
}

// Override goNext pour récap
const _goNext = goNext;
window.goNext = function() {
  if (state.currentStep === 3) {
    populateRecap();
  }
  _goNext();
};

// --- RGPD ---------------------------------------------
function toggleRgpd() {
  const box = document.getElementById('rgpd-box');
  const cb = document.getElementById('rgpd-cb');
  state.rgpdChecked = !state.rgpdChecked;
  box.classList.toggle('checked', state.rgpdChecked);
  cb.textContent = state.rgpdChecked ? '?' : '';
  document.getElementById('submit-btn').disabled = !state.rgpdChecked;
}

// --- Soumission ---------------------------------------
function getInputValue(id) {
  const el = document.getElementById(id);
  if (!el) return '';
  return (el.value || '').trim();
}

function collectSelectedProgrammes() {
  return Array.from(document.querySelectorAll('#prog-choices .check-item.checked')).map((item) => {
    const label = item.querySelector('.check-label')?.textContent?.trim() || '';
    return {
      id: item.dataset.progId || '',
      label: label
    };
  });
}

function collectSourceSelections() {
  const sourceContainer = document.querySelector('#step-2 .form-section:last-of-type .check-grid');
  if (!sourceContainer) return [];
  return Array.from(sourceContainer.querySelectorAll('.check-item.checked'))
    .map((item) => item.querySelector('.check-label')?.textContent?.trim() || '')
    .filter(Boolean);
}

function collectLevelSelections() {
  const levels = {};
  document.querySelectorAll('.level-selector').forEach((selector, idx) => {
    const selected = selector.querySelector('.level-opt.sel');
    if (!selected) return;

    const keyFromGroup = selector.dataset.group;
    const keyFromLabel =
      selector.closest('.fg')?.querySelector('label')?.textContent?.replace('*', '').trim() || '';
    const key = (keyFromGroup || keyFromLabel || ('level_' + idx)).toLowerCase();
    levels[key] = selected.textContent.replace(/\s+/g, ' ').trim();
  });
  return levels;
}

function buildApplicationPayload() {
  return {
    parcours: state.parcours || '',
    prenom: getInputValue('f-prenom'),
    nom: getInputValue('f-nom'),
    dateNaissance: getInputValue('f-dob'),
    genre: getInputValue('f-genre'),
    nationalite: getInputValue('f-nationalite'),
    paysResidence: getInputValue('f-pays'),
    email: getInputValue('f-email'),
    telephone: getInputValue('f-tel'),
    telephoneParent: getInputValue('f-tel-parent'),
    campus: getInputValue('f-campus'),
    diplome: getInputValue('f-diplome'),
    anneeDiplome: getInputValue('f-annee-diplome'),
    motivation: getInputValue('f-motivation'),
    programmesSelectionnes: collectSelectedProgrammes(),
    niveauxSelectionnes: collectLevelSelections(),
    sources: collectSourceSelections(),
    uploadedDocs: { ...state.uploadedDocs },
    rgpdChecked: state.rgpdChecked,
    submittedAtClient: new Date().toISOString()
  };
}

function buildApplicationFormData() {
  const payload = buildApplicationPayload();
  const formData = new FormData();

  formData.append('parcours', payload.parcours);
  formData.append('prenom', payload.prenom);
  formData.append('nom', payload.nom);
  formData.append('dateNaissance', payload.dateNaissance);
  formData.append('genre', payload.genre);
  formData.append('nationalite', payload.nationalite);
  formData.append('paysResidence', payload.paysResidence);
  formData.append('email', payload.email);
  formData.append('telephone', payload.telephone);
  formData.append('telephoneParent', payload.telephoneParent);
  formData.append('campus', payload.campus);
  formData.append('diplome', payload.diplome);
  formData.append('anneeDiplome', payload.anneeDiplome);
  formData.append('motivation', payload.motivation);
  formData.append('rgpdChecked', String(payload.rgpdChecked));
  formData.append('submittedAtClient', payload.submittedAtClient);
  formData.append('programmesSelectionnes', JSON.stringify(payload.programmesSelectionnes || []));
  formData.append('niveauxSelectionnes', JSON.stringify(payload.niveauxSelectionnes || {}));
  formData.append('sources', JSON.stringify(payload.sources || []));
  formData.append('uploadedDocs', JSON.stringify(payload.uploadedDocs || {}));

  Object.entries(state.uploadedFiles).forEach(([docKey, file]) => {
    if (!file) return;
    formData.append('file_' + docKey, file, file.name);
  });

  return formData;
}

function clearSubmitError() {
  const err = document.getElementById('inscription-submit-error');
  if (err) err.remove();
}

function showSubmitError(message) {
  clearSubmitError();
  const nav = document.querySelector('#step-4 .form-nav');
  if (!nav) return;

  const box = document.createElement('div');
  box.id = 'inscription-submit-error';
  box.style.marginTop = '12px';
  box.style.padding = '10px 12px';
  box.style.border = '1px solid #b44';
  box.style.background = 'rgba(180,68,68,0.08)';
  box.style.color = '#ffd6d6';
  box.style.fontSize = '0.82rem';
  box.textContent = message;
  nav.parentNode.insertBefore(box, nav);
}

async function submitForm() {
  if (!state.rgpdChecked) return;

  clearSubmitError();
  const submitBtn = document.getElementById('submit-btn');
  const defaultLabel = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Envoi en cours...';

  try {
    const response = await fetch(API_BASE + '/api/applications', {
      method: 'POST',
      body: buildApplicationFormData()
    });

    let data = {};
    try {
      data = await response.json();
    } catch (parseError) {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data?.error?.message || 'Le serveur a refuse la demande.');
    }

    const layout = document.getElementById('main-layout');
    layout.style.display = 'none';
    const success = document.getElementById('success-screen');
    success.classList.add('active');

    const prenom = document.getElementById('f-prenom').value || 'Candidat';
    const email = document.getElementById('f-email').value || '';
    const parcours = parcoursData[state.parcours] || {};
    const reference = data.reference || ('DAN-' + new Date().getFullYear() + '-0000');

    document.getElementById('success-desc').innerHTML =
      `Mashallah <strong>${prenom}</strong> ! Votre candidature pour le parcours <strong>${parcours.name || ''}</strong> a été reçue. Un email de confirmation a été envoyé à <strong>${email}</strong>. Notre ééquipe vous contactera sur WhatsApp sous <strong>4872h</strong> pour la suite. بارك الله فيكم`;
    document.getElementById('success-ref').textContent = 'Référence dossier : ' + reference;
    window.scrollTo({top:0,behavior:'smooth'});
  } catch (error) {
    showSubmitError('Echec de l envoi. Verifiez la connexion backend puis reessayez.');
    submitBtn.disabled = !state.rgpdChecked;
    submitBtn.textContent = defaultLabel;
  }
}

// --- Upload fichiers -----------------------------------
function simulUpload(containerId, docKey) {
  const rule = uploadRules[docKey] || {};
  const inputId = 'upload-input-' + docKey;
  let input = document.getElementById(inputId);

  if (!input) {
    input = document.createElement('input');
    input.type = 'file';
    input.id = inputId;
    input.accept = rule.accept || '.pdf,.jpg,.jpeg,.png';
    input.style.display = 'none';
    input.addEventListener('change', () => {
      const file = input.files && input.files[0] ? input.files[0] : null;
      if (!file) return;

      if (rule.maxMb && file.size > rule.maxMb * 1024 * 1024) {
        const cTooLarge = document.getElementById(rule.containerId || containerId);
        if (cTooLarge) {
          cTooLarge.innerHTML = `<div class="upload-badge" style="border-color:#b44;background:rgba(180,68,68,0.08);color:#ffd6d6">Fichier trop volumineux (max ${rule.maxMb} Mo)</div>`;
        }
        return;
      }

      state.uploadedFiles[docKey] = file;
      state.uploadedDocs[docKey] = file.name;

      const c = document.getElementById(rule.containerId || containerId);
      if (c) {
        const mb = (file.size / (1024 * 1024)).toFixed(2);
        c.innerHTML = `<div class="upload-badge">? ${file.name} · ${mb} Mo</div>`;
      }
      if (rule.iconId) {
        const icon = document.getElementById(rule.iconId);
        if (icon) icon.textContent = '✓';
      }
    });
    document.body.appendChild(input);
  }

  input.value = '';
  input.click();
}

// --- Sélecteurs visuels (level, options) -------------
function selectOpt(el, group) {
  const selector = el.closest('.level-selector');
  if (!selector) return;
  selector.dataset.group = group || '';
  selector.querySelectorAll('.level-opt').forEach(o => o.classList.remove('sel'));
  el.classList.add('sel');
}

// --- Validation basique -------------------------------
function validateField(input) {
  if (input.value.trim().length > 1) {
    input.classList.add('valid');
    input.classList.remove('error');
  } else {
    input.classList.remove('valid');
  }
}
function validateEmail(input) {
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
  input.classList.toggle('valid', ok);
  input.classList.toggle('error', input.value.length > 3 && !ok);
}

// --- Utilitaires couleur ------------------------------
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return r+','+g+','+b;
}
function lighten(hex) {
  // Retourner une version plus claire
  const map = {'#c8a94b':'#f2dfa3','#4ade80':'#86efac','#60a5fa':'#93c5fd','#a78bfa':'#c4b5fd'};
  return map[hex] || hex;
}

// --- Style dynamic des cartes parcours ---------------
document.querySelectorAll('.parcours-choice').forEach(pc => {
  const key = pc.dataset.p;
  const c = parcoursData[key].color;
  pc.addEventListener('mouseenter', () => {
    pc.style.borderColor = 'rgba(' + hexToRgb(c) + ',0.5)';
  });
  pc.addEventListener('mouseleave', () => {
    if (!pc.classList.contains('selected'))
      pc.style.borderColor = '';
  });
  // Ligne top
  const before = document.createElement('div');
  before.style.cssText = `position:absolute;top:0;left:0;right:0;height:2px;background:${c};transform:scaleX(0);transform-origin:left;transition:transform 0.3s;`;
  before.className = 'pc-top-line';
  pc.appendChild(before);
  pc.addEventListener('mouseenter', () => before.style.transform = 'scaleX(1)');
  pc.addEventListener('mouseleave', () => { if(!pc.classList.contains('selected')) before.style.transform = 'scaleX(0)'; });
});

