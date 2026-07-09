const API_BASE = window.__API_BASE__ || 'https://taysiroul-hassir-backend.onrender.com';

// Accordion associations
function toggleAssoc(card) {
  if (event && event.target.closest('.assoc-join-btn')) return;
  const isOpen = card.classList.contains('open');
  document.querySelectorAll('.assoc-card').forEach((item) => item.classList.remove('open'));
  if (!isOpen) {
    card.classList.add('open');
    setTimeout(() => card.scrollIntoView({behavior:'smooth',block:'nearest'}), 100);
  }
}

// Depuis les boutons rejoindre
function openJoin(clubName, evt) {
  if (evt) evt.stopPropagation();
  document.querySelectorAll('.club-choice').forEach((choice) => {
    choice.classList.remove('selected');
    const name = choice.querySelector('.cc-name')?.textContent;
    if (name && clubName.includes(name.split(' ')[0])) {
      choice.classList.add('selected');
      document.getElementById('selected-club-name').textContent = name;
    }
  });
  document.getElementById('join').scrollIntoView({behavior:'smooth'});
}

// Selecteur club dans le formulaire
function selectClub(el, clubName) {
  document.querySelectorAll('.club-choice').forEach((choice) => choice.classList.remove('selected'));
  el.classList.add('selected');
  const name = el.querySelector('.cc-name')?.textContent || clubName;
  document.getElementById('selected-club-name').textContent = name;
}

function getSelectedClub() {
  const selected = document.querySelector('.club-choice.selected .cc-name');
  return selected ? selected.textContent.trim() : '';
}

function getJoinMotivations() {
  return Array.from(document.querySelectorAll('#join-motivations .mc-item.sel'))
    .map((item) => item.textContent.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

function setJoinError(message) {
  let node = document.getElementById('join-submit-error');
  if (!node) {
    node = document.createElement('div');
    node.id = 'join-submit-error';
    node.style.marginTop = '10px';
    node.style.padding = '10px 12px';
    node.style.border = '1px solid #b44';
    node.style.background = 'rgba(180,68,68,0.08)';
    node.style.color = '#ffd6d6';
    node.style.fontSize = '0.82rem';
    const footer = document.getElementById('join-form-footer');
    if (footer) footer.insertBefore(node, footer.firstChild);
  }
  node.textContent = message;
}

function clearJoinError() {
  const node = document.getElementById('join-submit-error');
  if (node) node.remove();
}

function buildJoinPayload() {
  return {
    club: getSelectedClub() || document.getElementById('selected-club-name')?.textContent?.trim() || '',
    prenom: document.getElementById('join-firstname')?.value?.trim() || '',
    nom: document.getElementById('join-lastname')?.value?.trim() || '',
    email: document.getElementById('join-email')?.value?.trim() || '',
    whatsapp: document.getElementById('join-whatsapp')?.value?.trim() || '',
    anneeEtudes: document.getElementById('join-year')?.value || '',
    campus: document.getElementById('join-campus')?.value || '',
    motivations: getJoinMotivations(),
    competences: document.getElementById('join-skills')?.value?.trim() || '',
    submittedAtClient: new Date().toISOString()
  };
}

// Soumission du formulaire d'adhesion
async function submitJoin() {
  clearJoinError();
  const submitBtn = document.getElementById('join-submit-btn');
  if (!submitBtn) return;

  const payload = buildJoinPayload();
  submitBtn.disabled = true;
  const previousLabel = submitBtn.textContent;
  submitBtn.textContent = 'Envoi...';

  try {
    const response = await fetch(API_BASE + '/api/club-joins', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    let data = {};
    try {
      data = await response.json();
    } catch (parseError) {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data?.error?.message || 'Echec de la soumission.');
    }

    document.getElementById('join-form-body').style.display = 'none';
    document.getElementById('join-form-footer').style.display = 'none';
    const success = document.getElementById('join-success');
    success.style.display = 'flex';

    const desc = success.querySelector('.join-success-desc');
    if (desc) {
      desc.innerHTML =
        "Votre demande d'adhesion a ete recue. Reference: <strong>" +
        data.reference +
        "</strong>. Le bureau de l'association vous contactera sur WhatsApp dans les <strong>48 heures</strong>.";
    }
  } catch (error) {
    setJoinError('Echec de l envoi. Verifiez la connexion backend puis reessayez.');
    submitBtn.disabled = false;
    submitBtn.textContent = previousLabel;
  }
}

// Navigation clubs (smooth)
document.querySelectorAll('.club-nav-btn').forEach((btn) => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.club-nav-btn').forEach((item) => item.classList.remove('active'));
    this.classList.add('active');
    const target = this.getAttribute('href');
    const card = document.querySelector(target);
    if (card) {
      document.querySelectorAll('.assoc-card').forEach((item) => item.classList.remove('open'));
      card.classList.add('open');
    }
  });
});

// Compteur anime
function animateCounter(el, target, duration) {
  let start = 0;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = String(target);
      clearInterval(timer);
    } else {
      el.textContent = String(start);
    }
  }, 16);
}

setTimeout(() => {
  animateCounter(document.getElementById('c-membres'), 480, 1200);
}, 600);
