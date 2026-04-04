// ─── NAV scroll effect ─────────────────────────────────
const nav = document.getElementById('main-nav');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const API_BASE = window.__API_BASE__ || 'https://taysiroul-hassir-backend.onrender.com';

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, {passive:true});

// ─── Menu hamburger ────────────────────────────────────
function setMenuState(isOpen) {
  if (!hamburger || !navLinks) return;
  hamburger.classList.toggle('open', isOpen);
  navLinks.classList.toggle('mobile-open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function toggleMenu() {
  if (!hamburger) return;
  setMenuState(!hamburger.classList.contains('open'));
}

if (hamburger && navLinks) {
  hamburger.addEventListener('click', toggleMenu);

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('click', (event) => {
    if (nav && !nav.contains(event.target)) {
      setMenuState(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMenuState(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      setMenuState(false);
    }
  });
}

// ─── Scroll reveal ─────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.12});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// ─── Accordion panels
function showPanel(idx, el) {
  document.querySelectorAll('.accordion-panel').forEach(p => p.classList.remove('visible'));
  document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('active'));
  document.getElementById('panel-' + idx).classList.add('visible');
  el.classList.add('active');
}

// ─── Filter tabs
function filterTab(el, cat) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function setProgrammesPreMessage(message, isError) {
  const note = document.getElementById('programmes-pre-note');
  if (!note) return;
  note.textContent = message;
  note.style.color = isError ? '#ffb3b3' : '';
}

function readProgrammesPrePayload() {
  return {
    sourcePage: 'programmes',
    fullName: document.getElementById('programmes-pre-fullname')?.value?.trim() || '',
    email: document.getElementById('programmes-pre-email')?.value?.trim() || '',
    telephone: document.getElementById('programmes-pre-phone')?.value?.trim() || '',
    programme: document.getElementById('programmes-pre-program')?.value || '',
    niveauEtudes: document.getElementById('programmes-pre-level')?.value || '',
    campus: document.getElementById('programmes-pre-campus')?.value || '',
    submittedAtClient: new Date().toISOString()
  };
}

async function submitProgrammesPreinscription(event) {
  if (event) event.preventDefault();

  const btn = document.getElementById('programmes-pre-submit');
  if (!btn) return;

  const payload = readProgrammesPrePayload();
  btn.disabled = true;
  const oldLabel = btn.textContent;
  btn.textContent = 'Envoi...';
  setProgrammesPreMessage('Envoi en cours...', false);

  try {
    const response = await fetch(API_BASE + '/api/pre-registrations', {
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

    setProgrammesPreMessage(
      'Pre-inscription envoyee avec succes. Reference: ' + data.reference + ' (reponse sous 72h).',
      false
    );
    btn.textContent = 'Envoye';
  } catch (error) {
    setProgrammesPreMessage('Echec de l envoi. Verifiez la connexion backend puis reessayez.', true);
    btn.disabled = false;
    btn.textContent = oldLabel;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('programmes-pre-submit');
  if (!btn) return;
  btn.addEventListener('click', submitProgrammesPreinscription);
});
