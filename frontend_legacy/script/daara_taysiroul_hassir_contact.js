let currentStep = 1;
const totalSteps = 4;
const API_BASE = window.__API_BASE__ || 'https://taysiroul-hassir-backend.onrender.com';

const choiceState = {
  profile: '',
  sujet: '',
  prog: ''
};

function goStep(step) {
  for (let i = 1; i <= totalSteps; i++) {
    const panel = document.getElementById('panel-' + i);
    const header = document.getElementById('step-header-' + i);
    if (panel) {
      panel.style.display = 'none';
      panel.classList.remove('active');
    }
    if (header) header.style.display = 'none';
  }

  const targetPanel = document.getElementById('panel-' + step);
  const targetHeader = document.getElementById('step-header-' + step);
  if (targetPanel) {
    targetPanel.style.display = 'block';
    targetPanel.classList.add('active');
  }
  if (targetHeader) targetHeader.style.display = 'flex';

  document.querySelectorAll('.step-btn').forEach((btn, idx) => {
    btn.classList.remove('active', 'done');
    if (idx + 1 < step) btn.classList.add('done');
    if (idx + 1 === step) btn.classList.add('active');
  });

  const pct = Math.round((step / totalSteps) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressPct').textContent = pct + '%';
  document.getElementById('btnPrev').disabled = step === 1;
  document.getElementById('btnNext').textContent = step === totalSteps ? 'Envoyer ✦' : 'Suivant →';
  document.getElementById('stepIndicator').textContent = 'Etape ' + step + ' / ' + totalSteps;

  currentStep = step;
  if (step === 4) fillRecap();
}

function nextStep() {
  if (currentStep < totalSteps) {
    goStep(currentStep + 1);
  } else {
    submitForm();
  }
}

function prevStep() {
  if (currentStep > 1) goStep(currentStep - 1);
}

function getSelectedChoiceLabel(selector) {
  const selected = document.querySelector(selector + ' .choice-item.selected strong');
  return selected ? selected.textContent.trim() : '—';
}

function clearSubmitError() {
  const err = document.getElementById('contact-submit-error');
  if (err) err.remove();
}

function showSubmitError(message) {
  clearSubmitError();
  const host = document.getElementById('panel-4');
  if (!host) return;

  const box = document.createElement('div');
  box.id = 'contact-submit-error';
  box.style.marginTop = '12px';
  box.style.padding = '10px 12px';
  box.style.border = '1px solid #b44';
  box.style.background = 'rgba(180,68,68,0.08)';
  box.style.color = '#ffd6d6';
  box.style.fontSize = '0.82rem';
  box.textContent = message;
  host.appendChild(box);
}

function buildContactPayload() {
  return {
    profile: choiceState.profile || null,
    subjectChoice: choiceState.sujet || null,
    programChoice: choiceState.prog || null,
    prenom: document.getElementById('f-prenom')?.value?.trim() || '',
    nom: document.getElementById('f-nom')?.value?.trim() || '',
    email: document.getElementById('f-email')?.value?.trim() || '',
    telephone: document.getElementById('f-tel')?.value?.trim() || '',
    villePays: document.getElementById('f-ville')?.value?.trim() || '',
    source: document.getElementById('f-source')?.value || '',
    objet: document.getElementById('f-objet')?.value?.trim() || '',
    message: document.getElementById('f-message')?.value?.trim() || '',
    urgence: document.getElementById('f-urgence')?.value || '',
    contactPrefere: document.getElementById('f-contact-pref')?.value || '',
    campusPrefere: document.getElementById('f-campus')?.value || '',
    rentreeSouhaitee: document.getElementById('f-rentree')?.value || '',
    niveauEtudes: document.getElementById('f-niveau')?.value || '',
    internatSouhaite: document.getElementById('f-internat')?.value || '',
    consent: Boolean(document.getElementById('consent')?.checked),
    submittedAtClient: new Date().toISOString()
  };
}

async function submitForm() {
  const consentBox = document.getElementById('consent');
  if (!consentBox.checked) {
    consentBox.style.outline = '2px solid var(--gold)';
    return;
  }

  clearSubmitError();
  const nextBtn = document.getElementById('btnNext');
  const previousLabel = nextBtn.textContent;
  nextBtn.disabled = true;
  nextBtn.textContent = 'Envoi...';

  try {
    const response = await fetch(API_BASE + '/api/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(buildContactPayload())
    });

    let data = {};
    try {
      data = await response.json();
    } catch (parseError) {
      data = {};
    }

    if (!response.ok) {
      if (data?.detail && Array.isArray(data.detail)) {
        throw new Error("Validation invalide (" + data.detail.map(e => e.msg).join(', ') + ")");
      }
      throw new Error(data?.error?.message || 'Le serveur a refuse la demande.');
    }
    document.getElementById('form-nav').style.display = 'none';
    document.getElementById('step-header-4').style.display = 'none';
    document.getElementById('panel-4').style.display = 'none';

    const success = document.getElementById('form-success');
    success.style.display = 'flex';
    document.getElementById('progressFill').style.width = '100%';
    document.getElementById('progressPct').textContent = '100%';

    if (data.reference) {
      let ref = document.getElementById('contact-success-ref');
      if (!ref) {
        ref = document.createElement('p');
        ref.id = 'contact-success-ref';
        ref.style.marginTop = '14px';
        ref.style.fontSize = '0.8rem';
        ref.style.color = 'var(--tm3)';
        success.appendChild(ref);
      }
      ref.textContent = 'Reference message : ' + data.reference;
    }
  } catch (error) {
    console.error(error);
    showSubmitError('Echec : ' + error.message);
    nextBtn.disabled = false;
    nextBtn.textContent = previousLabel;
  }
}

function fillRecap() {
  const prenom = document.getElementById('f-prenom');
  const nom = document.getElementById('f-nom');
  document.getElementById('recap-nom').textContent =
    ((prenom ? prenom.value : '') + ' ' + (nom ? nom.value : '')).trim() || '—';
  document.getElementById('recap-email').textContent = document.getElementById('f-email')?.value || '—';
  document.getElementById('recap-tel').textContent = document.getElementById('f-tel')?.value || '—';
  document.getElementById('recap-sujet').textContent =
    getSelectedChoiceLabel('#panel-2') + ' · ' + (document.getElementById('f-objet')?.value || '—');
  document.getElementById('recap-prog').textContent =
    getSelectedChoiceLabel('#panel-3') + ' · ' + (document.getElementById('f-campus')?.value || '—');

  const message = document.getElementById('f-message')?.value || '';
  document.getElementById('recap-msg').textContent =
    message.length > 120 ? message.substring(0, 120) + '…' : message || '—';
  document.getElementById('recap-profil').textContent = getSelectedChoiceLabel('#panel-1');
}

function selectChoice(el, type, val) {
  const grid = el.closest('.choice-grid');
  if (grid) {
    grid.querySelectorAll('.choice-item').forEach((item) => item.classList.remove('selected'));
  }
  el.classList.add('selected');

  if (type && Object.prototype.hasOwnProperty.call(choiceState, type)) {
    choiceState[type] = val || '';
  }
}

function toggleFaq(header) {
  const item = header.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach((faq) => faq.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

document.addEventListener('DOMContentLoaded', function () {
  for (let i = 2; i <= totalSteps; i++) {
    const panel = document.getElementById('panel-' + i);
    const header = document.getElementById('step-header-' + i);
    if (panel) panel.style.display = 'none';
    if (header) header.style.display = 'none';
  }
});
