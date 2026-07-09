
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

    const setMenuState = (isOpen: boolean) => {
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
      const line = card.querySelector('.prog-line') as HTMLElement;
      const stripe = card.querySelector('.prog-stripe') as HTMLElement;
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
      const pauseIcon = '\u23F8';
      const playIcon = '\u25B6';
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
      
  <div className="geo-bg"></div>

  {/* ─── NAV ─── */}
  <nav id="main-nav">
    <a href="index.html" className="nav-logo">
      <div className="logo-circle">
        <img src="Fichier 5.svg" alt="Logo de Daara Taysiroul Hassir" width="45" height="45" decoding="async"
          loading="eager" fetchPriority="high" />
      </div>
      <div className="logo-text">
        <span className="logo-ar">دار تيسير العسير</span>
        <span className="logo-en">DAARA TAYSIROUL HASSIR</span>
      </div>
    </a>
    <ul className="nav-links" id="nav-links">
      <li><a href="index.html" className="active">Accueil</a></li>
      <li><a href="daara_taysiroul_hassir_programmes.html">Programmes</a></li>
      <li><a href="daara_taysiroul_hassir_mission.html">Mission</a></li>
      <li><a href="daara_taysiroul_hassir_daara.html">Daara</a></li>
      <li><a href="daara_taysiroul_hassir_elearning.html">E-learning</a></li>
      <li><a href="daara_taysiroul_hassir_bibliotheque.html">Bibliothèque</a></li>
      <li><a href="daara_taysiroul_hassir_vie_associative.html">Vie associative</a></li>
      <li><a href="daara_taysiroul_hassir_actualites.html">Actualités</a></li>
      <li><a href="daara_taysiroul_hassir_contact.html">Contact</a></li>
    </ul>
    <a href="daara_taysiroul_hassir_inscription.html" className="nav-cta">Inscription</a>
    <button className="hamburger" id="hamburger" type="button" aria-label="Ouvrir le menu principal"
      aria-controls="nav-links" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>


  {/* ═══ HERO ═══ */}
  <section className="hero">
    <div className="hero-bg"></div>

    <div className="hero-left">
      <div className="hero-badge">
        <span className="hero-badge-dot"></span>
        Dakar, Sénégal · 8 campus · Fondée en 2004
      </div>
      <div className="hero-ar">دار تيسير العسير</div>
      <span className="hero-ar-small">نُورٌ عَلَى نُور — Lumière sur Lumière</span>
      <h1 className="hero-h1">
        L'excellence islamique<br />
        au service de l'<strong>Afrique numérique</strong>.<br />
        <em>Sciences, Foi, Technologie.</em>
      </h1>
      <p className="hero-desc">Daara Taysiroul Hassir forme les ingénieurs, juristes et leaders de demain dans une tradition
        islamique vivante, ancrée à Dakar depuis 2004. 3 200 étudiants. 18 pays. Un seul objectif : l'excellence au
        service d'Allah.</p>
      <div className="hero-btns">
        <a href="daara_taysiroul_hassir_inscription.html" className="btn-gold">S'inscrire — Session 2025</a>
        <a href="daara_taysiroul_hassir_programmes.html" className="btn-out">Découvrir les programmes</a>
      </div>
      <div className="hero-scroll">
        <div className="hero-scroll-line"></div>
        Défiler pour explorer
      </div>
    </div>

    <div className="hero-right">
      <div className="hero-visual">
        <div className="hero-ring"></div>
        <div className="hero-ring"></div>

        <div className="hero-lantern">
          <div className="hl-outer"></div>
          <div className="hl-inner"></div>
          <div className="hl-glow"></div>
          <div className="hl-content">
            <span className="hl-mosque">🕌</span>
            <div className="hl-title-ar">دار تيسير العسير</div>
            <div className="hl-separator"></div>
            <div className="hl-tagline-fr">Lumière sur Lumière<br />Science · Foi · Excellence</div>
            <div className="hl-year">Dakar · Sénégal · 2004</div>
          </div>
        </div>

        <div className="hero-stat-float"><span className="hsf-n">3 200</span><span className="hsf-l">Étudiants actifs</span></div>
        <div className="hero-stat-float"><span className="hsf-n">95%</span><span className="hsf-l">Insertion pro</span></div>
        <div className="hero-stat-float"><span className="hsf-n">18</span><span className="hsf-l">Pays représentés</span></div>
        <div className="hero-stat-float"><span className="hsf-n">2004</span><span className="hsf-l">Fondée</span></div>
      </div>
    </div>
  </section>

  {/* ═══ BANDEAU CHIFFRES ═══ */}
  <div className="stats-band">
    <div className="stats-row">
      <div className="stat-block reveal"><span className="sb-num" data-target="3200">3 200</span><span className="sb-lbl">Étudiants
          actifs</span><span className="sb-ar">طُلَّاب</span></div>
      <div className="stat-block reveal reveal-delay-1"><span className="sb-num">8</span><span className="sb-lbl">Campus à
          Dakar</span><span className="sb-ar">حَرَم</span></div>
      <div className="stat-block reveal reveal-delay-2"><span className="sb-num">48</span><span className="sb-lbl">Enseignants
          experts</span><span className="sb-ar">أَسَاتِذَة</span></div>
      <div className="stat-block reveal reveal-delay-3"><span className="sb-num">95%</span><span className="sb-lbl">Insertion
          professionnelle</span><span className="sb-ar">تَوظِيف</span></div>
      <div className="stat-block reveal reveal-delay-4"><span className="sb-num">18</span><span
          className="sb-lbl">Nationalités</span><span className="sb-ar">جِنسِيَّات</span></div>
    </div>
  </div>

  <div className="divider"></div>

  {/* ═══ IDENTITÉ ═══ */}
  <section className="sec identity-section">
    <div className="inner identity-grid">
      <div className="identity-left reveal">
        <div className="identity-quote">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</div>
        <div className="identity-quote-tr">« Lis, au nom de ton Seigneur qui a créé »</div>
        <div className="identity-quote-ref">Surah Al-Alaq · 96:1 · Première révélation</div>
        <div>
          <div className="eyelet">
            <div className="el-l"></div><span className="el-t">Notre raison d'être</span>
          </div>
          <h2 className="s-title">Former des <em>bâtisseurs</em><br />pas seulement des diplômés</h2>
          <p className="s-desc">Depuis 2004, Daara Taysiroul Hassir réunit ce que le monde sépare trop souvent : la rigueur
            de la tradition islamique et l'audace du génie technologique. Nos diplômés construisent l'Afrique de demain
            avec une boussole morale intacte.</p>
          <a href="daara_taysiroul_hassir_mission.html" className="btn-out">Notre mission →</a>
        </div>
      </div>
      <div className="identity-right reveal reveal-delay-2">
        <div className="identity-pillars">
          <div className="pillar">
            <div className="pillar-ico">📖</div>
            <div className="pillar-body">
              <div className="pillar-name">Hifz & Sciences islamiques</div>
              <div className="pillar-desc">Mémorisation du Coran, Fiqh, Hadith, Aqida, Tafsir — enseignés par des scholars
                reconnus, dont plusieurs formés à Al-Azhar et à Médine.</div>
            </div>
          </div>
          <div className="pillar">
            <div className="pillar-ico">💻</div>
            <div className="pillar-body">
              <div className="pillar-name">Informatique & Intelligence artificielle</div>
              <div className="pillar-desc">Python, développement web, réseaux, cybersécurité, IA éthique — des compétences
                professionnelles directement employables dès la sortie.</div>
            </div>
          </div>
          <div className="pillar">
            <div className="pillar-ico">🗺️</div>
            <div className="pillar-body">
              <div className="pillar-name">Géomatique & Développement</div>
              <div className="pillar-desc">Cartographie, SIG, QGIS, télédétection appliqués aux enjeux africains — eau,
                agriculture, urbanisme, aide humanitaire.</div>
            </div>
          </div>
          <div className="pillar">
            <div className="pillar-ico">🌍</div>
            <div className="pillar-body">
              <div className="pillar-name">Leadership & Vie communautaire</div>
              <div className="pillar-desc">6 associations étudiantes, projets solidaires, conférences internationales — la
                formation de la personne entière, pas du seul intellect.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div className="divider"></div>

  {/* ═══ PROGRAMMES ═══ */}
  <section className="sec programmes-section">
    <div className="inner">
      <div className="progs-header reveal">
        <div>
          <div className="eyelet">
            <div className="el-l"></div><span className="el-t">Formations diplômantes</span>
          </div>
          <h2 className="s-title">Nos <em>programmes</em></h2>
        </div>
        <a href="daara_taysiroul_hassir_programmes.html" className="btn-out">Tous les programmes →</a>
      </div>

      <div className="progs-grid">

        <a href="daara_taysiroul_hassir_programmes.html" className="prog-card reveal">
          <div className="prog-stripe"></div>
          <div className="prog-cover">
            <div className="prog-cover-pattern"></div>
            <div className="prog-cover-glow"></div>
            <span className="prog-icon">📖💻</span>
          </div>
          <div className="prog-body">
            <div className="prog-label">📖 Licence · 3 ans</div>
            <div className="prog-title">Hifz & Ingénieur Logiciel</div>
            <div className="prog-desc">Le programme phare de Daara Taysiroul Hassir. Mémorisez le Coran et obtenez une
              licence en développement logiciel simultanément.</div>
          </div>
          <div className="prog-footer">
            <span className="pf-meta">3 ans · Présentiel · Ijaza + Diplôme DAN</span>
            <span className="pf-arr">→</span>
          </div>
          <div className="prog-line"></div>
        </a>

        <a href="daara_taysiroul_hassir_programmes.html" className="prog-card reveal reveal-delay-1">
          <div className="prog-stripe"></div>
          <div className="prog-cover">
            <div className="prog-cover-pattern"></div>
            <div className="prog-cover-glow"></div>
            <span className="prog-icon">🤖</span>
          </div>
          <div className="prog-body">
            <div className="prog-label">🤖 Master · 2 ans</div>
            <div className="prog-title">IA & Éthique Islamique</div>
            <div className="prog-desc">Premier master africain à l'intersection de l'intelligence artificielle et des
              Maqasid Al-Sharia. Double diplôme DAN + Médine.</div>
          </div>
          <div className="prog-footer">
            <span className="pf-meta">2 ans · Bac+3 requis · Double diplôme</span>
            <span className="pf-arr">→</span>
          </div>
        </a>

        <a href="daara_taysiroul_hassir_programmes.html" className="prog-card reveal reveal-delay-2">
          <div className="prog-stripe"></div>
          <div className="prog-cover">
            <div className="prog-cover-pattern"></div>
            <div className="prog-cover-glow"></div>
            <span className="prog-icon">🖥️</span>
          </div>
          <div className="prog-body">
            <div className="prog-label">💻 BTS · 2 ans</div>
            <div className="prog-title">Développement Web & Mobile</div>
            <div className="prog-desc">Formation professionnalisante directement employable. React, Node.js, bases de
              données, projets réels. 95% d'insertion en 6 mois.</div>
          </div>
          <div className="prog-footer">
            <span className="pf-meta">2 ans · Stage garanti · 95% emploi</span>
            <span className="pf-arr">→</span>
          </div>
        </a>

        <a href="daara_taysiroul_hassir_programmes.html" className="prog-card reveal reveal-delay-3">
          <div className="prog-stripe"></div>
          <div className="prog-cover">
            <div className="prog-cover-pattern"></div>
            <div className="prog-cover-glow"></div>
            <span className="prog-icon">⚖️</span>
          </div>
          <div className="prog-body">
            <div className="prog-label">⚖️ Licence · 3 ans</div>
            <div className="prog-title">Sciences Islamiques</div>
            <div className="prog-desc">Aqida, Fiqh, Tafsir, Hadith, Sirah et Arabe classique. Formation complète selon la
              méthode des anciens scholars, actualisée.</div>
          </div>
          <div className="prog-footer">
            <span className="pf-meta">3 ans · Présentiel · Ijaza Al-Azhar</span>
            <span className="pf-arr">→</span>
          </div>
        </a>

        <a href="daara_taysiroul_hassir_programmes.html" className="prog-card reveal reveal-delay-4">
          <div className="prog-stripe"></div>
          <div className="prog-cover">
            <div className="prog-cover-pattern"></div>
            <div className="prog-cover-glow"></div>
            <span className="prog-icon">🗺️</span>
          </div>
          <div className="prog-body">
            <div className="prog-label">🗺️ Licence · 3 ans</div>
            <div className="prog-title">Géomatique & SIG</div>
            <div className="prog-desc">Cartographie numérique, télédétection, QGIS. Appliqué aux enjeux du développement
              africain : eau, agriculture, urbanisme.</div>
          </div>
          <div className="prog-footer">
            <span className="pf-meta">3 ans · Projets terrain · Partenaires ONG</span>
            <span className="pf-arr">→</span>
          </div>
        </a>

        <a href="daara_taysiroul_hassir_programmes.html" className="prog-card reveal reveal-delay-5">
          <div className="prog-stripe"></div>
          <div className="prog-cover">
            <div className="prog-cover-pattern"></div>
            <div className="prog-cover-glow"></div>
            <span className="prog-icon">🔐</span>
          </div>
          <div className="prog-body">
            <div className="prog-label">🔐 BTS · 2 ans</div>
            <div className="prog-title">Réseaux & Cybersécurité</div>
            <div className="prog-desc">Administration Linux, protocoles réseau, sécurité offensive et défensive. Les
              gardiens de l'infrastructure numérique africaine.</div>
          </div>
          <div className="prog-footer">
            <span className="pf-meta">2 ans · Certif. LPIC · Labo dédié</span>
            <span className="pf-arr">→</span>
          </div>
        </a>

      </div>
    </div>
  </section>

  <div className="divider"></div>

  {/* ═══ E-LEARNING ═══ */}
  <section className="sec elearning-section">
    <div className="inner el-layout">
      <div className="el-left reveal">
        <div className="eyelet">
          <div className="el-l"></div><span className="el-t">Plateforme numérique</span>
        </div>
        <h2 className="s-title">Apprenez <em>partout</em>,<br />sans frontières</h2>
        <p className="s-desc">Notre plateforme e-learning donne accès à 320+ cours depuis n'importe quel pays. Tajwid,
          Python, Fiqh, IA — avec les mêmes instructeurs que sur campus.</p>
        <div className="el-features">
          <div className="el-feat">
            <span className="el-feat-ico">📹</span>
            <div className="el-feat-name">Vidéos HD</div>
            <div className="el-feat-txt">Cours filmés en studio, sous-titrés, disponibles hors ligne</div>
          </div>
          <div className="el-feat">
            <span className="el-feat-ico">🤖</span>
            <div className="el-feat-name">Quiz adaptatif IA</div>
            <div className="el-feat-txt">Évaluations intelligentes qui s'adaptent à votre niveau</div>
          </div>
          <div className="el-feat">
            <span className="el-feat-ico">🏆</span>
            <div className="el-feat-name">Certificats reconnus</div>
            <div className="el-feat-txt">Certifiés par Daara Taysiroul Hassir et partenaires académiques</div>
          </div>
          <div className="el-feat">
            <span className="el-feat-ico">🌍</span>
            <div className="el-feat-name">18 pays</div>
            <div className="el-feat-txt">12 000 apprenants actifs sur tous les continents</div>
          </div>
        </div>
        <div className="two-btn">
          <a href="daara_taysiroul_hassir_elearning.html" className="btn-gold">Explorer la plateforme</a>
          <a href="daara_taysiroul_hassir_inscription.html" className="btn-out">S'inscrire gratuitement</a>
        </div>
      </div>
      <div className="el-right reveal reveal-delay-2">
        <div className="el-screen">
          <div className="el-screen-header">
            <div className="els-dots">
              <div className="els-dot"></div>
              <div className="els-dot"></div>
              <div className="els-dot"></div>
            </div>
            <div className="els-title">daara-taysiroul-hassir.sn/elearning</div>
          </div>
          <div className="el-player">
            <div className="el-player-glow"></div>
            <button className="el-play" id="el-play-toggle" type="button" aria-label="Lire la vidéo de démonstration"
              aria-pressed="false">▶</button>
            <div>
              <div>
                <div></div>
              </div>
              <div>
                <span>12:28</span>
                <span>35:42</span>
              </div>
            </div>
          </div>
          <div className="el-meta">
            <div className="el-course-title">Maîtriser le Tajwid — Leçon 8 : Al-Madd</div>
            <div className="el-course-sub">Cheikh Abdou Aziz Mbaye · 8 240 inscrits · ⭐ 4.9</div>
            <div className="el-progress-wrap">
              <div className="el-progress-fill"></div>
            </div>
            <div className="el-progress-txt"><span>Progression : 42%</span><span>18/42 leçons</span></div>
          </div>
          <div className="el-courses-row">
            <div className="el-mini active">📖</div>
            <div className="el-mini">🐍</div>
            <div className="el-mini">⚖️</div>
            <div className="el-mini">✒️</div>
            <div className="el-mini">🤖</div>
            <div className="el-mini">🗺️</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div className="divider"></div>

  {/* ═══ BIBLIOTHÈQUE ═══ */}
  <section className="sec biblio-section">
    <div className="inner biblio-layout">
      <div className="reveal">
        <div className="biblio-books-preview">
          <div className="bbp-book">
            <div className="bbp-spine"></div>📗
          </div>
          <div className="bbp-book">
            <div className="bbp-spine"></div>🤖
          </div>
          <div className="bbp-book">
            <div className="bbp-spine"></div>📿
          </div>
          <div className="bbp-book">
            <div className="bbp-spine"></div>✨
          </div>
          <div className="bbp-book">
            <div className="bbp-spine"></div>🏛️
          </div>
          <div className="bbp-book">
            <div className="bbp-spine"></div>🐍
          </div>
          <div className="bbp-book">
            <div className="bbp-spine"></div>📜
          </div>
          <div className="bbp-book">
            <div className="bbp-spine"></div>🗺️
          </div>
        </div>
        <div className="biblio-stats">
          <div className="bbs"><span className="bbs-n">1 428</span><span className="bbs-l">Ressources</span></div>
          <div className="bbs"><span className="bbs-n">280</span><span className="bbs-l">Accès libre</span></div>
          <div className="bbs"><span className="bbs-n">18</span><span className="bbs-l">Collections</span></div>
          <div className="bbs"><span className="bbs-n">7</span><span className="bbs-l">Langues</span></div>
        </div>
        <div className="biblio-hadith">
          <div className="bh-ar">مَن سَلَكَ طَرِيقًا يَلتَمِسُ فِيهِ عِلمًا سَهَّلَ اللَّهُ بِهِ طَرِيقًا إِلَى الجَنَّة
          </div>
          <div className="bh-fr">« Celui qui emprunte un chemin pour y chercher un savoir, Allah lui facilite un chemin vers
            le Paradis. »</div>
          <div className="bh-ref">Sahih Muslim · 2699 · Hadith du jour</div>
        </div>
      </div>
      <div className="reveal reveal-delay-2">
        <div className="eyelet">
          <div className="el-l"></div><span className="el-t">Ressources numériques</span>
        </div>
        <h2 className="s-title">La <em>Bibliothèque</em><br />Taysiroul Hassir</h2>
        <p className="s-desc">1 428 ressources soigneusement sélectionnées — ouvrages islamiques classiques, manuels
          techniques, références de hadith, tafsirs et supports pédagogiques. En arabe, français, anglais, wolof et
          pulaar.</p>
        <p className="s-desc">280 ressources en accès libre pour tous. L'intégralité du catalogue est accessible aux
          inscrits Daara Taysiroul Hassir.</p>
        <div>
          <a href="daara_taysiroul_hassir_bibliotheque.html" className="btn-gold">Parcourir la bibliothèque</a>
          <a href="daara_taysiroul_hassir_bibliotheque.html" className="btn-out">Accès libre gratuit →</a>
        </div>
      </div>
    </div>
  </section>

  <div className="divider"></div>

  {/* ═══ CAMPUS ═══ */}
  <section className="sec campus-section">
    <div className="inner">
      <div className="reveal">
        <div className="eyelet">
          <div className="el-l"></div><span className="el-t">Présence territoriale</span>
          <div className="el-l"></div>
        </div>
        <h2 className="s-title">8 campus <em>à Dakar</em></h2>
        <p className="s-desc">Daara Taysiroul Hassir est présente dans 8 quartiers de Dakar pour être proche de chaque
          famille, chaque communauté.</p>
      </div>
      <div className="campus-grid">
        <div className="campus-card principal reveal">
          <span className="cc-ico">🏛️</span>
          <div className="cc-name">Plateau</div>
          <div className="cc-addr">Av. Léopold Sédar Senghor, Dakar-Plateau</div>
          <div className="cc-meta"><span className="cc-tag">Siège</span><span className="cc-tag">1 200 étudiants</span></div>
        </div>
        <div className="campus-card reveal reveal-delay-1">
          <span className="cc-ico">🕌</span>
          <div className="cc-name">Ouakam</div>
          <div className="cc-addr">Route de l'Aéroport, Ouakam</div>
          <div className="cc-meta"><span className="cc-tag">480 étudiants</span></div>
        </div>
        <div className="campus-card reveal reveal-delay-2">
          <span className="cc-ico">🌊</span>
          <div className="cc-name">Almadies</div>
          <div className="cc-addr">Route des Almadies, Ngor</div>
          <div className="cc-meta"><span className="cc-tag">350 étudiants</span></div>
        </div>
        <div className="campus-card reveal reveal-delay-3">
          <span className="cc-ico">🔬</span>
          <div className="cc-name">Hann</div>
          <div className="cc-addr">Cité Hann Marinas, Dakar</div>
          <div className="cc-meta"><span className="cc-tag">Tech</span><span className="cc-tag">420 étudiants</span></div>
        </div>
        <div className="campus-card reveal reveal-delay-1">
          <span className="cc-ico">🏘️</span>
          <div className="cc-name">Parcelles Assainies</div>
          <div className="cc-addr">Unité 15, Parcelles Assainies</div>
          <div className="cc-meta"><span className="cc-tag">290 étudiants</span></div>
        </div>
        <div className="campus-card reveal reveal-delay-2">
          <span className="cc-ico">📚</span>
          <div className="cc-name">Pikine</div>
          <div className="cc-addr">Rue 10, Pikine Icotaf</div>
          <div className="cc-meta"><span className="cc-tag">260 étudiants</span></div>
        </div>
        <div className="campus-card reveal reveal-delay-3">
          <span className="cc-ico">🌳</span>
          <div className="cc-name">Guédiawaye</div>
          <div className="cc-addr">Cité Fadia, Guédiawaye</div>
          <div className="cc-meta"><span className="cc-tag">Nouveau</span><span className="cc-tag">180 étudiants</span></div>
        </div>
        <a href="daara_taysiroul_hassir_contact.html" className="campus-card campus-more reveal reveal-delay-4">
          + Rufisque en 2026<br /><span>Voir tous les campus →</span>
        </a>
      </div>
    </div>
  </section>

  <div className="divider"></div>

  {/* ═══ TÉMOIGNAGES ═══ */}
  <section className="sec temoins-section">
    <div className="inner">
      <div className="temoins-header reveal">
        <div>
          <div className="eyelet">
            <div className="el-l"></div><span className="el-t">Ils nous ont fait confiance</span>
          </div>
          <h2 className="s-title">Paroles d'<em>alumni</em></h2>
        </div>
        <a href="daara_taysiroul_hassir_actualites.html" className="btn-out">Tous les témoignages →</a>
      </div>
      <div className="temoins-grid">
        <div className="temoin-card reveal">
          <span className="tc-flag">🇸🇳</span>
          <div className="tc-stars">⭐⭐⭐⭐⭐</div>
          <div className="tc-quote">« Daara Taysiroul Hassir m'a donné ce que je cherchais depuis des années : une formation
            technique de niveau international sans sacrifier ma foi. J'ai mémorisé 30 juz tout en obtenant ma licence en
            informatique. »</div>
          <div className="tc-bottom">
            <div className="tc-av">👨‍💻</div>
            <div>
              <div className="tc-name">Ibrahima Sow</div>
              <div className="tc-role">Lead Développeur · Al-Mubtakir Tech · Promo 2021</div>
            </div>
          </div>
          <div className="tc-deco">❝</div>
        </div>

        <div className="temoin-card reveal reveal-delay-2">
          <span className="tc-flag">🇬🇳</span>
          <div className="tc-stars">⭐⭐⭐⭐⭐</div>
          <div className="tc-quote">« Je venais de Conakry sans connexions à Dakar. La daara m'a offert une famille, un
            réseau et une formation. Aujourd'hui je dirige une startup d'AgriTech islamique avec 3 projets au Sahel. »
          </div>
          <div className="tc-bottom">
            <div className="tc-av">👨‍🌾</div>
            <div>
              <div className="tc-name">Mamadou Kouyaté</div>
              <div className="tc-role">CEO · AgriHalal Sahel · Promo 2020</div>
            </div>
          </div>
          <div className="tc-deco">❝</div>
        </div>

        <div className="temoin-card reveal reveal-delay-4">
          <span className="tc-flag">🇫🇷</span>
          <div className="tc-stars">⭐⭐⭐⭐⭐</div>
          <div className="tc-quote">« J'ai suivi le Master IA & Éthique Islamique en ligne depuis Lyon. La qualité des cours
            est comparable aux meilleures universités européennes — avec en plus une profondeur spirituelle qu'on ne
            trouve nulle part ailleurs. »</div>
          <div className="tc-bottom">
            <div className="tc-av">👩‍🔬</div>
            <div>
              <div className="tc-name">Kenza Benali</div>
              <div className="tc-role">Data Scientist · ONG IslamicAI · Lyon, France</div>
            </div>
          </div>
          <div className="tc-deco">❝</div>
        </div>
      </div>
    </div>
  </section>

  <div className="divider"></div>

  {/* ═══ ACTUALITÉS ═══ */}
  <section className="sec actu-section">
    <div className="inner">
      <div className="reveal">
        <div>
          <div className="eyelet">
            <div className="el-l"></div><span className="el-t">La vie de la daara</span>
          </div>
          <h2 className="s-title">Dernières <em>actualités</em></h2>
        </div>
        <a href="daara_taysiroul_hassir_actualites.html" className="btn-out">Toutes les actualités →</a>
      </div>
      <div className="actu-grid">
        <a href="daara_taysiroul_hassir_actualites.html" className="actu-main reveal">
          <div className="actu-cover">
            <div className="actu-cover-glow"></div>
            🤖
          </div>
          <div className="actu-body">
            <div className="actu-cat">🤖 Tech & Innovation</div>
            <div className="actu-title">Daara Taysiroul Hassir lance le premier label HalalAI d'Afrique de l'Ouest</div>
            <div className="actu-desc">En partenariat avec l'INRIA et l'ONU, notre équipe a développé un cadre d'évaluation
              éthique des systèmes d'IA basé sur les Maqasid Al-Sharia. Une première mondiale.</div>
            <div className="actu-date">12 janvier 2025 · 8 min de lecture</div>
          </div>
        </a>
        <a href="daara_taysiroul_hassir_actualites.html" className="actu-small reveal reveal-delay-2">
          <div className="actu-small-cover">
            <div></div>
            📖
          </div>
          <div className="actu-body">
            <div className="actu-cat">📖 Coran & Spiritualité</div>
            <div className="actu-title">12 étudiants obtiennent leur Ijaza de mémorisation complète</div>
            <div className="actu-date">3 février 2025</div>
          </div>
        </a>
        <a href="daara_taysiroul_hassir_actualites.html" className="actu-small reveal reveal-delay-3">
          <div className="actu-small-cover">
            <div></div>
            🏆
          </div>
          <div className="actu-body">
            <div className="actu-cat">🏆 Événements</div>
            <div className="actu-title">Journées Portes Ouvertes 2025 — Inscriptions ouvertes</div>
            <div className="actu-date">28 mars 2025 · Campus Plateau</div>
          </div>
        </a>
      </div>
    </div>
  </section>

  <div className="divider"></div>

  {/* ═══ CTA FINAL ═══ */}
  <section className="cta-section">
    <div className="cta-bg"></div>
    <div className="cta-rings">
      <div className="cta-ring"></div>
      <div className="cta-ring"></div>
      <div className="cta-ring"></div>
    </div>
    <div className="cta-inner reveal">
      <span className="cta-ar">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</span>
      <span className="cta-ar-tr">Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux</span>
      <div className="cta-line"></div>
      <h2>Rejoignez <em>Daara Taysiroul Hassir</em></h2>
      <p>Session 2025–2026 ouverte. Candidatures acceptées jusqu'au 30 juin 2025. Bourse d'excellence disponible pour
        les candidats méritants. Présentiel ou e-learning selon votre situation.</p>
      <div className="cta-btns">
        <a href="daara_taysiroul_hassir_inscription.html" className="btn-gold">Déposer ma candidature</a>
        <a href="daara_taysiroul_hassir_programmes.html" className="btn-out">Découvrir les programmes</a>
        <a href="daara_taysiroul_hassir_contact.html" className="btn-out">Nous contacter</a>
      </div>
    </div>
  </section>

  {/* ─── FOOTER ─── */}
  <footer>
    <div className="footer-inner">
      <div className="footer-top">
        <div>
          <div className="footer-brand-logo">
            <div>🕌</div>
            <div><span>دار تيسير العسير</span><span>DAARA TAYSIROUL HASSIR</span></div>
          </div>
          <span className="footer-brand-ar">نُورٌ عَلَى نُور</span>
          <span className="footer-brand-tagline">Lumière sur Lumière</span>
          <p className="footer-brand-p">Former les bâtisseurs de l'Afrique numérique dans la tradition islamique sénégalaise
            depuis 2004. 8 campus · 3 200 étudiants · 18 pays.</p>
          <div className="footer-socials">
            <a href="https://facebook.com/DaaraAlNourDakar" className="social-btn" title="Facebook">f</a>
            <a href="https://instagram.com/daara_taysiroul_hassir" className="social-btn" title="Instagram">ig</a>
            <a href="https://youtube.com/@DaaraAlNourTV" className="social-btn" title="YouTube">yt</a>
            <a href="https://linkedin.com/company/daara-taysiroul-hassir" className="social-btn" title="LinkedIn">in</a>
            <a href="https://wa.me/221770000000" className="social-btn" title="WhatsApp">wa</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Formation</h4>
          <ul>
            <li><a href="daara_taysiroul_hassir_programmes.html">Tous les programmes</a></li>
            <li><a href="daara_taysiroul_hassir_programmes.html">Licence Hifz & Informatique</a></li>
            <li><a href="daara_taysiroul_hassir_programmes.html">Master IA & Éthique</a></li>
            <li><a href="daara_taysiroul_hassir_programmes.html">BTS Développement Web</a></li>
            <li><a href="daara_taysiroul_hassir_programmes.html">Sciences Islamiques</a></li>
            <li><a href="daara_taysiroul_hassir_elearning.html">E-Learning Taysiroul Hassir</a></li>
            <li><a href="daara_taysiroul_hassir_bibliotheque.html">Bibliothèque numérique</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>L'institution</h4>
          <ul>
            <li><a href="daara_taysiroul_hassir_mission.html">Notre mission</a></li>
            <li><a href="daara_taysiroul_hassir_daara.html">La Daara</a></li>
            <li><a href="daara_taysiroul_hassir_daara.html">Corps enseignant</a></li>
            <li><a href="daara_taysiroul_hassir_daara.html">Nos campus</a></li>
            <li><a href="daara_taysiroul_hassir_vie_associative.html">Vie associative</a></li>
            <li><a href="daara_taysiroul_hassir_actualites.html">Actualités</a></li>
            <li><a href="daara_taysiroul_hassir_contact.html">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Nous rejoindre</h4>
          <ul>
            <li><a href="daara_taysiroul_hassir_inscription.html">Inscription 2025–2026</a></li>
            <li><a href="daara_taysiroul_hassir_inscription.html">Bourse d'excellence</a></li>
            <li><a href="daara_taysiroul_hassir_contact.html">📍 Plateau, Dakar</a></li>
            <li><a href="tel:+221330000000">📞 +221 33 000 00 00</a></li>
            <li><a href="mailto:contact@daara-taysiroul-hassir.sn">✉️ contact@daara-taysiroul-hassir.sn</a></li>
            <li><a href="https://wa.me/221770000000">💬 WhatsApp</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Daara Taysiroul Hassir · Tous droits réservés · Dakar, Sénégal</p>
        <div className="footer-bottom-right">
          <a href="#mentions">Mentions légales</a>
          <a href="#confidentialite">Politique de confidentialité</a>
          <a href="daara_taysiroul_hassir_programmes.html">Plan du site</a>
        </div>
        <span>بِسْمِ اللَّه</span>
      </div>
    </div>
  </footer>

  
  

    </main>
  );
}
