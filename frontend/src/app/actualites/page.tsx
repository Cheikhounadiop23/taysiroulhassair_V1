"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function Actualites() {
  const [activeFilter, setActiveFilter] = useState('all');
  return (
    <main className="page-actualites">
      {/* BREAKING NEWS TICKER */}
<div className="ticker-wrap">
  <div className="ticker-label">
    <span className="ticker-dot"></span>
    À la une
  </div>
  <div className="ticker-track">
    <div className="ticker-item">🏆 GOV'ATHON 2025 — L'équipe QuranCode remporte le 1er prix national 
      <span className="ticker-sep">◆</span></div>
    <div className="ticker-item">🎓 Cérémonie de remise d'Ijaza — Promotion 2025 le 15 février 
      <span className="ticker-sep">◆</span></div>
    <div className="ticker-item">🤝 Nouveau partenariat avec Orange Sénégal — 50 bourses annoncées 
      <span className="ticker-sep">◆</span></div>
    <div className="ticker-item">🌍 Ouverture du campus de Rufisque — 200 nouvelles places disponibles 
      <span className="ticker-sep">◆</span></div>
    <div className="ticker-item">📱 Lancement de l'app QuranCode sur App Store et Google Play 
      <span className="ticker-sep">◆</span></div>
    <div className="ticker-item">🎤 Conférence "Islam &amp; Intelligence Artificielle" — 22 mars 2025 
      <span className="ticker-sep">◆</span></div>
    {/* Dupliquer pour boucle sans saut */}
    <div className="ticker-item">🏆 GOV'ATHON 2025 — L'équipe QuranCode remporte le 1er prix national 
      <span className="ticker-sep">◆</span>
    </div>
    <div className="ticker-item">🎓 Cérémonie de remise d'Ijaza — Promotion 2025 le 15 février 
      <span className="ticker-sep">◆</span></div>
    <div className="ticker-item">🤝 Nouveau partenariat avec Orange Sénégal — 50 bourses annoncées 
      <span className="ticker-sep">◆</span>
    </div>
    <div className="ticker-item">🌍 Ouverture du campus de Rufisque — 200 nouvelles places disponibles 
      <span className="ticker-sep">◆</span>
    </div>
    <div className="ticker-item">📱 Lancement de l'app QuranCode sur App Store et Google Play 
      <span className="ticker-sep">◆</span>
    </div>
    <div className="ticker-item">🎤 Conférence "Islam &amp; Intelligence Artificielle" — 22 mars 2025 
      <span className="ticker-sep">◆</span>
    </div>
  </div>
</div>

{/* HERO ÉDITORIAL */}
<section className="actualites-hero-section">
  <div className="hero-meta-bar">
    <div className="hero-meta-left">
      <span className="hero-date">Samedi 21 février 2026</span>
      <span className="hero-edition">الأَخبَار — Journal de la Daara</span>
    </div>
    <div className="hero-meta-right">
      <span className="hero-issue">Édition N° 84 · Année XX</span>
    </div>
  </div>

  <div className="hero-main">
    {/* Article principal */}
    <div className="hero-visual">
      <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200" alt="Govathon" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5, mixBlendMode: 'overlay' }} />
      <div className="hero-visual-glow"></div>
      <div className="hero-art-num">01</div>
      <div className="hero-visual-content">
        <span className="hero-icon-large" style={{ display: 'none' }}></span>
        <div className="hero-cat-row">
          <span className="hero-breaking">Breaking</span>
          <span className="cat-badge cat-tech">Tech &amp; Innovation</span>
        </div>
        <h1 className="actualites-hero-h1">L'application <em>QuranCode</em><br />remporte le GOV'ATHON national 2025</h1>
        <p className="hero-chapeau">Quatre étudiants de la Licence Hifz &amp; Informatique ont conçu en 48 heures une application d'aide à la mémorisation coranique basée sur l'intelligence artificielle. Leur victoire face à 87 équipes représente un tournant historique pour Daara Taysiroul Hassir et pour l'Afrique islamique numérique.</p>
        <div className="hero-byline">
          <div className="hero-author-avatar">✍</div>
          <div>
            <div className="hero-author-name">Rédaction Daara Taysiroul Hassir</div>
            <div className="hero-author-role">Publication : 18 février 2025 · 8 min de lecture</div>
          </div>
          <Link href="/actualites" className="hero-read-link">Lire l'article <span>→</span></Link>
        </div>
      </div>
    </div>

    {/* Sidebar à la une */}
    <div className="hero-sidebar">
      <div className="hero-sidebar-label">Les autres à la une</div>
      <div className="hero-aside-art">
        <Link href="/actualites" className="aside-art">
          <div className="aside-art-num">02</div>
          <div className="aside-art-title">Moussa Thiongane, hafiz et ingénieur chez Sonatel : «&#8239;Je code en récitant Al-Baqara&#8239;»</div>
          <div className="aside-art-meta">
            <span className="cat-badge cat-alumni">Alumni</span>
            <span className="aside-art-date">14 fév. 2025</span>
          </div>
        </Link>
        <Link href="/actualites" className="aside-art">
          <div className="aside-art-num">03</div>
          <div className="aside-art-title">Orange Sénégal signe un partenariat historique avec Daara Taysiroul Hassir pour 50 bourses annuelles</div>
          <div className="aside-art-meta">
            <span className="cat-badge cat-partenariat">Partenariat</span>
            <span className="aside-art-date">12 fév. 2025</span>
          </div>
        </Link>
        <Link href="/actualites" className="aside-art">
          <div className="aside-art-num">04</div>
          <div className="aside-art-title">Le campus de Rufisque ouvre ses portes : 200 nouvelles places, un amphithéâtre et un labo Cisco</div>
          <div className="aside-art-meta">
            <span className="cat-badge cat-event">Événement</span>
            <span className="aside-art-date">8 fév. 2025</span>
          </div>
        </Link>
        <Link href="/actualites" className="aside-art">
          <div className="aside-art-num">05</div>
          <div className="aside-art-title">Cérémonie de remise des Ijaza 2025 : 124 hafiz diplômés dans une soirée de grâce</div>
          <div className="aside-art-meta">
            <span className="cat-badge cat-coran">Coran</span>
            <span className="aside-art-date">5 fév. 2025</span>
          </div>
        </Link>
        <Link href="/actualites" className="aside-art">
          <div className="aside-art-num">06</div>
          <div className="aside-art-title">Le Master «&#8239;IA &amp; Éthique Islamique&#8239;» en partenariat avec l'Université Islamique de Médine</div>
          <div className="aside-art-meta">
            <span className="cat-badge cat-tech">Tech</span>
            <span className="aside-art-date">1er fév. 2025</span>
          </div>
        </Link>
      </div>
    </div>
  </div>
</section>

{/* FILTRES */}
<div className="filters-bar">
  <button className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`} onClick={() => setActiveFilter('all')}>Tout <span className="filter-count">42</span></button>
  <button className={`filter-btn ${activeFilter === 'coran' ? 'active' : ''}`} onClick={() => setActiveFilter('coran')}>Coran &amp; Spiritualité <span className="filter-count">11</span></button>
  <button className={`filter-btn ${activeFilter === 'tech' ? 'active' : ''}`} onClick={() => setActiveFilter('tech')}>Tech &amp; Innovation <span className="filter-count">14</span></button>
  <button className={`filter-btn ${activeFilter === 'event' ? 'active' : ''}`} onClick={() => setActiveFilter('event')}>Événements <span className="filter-count">8</span></button>
  <button className={`filter-btn ${activeFilter === 'alumni' ? 'active' : ''}`} onClick={() => setActiveFilter('alumni')}>Alumni <span className="filter-count">6</span></button>
  <button className={`filter-btn ${activeFilter === 'partenariat' ? 'active' : ''}`} onClick={() => setActiveFilter('partenariat')}>Partenariats <span className="filter-count">3</span></button>
  <div className="filters-search">
    <input type="text" className="search-input" placeholder="🔍 Rechercher un article…" />
  </div>
</div>

<div className="divider"></div>

{/* GRILLE ARTICLES PRINCIPALE */}
<section className="section articles-section">
  <div className="s-inner">
    <div className="articles-layout">
      {/* Mosaic articles */}
      <div className="articles-mosaic">

        {/* Article large */}
        <Link href="/actualites" className="art-card large" data-cat="tech" style={{ display: activeFilter === 'all' || activeFilter === 'tech' ? undefined : 'none' }}>
          <div className="art-visual">
            <div className="art-visual-glow"></div>
            <span className="art-visual-icon">🤖</span>
          </div>
          <div className="art-body">
            <div className="art-label">
              <span className="cat-badge cat-tech">Tech &amp; IA</span>
              <span className="art-date">20 jan. 2025</span>
              <span className="art-reading-time">· 6 min</span>
            </div>
            <h2 className="art-title">Comment nos étudiants utilisent l'IA pour mémoriser le Coran plus efficacement</h2>
            <p className="art-excerpt">Un projet de recherche en collaboration avec l'UCAD révèle que les apprenants utilisant l'application QuranCode mémorisent 40% plus vite que par les méthodes traditionnelles, sans compromettre la qualité de la récitation.</p>
            <div className="art-footer">
              <div className="art-author"><div className="art-author-av">✍</div><span className="art-author-name">Dr. Ibrahima Cissé</span></div>
              <div className="art-views">👁 2 847 vues</div>
            </div>
          </div>
        </Link>

        {/* Deux articles medium côte à côte */}
        <div className="art-mosaic-row" style={{ display: (activeFilter === 'all' || activeFilter === 'event' || activeFilter === 'coran') ? undefined : 'none' }}>
          <Link href="/actualites" className="art-card medium" data-cat="event" style={{ display: activeFilter === 'all' || activeFilter === 'event' ? undefined : 'none' }}>
            <div className="art-label">
              <span className="cat-badge cat-event">Événement</span>
              <span className="art-date">15 jan. 2025</span>
            </div>
            <h3 className="art-title">Journée portes ouvertes : 1 200 visiteurs au campus du Plateau</h3>
            <p className="art-excerpt">Un record d'affluence pour la JPO de janvier 2025. Familles, lycéens et professionnels en reconversion ont découvert notre modèle pédagogique unique.</p>
            <div className="art-footer">
              <div className="art-author"><div className="art-author-av">📸</div><span className="art-author-name">Service comm.</span></div>
              <div className="art-views">👁 1 203</div>
            </div>
          </Link>
          <Link href="/actualites" className="art-card medium" data-cat="coran" style={{ display: activeFilter === 'all' || activeFilter === 'coran' ? undefined : 'none' }}>
            <div className="art-label">
              <span className="cat-badge cat-coran">Coran</span>
              <span className="art-date">10 jan. 2025</span>
            </div>
            <h3 className="art-title">Cheikh Abdoul Aziz Diallo reçoit le Prix de l'Enseignement Islamique de l'OCI</h3>
            <p className="art-excerpt">Le fondateur de Daara Taysiroul Hassir est distingué par l'Organisation de la Coopération Islamique pour son innovation pédagogique conjuguant sciences islamiques et technologies numériques.</p>
            <div className="art-footer">
              <div className="art-author"><div className="art-author-av">✍</div><span className="art-author-name">Rédaction</span></div>
              <div className="art-views">👁 3 561</div>
            </div>
          </Link>
        </div>

        {/* Article large */}
        <Link href="/actualites" className="art-card large" data-cat="partenariat" style={{ display: activeFilter === 'all' || activeFilter === 'partenariat' ? undefined : 'none' }}>
          <div className="art-visual">
            <div className="art-visual-glow daara-taysiroul-hassir-actualites-inl-001"></div>
            <span className="art-visual-icon">🌍</span>
          </div>
          <div className="art-body">
            <div className="art-label">
              <span className="cat-badge cat-partenariat">Partenariat</span>
              <span className="art-date">8 jan. 2025</span>
              <span className="art-reading-time">· 5 min</span>
            </div>
            <h2 className="art-title">L'Université Islamique de Médine signe une convention de double diplôme avec Daara Taysiroul Hassir</h2>
            <p className="art-excerpt">Nos étudiants en Licence Hifz &amp; Informatique pourront désormais obtenir une Ijaza de l'Université de Médine reconnue dans 57 pays. Un accord inédit qui place Daara Taysiroul Hassir parmi les références mondiales de l'enseignement islamique numérique.</p>
            <div className="art-footer">
              <div className="art-author"><div className="art-author-av">🤝</div><span className="art-author-name">Direction académique</span></div>
              <div className="art-views">👁 4 120 vues</div>
            </div>
          </div>
        </Link>

        {/* Trois articles medium */}
        <div className="art-mosaic-row" style={{ display: (activeFilter === 'all' || activeFilter === 'alumni' || activeFilter === 'tech') ? undefined : 'none' }}>
          <Link href="/actualites" className="art-card medium" data-cat="alumni" style={{ display: activeFilter === 'all' || activeFilter === 'alumni' ? undefined : 'none' }}>
            <div className="art-label">
              <span className="cat-badge cat-alumni">Alumni</span>
              <span className="art-date">3 jan. 2025</span>
            </div>
            <h3 className="art-title">Aïssatou Diallo cartographie le Sénégal depuis l'ANSD : le hafiz au service de l'État</h3>
            <p className="art-excerpt">20 juz mémorisés et ingénieure géomaticienne. Son parcours illustre parfaitement la promesse de Daara Taysiroul Hassir.</p>
            <div className="art-footer">
              <div className="art-author"><div className="art-author-av">🌍</div><span className="art-author-name">Portrait alumni</span></div>
              <div className="art-views">👁 982</div>
            </div>
          </Link>
          <Link href="/actualites" className="art-card medium" data-cat="tech" style={{ display: activeFilter === 'all' || activeFilter === 'tech' ? undefined : 'none' }}>
            <div className="art-label">
              <span className="cat-badge cat-tech">Innovation</span>
              <span className="art-date">28 déc. 2024</span>
            </div>
            <h3 className="art-title">Lancement de l'incubateur IslamTech au campus des Parcelles Assainies</h3>
            <p className="art-excerpt">10 startups fondées par nos alumni sont hébergées dans le nouvel espace. Fintech halal, EdTech islamique, SaaS pour mosquées : l'écosystème prend forme.</p>
            <div className="art-footer">
              <div className="art-author"><div className="art-author-av">💡</div><span className="art-author-name">Hub innovation</span></div>
              <div className="art-views">👁 1 674</div>
            </div>
          </Link>
        </div>

        {/* Article large */}
        <Link href="/actualites" className="art-card large" data-cat="coran" style={{ display: activeFilter === 'all' || activeFilter === 'coran' ? undefined : 'none' }}>
          <div className="art-visual">
            <div className="art-visual-glow daara-taysiroul-hassir-actualites-inl-002"></div>
            <span className="art-visual-icon">📖</span>
          </div>
          <div className="art-body">
            <div className="art-label">
              <span className="cat-badge cat-coran">Coran &amp; Spiritualité</span>
              <span className="art-date">20 déc. 2024</span>
              <span className="art-reading-time">· 10 min</span>
            </div>
            <h2 className="art-title">La <em>Nuit du Destin 2024</em> à Daara Taysiroul Hassir : une nuit de grâce et de récitation collective</h2>
            <p className="art-excerpt">Plus de 800 personnes ont assisté à la grande soirée du 27ème Ramadan au campus du Plateau. Des récitations de hafiz de toutes promotions, des conférences sur le sens du Coran et un potluck communautaire ont marqué cette nuit bénie.</p>
            <div className="art-footer">
              <div className="art-author"><div className="art-author-av">🌙</div><span className="art-author-name">Halqat Taysiroul Hassir</span></div>
              <div className="art-views">👁 5 234 vues</div>
            </div>
          </div>
        </Link>

      </div>

      {/* Sidebar articles */}
      <div className="articles-sidebar">

        {/* Populaires */}
        <div className="sidebar-widget">
          <div className="widget-header">
            <span className="widget-header-ar">الأَكثَر قِرَاءَة</span>
            <span className="widget-header-fr">Les plus lus</span>
          </div>
          <div className="popular-list">
            <Link href="/actualites" className="popular-item">
              <div className="pop-rank">1</div>
              <div>
                <div className="pop-title">QuranCode remporte le GOV'ATHON 2025 — Comment ils l'ont fait</div>
                <div className="pop-meta">🏆 Tech · 4 823 vues</div>
              </div>
            </Link>
            <Link href="/actualites" className="popular-item">
              <div className="pop-rank">2</div>
              <div>
                <div className="pop-title">La Nuit du Destin 2024 — Retour sur une soirée mémorable</div>
                <div className="pop-meta">🌙 Coran · 5 234 vues</div>
              </div>
            </Link>
            <Link href="/actualites" className="popular-item">
              <div className="pop-rank">3</div>
              <div>
                <div className="pop-title">Prix OCI pour notre fondateur Cheikh Abdoul Aziz Diallo</div>
                <div className="pop-meta">🏅 Distinctions · 3 561 vues</div>
              </div>
            </Link>
            <Link href="/actualites" className="popular-item">
              <div className="pop-rank">4</div>
              <div>
                <div className="pop-title">Convention double diplôme avec l'Université de Médine</div>
                <div className="pop-meta">🌍 Partenariat · 4 120 vues</div>
              </div>
            </Link>
            <Link href="/actualites" className="popular-item">
              <div className="pop-rank">5</div>
              <div>
                <div className="pop-title">L'IA au service du Coran : nos étudiants mémorisent 40% plus vite</div>
                <div className="pop-meta">🤖 Recherche · 2 847 vues</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="sidebar-widget">
          <div className="widget-header">
            <span className="widget-header-ar">أَرقَام الدَّارَة</span>
            <span className="widget-header-fr">Chiffres 2025</span>
          </div>
          <div className="stats-widget-grid">
            <div className="stat-item"><div className="stat-num">124</div><div className="stat-label">Hafiz diplômés Promotion 2025</div></div>
            <div className="stat-item"><div className="stat-num">8</div><div className="stat-label">Campus actifs à Dakar</div></div>
            <div className="stat-item"><div className="stat-num">50</div><div className="stat-label">Bourses Orange Sénégal</div></div>
            <div className="stat-item"><div className="stat-num">1er</div><div className="stat-label">Prix GOV'ATHON national</div></div>
          </div>
        </div>

        {/* Tags */}
        <div className="sidebar-widget">
          <div className="widget-header">
            <span className="widget-header-fr">Thèmes</span>
          </div>
          <div className="tags-widget">
            <span className="tag">#Hifz</span>
            <span className="tag">#Informatique</span>
            <span className="tag">#GOV'ATHON</span>
            <span className="tag">#QuranCode</span>
            <span className="tag">#Alumni</span>
            <span className="tag">#Bourse</span>
            <span className="tag">#Ramadan</span>
            <span className="tag">#Tajwid</span>
            <span className="tag">#IA</span>
            <span className="tag">#Médine</span>
            <span className="tag">#Partenariat</span>
            <span className="tag">#Campus</span>
            <span className="tag">#Ijaza</span>
            <span className="tag">#IslamTech</span>
            <span className="tag">#Startup</span>
          </div>
        </div>

        {/* Newsletter mini */}
        <div className="sidebar-widget">
          <div className="widget-header">
            <span className="widget-header-fr">Newsletter hebdo</span>
          </div>
          <div className="nl-widget">
            <h4>الأَخبَار كُلَّ أُسبُوع</h4>
            <p>Recevez nos actualités chaque vendredi, avec un verset commenté et les annonces importantes.</p>
            <div className="nl-mini-form">
              <input type="email" className="nl-mini-input" placeholder="votre@email.com" />
              <button className="nl-mini-btn">S'abonner</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* À LA UNE — GRILLE ASYMÉTRIQUE */}
<section className="section une-section">
  <div className="s-inner">
    <div className="une-header">
      <div className="une-title">
        <strong>Sélection</strong> de la <em>semaine</em>
      </div>
      <p className="daara-taysiroul-hassir-actualites-inl-003">Nos rédacteurs ont sélectionné les cinq articles qui ont marqué cette semaine à Daara Taysiroul Hassir.</p>
    </div>

    <div className="une-grid">
      {/* Article héros */}
      <Link href="/actualites" className="une-card hero-une bg-1">
        <div className="une-deco-num">01</div>
        <div className="une-card-bg rbg-1"><img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800" alt="Tech" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} /></div>
        <div className="une-card-overlay"></div>
        <div className="une-card-content">
          <div className="une-card-label">
            <span className="cat-badge cat-tech">Tech</span>
            <span className="daara-taysiroul-hassir-actualites-inl-004">· Dossier spécial</span>
          </div>
          <h2 className="une-card-title">La victoire au GOV'ATHON 2025 — récit d'une nuit de 48 heures qui a changé l'histoire de la daara</h2>
          <p className="une-card-excerpt">Ils étaient quatre étudiants, un Coran, un ordinateur et une vision. Retour sur les 48 heures qui ont mené à la victoire nationale face à 87 équipes issues de toutes les grandes écoles du Sénégal.</p>
          <div className="une-card-meta">
            <span>✍ Rédaction</span>
            <span>·</span>
            <span>18 fév. 2025</span>
            <span>·</span>
            <span>12 min de lecture</span>
          </div>
        </div>
      </Link>

      {/* Article mid 1 */}
      <Link href="/actualites" className="une-card mid bg-2">
        <div className="une-deco-num">02</div>
        <div className="une-card-bg rbg-2"><img src="https://images.unsplash.com/photo-1603349136288-95d87bd0a268?auto=format&fit=crop&q=80&w=800" alt="Coran" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} /></div>
        <div className="une-card-overlay"></div>
        <div className="une-card-content">
          <div className="une-card-label"><span className="cat-badge cat-coran">Coran</span></div>
          <h3 className="une-card-title">124 hafiz reçoivent leur Ijaza dans une cérémonie empreinte de grâce</h3>
          <div className="une-card-meta"><span>5 fév. 2025</span></div>
        </div>
      </Link>

      {/* Article mid 2 */}
      <Link href="/actualites" className="une-card mid bg-3">
        <div className="une-deco-num">03</div>
        <div className="une-card-bg rbg-3"><img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=800" alt="Partenariat" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} /></div>
        <div className="une-card-overlay"></div>
        <div className="une-card-content">
          <div className="une-card-label"><span className="cat-badge cat-partenariat">Partenariat</span></div>
          <h3 className="une-card-title">Orange signe : 50 bourses annuelles pour nos étudiants en informatique</h3>
          <div className="une-card-meta"><span>12 fév. 2025</span></div>
        </div>
      </Link>

      {/* Article mid 3 */}
      <Link href="/actualites" className="une-card mid bg-4">
        <div className="une-deco-num">04</div>
        <div className="une-card-bg rbg-4"><img src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=800" alt="Alumni" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} /></div>
        <div className="une-card-overlay"></div>
        <div className="une-card-content">
          <div className="une-card-label"><span className="cat-badge cat-alumni">Alumni</span></div>
          <h3 className="une-card-title">Oumar Camara fonde IslamTech Guinea depuis Conakry — notre diplôme, son tremplin</h3>
          <div className="une-card-meta"><span>1er fév. 2025</span></div>
        </div>
      </Link>

      {/* Article mid 4 */}
      <Link href="/actualites" className="une-card mid bg-1">
        <div className="une-deco-num">05</div>
        <div className="une-card-bg rbg-1"><img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800" alt="Campus Rufisque" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} /></div>
        <div className="une-card-overlay"></div>
        <div className="une-card-content">
          <div className="une-card-label"><span className="cat-badge cat-event">Événement</span></div>
          <h3 className="une-card-title">Le campus de Rufisque inaugure ses portes — 200 nouvelles places, labo Cisco inclus</h3>
          <div className="une-card-meta"><span>8 fév. 2025</span></div>
        </div>
      </Link>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* INTERVIEW GRAND FORMAT */}
<section className="section interview-section">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-actualites-inl-005">
      <div className="eyelet"><div className="el-line"></div><span className="el-txt">Grand entretien</span></div>
      <h2 className="s-title">L'<em>interview</em> de la semaine</h2>
    </div>

    <div className="interview-layout">
      <div className="interview-visual">
        <div className="interview-visual-pattern"></div>
        <div className="interview-visual-glow"></div>
        <div className="interview-avatar">
          <div className="interview-avatar-circle">👨‍💼</div>
          <div className="interview-name">Moussa Thiongane</div>
          <div className="interview-role">Chef de projet Digital — Sonatel</div>
          <div className="interview-promo">Promotion 2018 · Licence Hifz &amp; Informatique</div>
        </div>
      </div>

      <div className="interview-body">
        <div className="interview-label">Grand entretien alumni</div>
        <h2 className="interview-h2">« Je code en récitant <em>Al-Baqara</em> — c'est ma façon d'être au monde »</h2>

        <div className="interview-pullquote">
          <blockquote>« Daara Taysiroul Hassir ne m'a pas seulement appris à programmer. Elle m'a appris à penser — avec la rigueur de l'ingénieur et la profondeur de l'homme de foi. »</blockquote>
        </div>

        <div className="interview-qa">
          <div>
            <p className="iq">Comment conciliez-vous votre foi et votre carrière tech au quotidien ?</p>
            <p className="ia">Ce n'est pas une conciliation — c'est une unité. Avant chaque réunion importante, je récite Al-Fatiha. Avant un débogage complexe, je me rappelle le verset «&#8239;Et avec la difficulté vient l'aisance&#8239;». Mon rapport au code est structuré par ma vision islamique du monde.</p>
          </div>
          <div>
            <p className="iq">Quel souvenir gardez-vous de la daara qui vous a le plus formé ?</p>
            <p className="ia">Les sessions de Hifz à 5h du matin. Cette discipline de se lever avant le soleil pour mémoriser — elle structure encore aujourd'hui ma façon d'aborder les projets complexes. La mémorisation coranique m'a donné une mémoire et une patience exceptionnelles.</p>
          </div>
          <div>
            <p className="iq">Un message aux jeunes qui hésitent entre une école «&#8239;classique&#8239;» et Daara Taysiroul Hassir ?</p>
            <p className="ia">Ne choisissez pas entre votre identité et votre avenir. Daara Taysiroul Hassir prouve que vous pouvez être les deux. Je manage aujourd'hui une équipe de 15 personnes chez Sonatel, et je suis hafiz du Coran. Ce n'est pas un hasard.</p>
          </div>
        </div>

        <div className="daara-taysiroul-hassir-actualites-inl-006">
          <Link href="/actualites" className="btn-gold">Lire l'interview complète</Link>
          <Link href="/actualites" className="btn-outline">Tous les portraits</Link>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* ÉVÉNEMENTS À VENIR */}
<section className="section events-section" id="events">
  <div className="s-inner">
    <div className="events-layout">
      <div>
        <div className="eyelet"><div className="el-line"></div><span className="el-txt">Agenda & calendrier</span></div>
        <h2 className="s-title daara-taysiroul-hassir-actualites-inl-007">Événements <em>à venir</em></h2>

        <div className="events-timeline">
          <div className="event-item">
            <div className="event-date-col">
              <div className="event-day">22</div>
              <div className="event-month">Mars</div>
              <div className="event-year">2025</div>
            </div>
            <div className="event-body">
              <div className="event-type">Conférence</div>
              <div className="event-title">Islam &amp; Intelligence Artificielle — les enjeux éthiques pour les développeurs musulmans</div>
              <div className="event-desc">Une conférence inédite animée par des experts internationaux sur les questions de biais algorithmiques, de halal dans le numérique et du rôle des ingénieurs musulmans dans la tech mondiale.</div>
              <div className="event-meta">
                <span className="event-meta-item">📍 Campus Plateau &amp; en ligne</span>
                <span className="event-meta-item">⏱ 14h–18h</span>
                <span className="event-meta-item">👥 Places limitées</span>
                <span className="event-status open">Inscription ouverte</span>
              </div>
            </div>
          </div>

          <div className="event-item">
            <div className="event-date-col">
              <div className="event-day">05</div>
              <div className="event-month">Avr.</div>
              <div className="event-year">2025</div>
            </div>
            <div className="event-body">
              <div className="event-type">Hackathon</div>
              <div className="event-title">Al-Mubtakir Hackathon 3.0 — 48h pour coder l'avenir islamique numérique</div>
              <div className="event-desc">Le hackathon interne annuel de Daara Taysiroul Hassir revient pour sa 3ème édition. Thème : applications au service des mosquées, des associations islamiques et des communautés. Prix en bourses d'études.</div>
              <div className="event-meta">
                <span className="event-meta-item">📍 Tous campus</span>
                <span className="event-meta-item">⏱ 72h non-stop</span>
                <span className="event-meta-item">🏆 10 000 FCFA de prix</span>
                <span className="event-status open">Équipes ouvertes</span>
              </div>
            </div>
          </div>

          <div className="event-item">
            <div className="event-date-col">
              <div className="event-day">26</div>
              <div className="event-month">Avr.</div>
              <div className="event-year">2025</div>
            </div>
            <div className="event-body">
              <div className="event-type">Journée portes ouvertes</div>
              <div className="event-title">JPO Printemps 2025 — Découvrez nos campus et rencontrez nos enseignants</div>
              <div className="event-desc">Visite guidée des 8 campus, rencontres avec les cheikhs et professeurs, présentation de tous les programmes 2025–2026 et informations sur les bourses disponibles.</div>
              <div className="event-meta">
                <span className="event-meta-item">📍 8 campus simultanément</span>
                <span className="event-meta-item">⏱ 09h–17h</span>
                <span className="event-status soon">Bientôt</span>
              </div>
            </div>
          </div>

          <div className="event-item">
            <div className="event-date-col">
              <div className="event-day">15</div>
              <div className="event-month">Juin</div>
              <div className="event-year">2025</div>
            </div>
            <div className="event-body">
              <div className="event-type">Cérémonie</div>
              <div className="event-title">Clôture de l'année académique &amp; Remise des certificats intermédiaires</div>
              <div className="event-desc">Soirée de clôture avec récitations coraniques des étudiants, remise des attestations de niveau, gala annuel et annonces pour l'année 2025–2026.</div>
              <div className="event-meta">
                <span className="event-meta-item">📍 Campus Plateau</span>
                <span className="event-meta-item">⏱ 18h–22h</span>
                <span className="event-meta-item">👨‍👩‍👧 Familles invitées</span>
                <span className="event-status soon">À venir</span>
              </div>
            </div>
          </div>

          <div className="event-item">
            <div className="event-date-col">
              <div className="event-day">28</div>
              <div className="event-month">Sep.</div>
              <div className="event-year">2025</div>
            </div>
            <div className="event-body">
              <div className="event-type">Rentrée académique</div>
              <div className="event-title">Rentrée 2025–2026 — Semaine d'intégration pour les nouveaux étudiants</div>
              <div className="event-desc">Accueil des nouveaux étudiants, présentation des équipes, remise des kits pédagogiques, cérémonie de bienvenue avec les cheikhs et première séance de Hifz.</div>
              <div className="event-meta">
                <span className="event-meta-item">📍 Tous campus</span>
                <span className="event-meta-item">⏱ Toute la semaine</span>
                <span className="event-status soon">Inscriptions ouvertes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mini calendrier */}
      <div>
        <div className="mini-calendar">
          <div className="cal-header">
            <span className="cal-month">Mars 2025</span>
            <div className="cal-nav">
              <button className="cal-nav-btn">‹</button>
              <button className="cal-nav-btn">›</button>
            </div>
          </div>
          <div className="cal-days-header">
            <div className="cal-day-label">Lu</div>
            <div className="cal-day-label">Ma</div>
            <div className="cal-day-label">Me</div>
            <div className="cal-day-label">Je</div>
            <div className="cal-day-label">Ve</div>
            <div className="cal-day-label">Sa</div>
            <div className="cal-day-label">Di</div>
          </div>
          <div className="cal-grid">
            <div className="cal-day prev-month">24</div>
            <div className="cal-day prev-month">25</div>
            <div className="cal-day prev-month">26</div>
            <div className="cal-day prev-month">27</div>
            <div className="cal-day prev-month">28</div>
            <div className="cal-day">1</div>
            <div className="cal-day">2</div>
            <div className="cal-day">3</div>
            <div className="cal-day">4</div>
            <div className="cal-day">5</div>
            <div className="cal-day">6</div>
            <div className="cal-day">7</div>
            <div className="cal-day">8</div>
            <div className="cal-day">9</div>
            <div className="cal-day">10</div>
            <div className="cal-day">11</div>
            <div className="cal-day">12</div>
            <div className="cal-day">13</div>
            <div className="cal-day">14</div>
            <div className="cal-day">15</div>
            <div className="cal-day">16</div>
            <div className="cal-day">17</div>
            <div className="cal-day">18</div>
            <div className="cal-day">19</div>
            <div className="cal-day">20</div>
            <div className="cal-day today selected">21</div>
            <div className="cal-day has-event">22</div>
            <div className="cal-day">23</div>
            <div className="cal-day">24</div>
            <div className="cal-day">25</div>
            <div className="cal-day">26</div>
            <div className="cal-day">27</div>
            <div className="cal-day">28</div>
            <div className="cal-day">29</div>
            <div className="cal-day">30</div>
            <div className="cal-day">31</div>
          </div>
          <div className="cal-legend">
            <div className="cal-leg-item"><div className="cal-leg-dot daara-taysiroul-hassir-actualites-inl-008"></div>Aujourd'hui</div>
            <div className="cal-leg-item"><div className="cal-leg-dot daara-taysiroul-hassir-actualites-inl-009"></div>Événement</div>
          </div>
        </div>

        {/* Prochains events mini */}
        <div className="daara-taysiroul-hassir-actualites-inl-010">
          <div className="daara-taysiroul-hassir-actualites-inl-011">
            <span className="daara-taysiroul-hassir-actualites-inl-012">Prochainement</span>
          </div>
          <div className="daara-taysiroul-hassir-actualites-inl-013">
            <div className="daara-taysiroul-hassir-actualites-inl-014">22 mars</div>
            <div className="daara-taysiroul-hassir-actualites-inl-015">Conférence Islam &amp; IA</div>
          </div>
          <div className="daara-taysiroul-hassir-actualites-inl-013">
            <div className="daara-taysiroul-hassir-actualites-inl-014">5–7 avril</div>
            <div className="daara-taysiroul-hassir-actualites-inl-015">Hackathon Al-Mubtakir 3.0</div>
          </div>
          <div className="daara-taysiroul-hassir-actualites-inl-016">
            <div className="daara-taysiroul-hassir-actualites-inl-014">26 avril</div>
            <div className="daara-taysiroul-hassir-actualites-inl-015">Journée Portes Ouvertes Printemps</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* REPORTAGE PHOTO */}
<section className="section reportage-section">
  <div className="s-inner">
    <div className="reportage-header">
      <div className="reportage-header-text">
        <div className="eyelet"><div className="el-line"></div><span className="el-txt">Galerie reportage</span></div>
        <h2 className="s-title">GOV'ATHON 2025 — <em>en images</em></h2>
        <p>48 heures de création intense, de prière et de code. Notre équipe photo a capturé chaque moment de cette aventure historique.</p>
      </div>
      <div className="daara-taysiroul-hassir-actualites-inl-017">
        <Link href="/actualites" className="btn-gold">Voir le reportage complet</Link>
        <Link href="/contact" className="btn-outline">Télécharger le dossier de presse</Link>
      </div>
    </div>

    <div className="reportage-mosaic">
      <div className="rep-item rbg-1">
        <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800" alt="Le podium — la victoire" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
        <div className="rep-corner"></div>
        <div className="rep-overlay"></div>
        <div className="rep-label">Le podium — la victoire</div>
      </div>
      <div className="rep-item rbg-2">
        <img src="https://images.unsplash.com/photo-1555949963-aa79dcee57d5?auto=format&fit=crop&q=80&w=800" alt="Nuit de codage — 3h du matin" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
        <div className="rep-corner"></div>
        <div className="rep-overlay"></div>
        <div className="rep-label">Nuit de codage — 3h du matin</div>
      </div>
      <div className="rep-item rbg-3">
        <img src="https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&q=80&w=800" alt="Salat Al-Fajr entre deux sprints" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
        <div className="rep-corner"></div>
        <div className="rep-overlay"></div>
        <div className="rep-label">Salat Al-Fajr entre deux sprints</div>
      </div>
      <div className="rep-item rbg-4">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" alt="Présentation devant le jury" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
        <div className="rep-corner"></div>
        <div className="rep-overlay"></div>
        <div className="rep-label">Présentation devant le jury</div>
      </div>
      <div className="rep-item rbg-5">
        <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" alt="Remise du chèque au Ministère" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
        <div className="rep-corner"></div>
        <div className="rep-overlay"></div>
        <div className="rep-label">Remise du chèque au Ministère</div>
      </div>
      <div className="rep-item rbg-6">
        <img src="https://images.unsplash.com/photo-1523580494112-071dcb85170d?auto=format&fit=crop&q=80&w=800" alt="Célébration au campus" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
        <div className="rep-corner"></div>
        <div className="rep-overlay"></div>
        <div className="rep-label">Célébration au campus</div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* PORTRAITS ALUMNI */}
<section className="section alumni-section">
  <div className="s-inner">
    <div className="eyelet"><div className="el-line"></div><span className="el-txt">Portraits &amp; témoignages</span></div>
    <h2 className="s-title">Ils sont <em>Daara Taysiroul Hassir</em></h2>
    <p className="daara-taysiroul-hassir-actualites-inl-018">Chaque diplômé est une preuve vivante que l'excellence islamique et l'excellence technologique ne sont pas seulement compatibles — elles se renforcent.</p>

    <div className="alumni-grid">
      <Link href="/actualites" className="alumni-card">
        <div className="alumni-promo">Promo 2018</div>
        <div className="alumni-avatar">👨‍💼</div>
        <div className="alumni-name">Moussa Thiongane</div>
        <div className="alumni-role">Chef de projet Digital — Sonatel</div>
        <blockquote className="alumni-quote">« Je code en récitant Al-Baqara. C'est ma façon d'être au monde. »</blockquote>
        <div className="alumni-fact">Hafiz complet · Master Informatique UCAD · 15 personnes sous sa direction · Coache les étudiants de la daara le jeudi soir.</div>
        <div className="alumni-deco-num">18</div>
      </Link>
      <Link href="/actualites" className="alumni-card">
        <div className="alumni-promo">Promo 2020</div>
        <div className="alumni-avatar">👩‍💻</div>
        <div className="alumni-name">Aïssatou Diallo</div>
        <div className="alumni-role">Ingénieure Géomaticienne — ANSD</div>
        <blockquote className="alumni-quote">« 20 juz mémorisés et les données géographiques de tout le Sénégal dans mes mains. »</blockquote>
        <div className="alumni-fact">Première femme hafiz de sa promotion · Cartographie les zones rurales du Sénégal · Prépare un Master à Paris-Saclay en 2026.</div>
        <div className="alumni-deco-num">20</div>
      </Link>
      <Link href="/actualites" className="alumni-card">
        <div className="alumni-promo">Promo 2022</div>
        <div className="alumni-avatar">👨‍💻</div>
        <div className="alumni-name">Oumar Camara</div>
        <div className="alumni-role">Fondateur — IslamTech Guinea</div>
        <blockquote className="alumni-quote">« J'ai quitté Conakry pour apprendre. Je suis revenu pour construire. »</blockquote>
        <div className="alumni-fact">A lancé une plateforme d'éducation islamique IA pour la Guinée · 8 000 utilisateurs en 18 mois · Lauréat AfriTech Innovation 2024.</div>
        <div className="alumni-deco-num">22</div>
      </Link>
    </div>
  </div>
</section>

{/* LOAD MORE */}
<div className="load-more-section">
  <button className="load-more-btn" data-action="set-loading-label" data-loading-label="Chargement?" data-default-label="Voir plus d'articles" data-delay="1500">Voir plus d'articles</button>
  <div className="load-more-count">Affichage de 12 articles sur 42 · Page 1 sur 4</div>
</div>

{/* CTA FINAL */}
<section className="cta-section">
  <div className="cta-glow"></div>
  <div className="cta-rings"><div className="cta-ring"></div><div className="cta-ring"></div><div className="cta-ring"></div></div>
  <div className="cta-inner">
    <span className="cta-ar">وَقُل رَّبِّ زِدْنِي عِلْمًا</span>
    <span className="cta-ar-fr">« Seigneur, augmente ma science » — Ta-Ha, 20:114</span>
    <div className="cta-line"></div>
    <h2>Rejoignez <em>l'aventure</em></h2>
    <p>Ces histoires pourraient être les vôtres. Daara Taysiroul Hassir forme chaque année des ingénieurs qui récitent, des hafiz qui codent, des bâtisseurs de l'Afrique numérique. Rentrée octobre 2025.</p>
    <div className="cta-btns">
      <Link href="/inscription" className="btn-gold">S'inscrire — Rentrée 2025</Link>
      <Link href="/contact" className="btn-outline">S'abonner à la newsletter</Link>
    </div>
  </div>
</section>

{/* FOOTER */}

    </main>
  );
}

// force reload