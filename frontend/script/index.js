const nav = document.getElementById('main-nav');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (nav) {
  window.addEventListener(
    'scroll',
    () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    },
    { passive: true }
  );
}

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

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.querySelectorAll('.prog-card').forEach((card) => {
  const line = card.querySelector('.prog-line');
  const stripe = card.querySelector('.prog-stripe');
  if (!line) return;
  const color = stripe ? stripe.style.background : 'var(--gold)';
  line.style.background = color;
  card.addEventListener('mouseenter', () => {
    line.style.transform = 'scaleX(1)';
  });
  card.addEventListener('mouseleave', () => {
    line.style.transform = 'scaleX(0)';
  });
});

const counters = document.querySelectorAll('.sb-num[data-target]');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = target.toLocaleString('fr-FR');
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current).toLocaleString('fr-FR');
          }
        }, 16);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach((c) => counterObserver.observe(c));

const playToggle = document.getElementById('el-play-toggle');
if (playToggle) {
  const pauseIcon = '\u23F8';
  const playIcon = '\u25B6';

  playToggle.addEventListener('click', () => {
    const isPlaying = playToggle.textContent.trim() === pauseIcon;
    const nextIsPlaying = !isPlaying;
    playToggle.textContent = nextIsPlaying ? pauseIcon : playIcon;
    playToggle.setAttribute('aria-pressed', nextIsPlaying ? 'true' : 'false');
    playToggle.setAttribute(
      'aria-label',
      nextIsPlaying
        ? 'Mettre en pause la video de demonstration'
        : 'Lire la video de demonstration'
    );
  });
}
