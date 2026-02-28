// ─── NAV scroll effect ─────────────────────────────────
const nav = document.getElementById('main-nav');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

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
