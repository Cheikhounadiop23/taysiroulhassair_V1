import re

with open("frontend_legacy/index.html", "r", encoding="utf-8") as f:
    html = f.read()

body_match = re.search(r'<body[^>]*>(.*?)</body>', html, re.DOTALL)
body_content = body_match.group(1) if body_match else html

# Remove script tags
body_content = re.sub(r'<script.*?</script>', '', body_content, flags=re.DOTALL)

# Replace 'href="admin_dossiers.html"' to target a future route, but leave it for now
body_content = body_content.replace('href="admin_dossiers.html"', 'href="/admin"')

# Basic JSX replacements
body_content = body_content.replace('class="', 'className="')
body_content = body_content.replace('<!--', '{/*').replace('-->', '*/}')
body_content = body_content.replace('onclick="', 'onClick="')
body_content = body_content.replace('tabindex="', 'tabIndex="')
body_content = body_content.replace('datetime="', 'dateTime="')

# Self-close elements
void_elements = ['img', 'br', 'hr', 'input']
for tag in void_elements:
    body_content = re.sub(r'(<' + tag + r'[^>]*?)(?<!/)>', r'\1 />', body_content)

js_logic = """
'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  useEffect(() => {
    const nav = document.getElementById('main-nav');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    const handleScroll = () => {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const setMenuState = (isOpen) => {
      if (!hamburger || !navLinks) return;
      hamburger.classList.toggle('open', isOpen);
      navLinks.classList.toggle('mobile-open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    const toggleMenu = () => {
      if (!hamburger) return;
      setMenuState(!hamburger.classList.contains('open'));
    };

    if (hamburger && navLinks) {
      hamburger.addEventListener('click', toggleMenu);
      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuState(false));
      });
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    const counters = document.querySelectorAll('.sb-num[data-target]');
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target') || '0', 10);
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
    }, { threshold: 0.5 });
    counters.forEach((c) => counterObserver.observe(c));

    document.querySelectorAll('.prog-card').forEach((card) => {
      const line = card.querySelector('.prog-line');
      const stripe = card.querySelector('.prog-stripe');
      if (!line) return;
      const color = stripe ? window.getComputedStyle(stripe).backgroundColor : 'var(--gold)';
      line.style.background = color;
      const onEnter = () => { line.style.transform = 'scaleX(1)'; };
      const onLeave = () => { line.style.transform = 'scaleX(0)'; };
      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mouseleave', onLeave);
    });

    const playToggle = document.getElementById('el-play-toggle');
    if (playToggle) {
      const pauseIcon = '\\u23F8';
      const playIcon = '\\u25B6';
      playToggle.addEventListener('click', () => {
        const isPlaying = playToggle.textContent.trim() === pauseIcon;
        const nextIsPlaying = !isPlaying;
        playToggle.textContent = nextIsPlaying ? pauseIcon : playIcon;
      });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      counterObserver.disconnect();
    };
  }, []);

  return (
    <main>
      BODY_CONTENT
    </main>
  );
}
"""

with open("frontend/src/app/page.tsx", "w", encoding="utf-8") as f:
    f.write(js_logic.replace("BODY_CONTENT", body_content))
