'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Bibliotheque() {
  const [readerOpen, setReaderOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Toutes les ressources');
  const [activeLang, setActiveLang] = useState('');
  const [activeAccess, setActiveAccess] = useState('Toutes les ressources');
  const [activeTag, setActiveTag] = useState('');
  const [addModalOpen, setAddModalOpen] = useState(false);

  const isVisible = (cat: string, lang: string, access: string, tags: string[]) => {
    let catMatch = true;
    if (activeCategory !== 'Toutes les ressources') {
      const catMap: Record<string, string> = {
        'isl': 'Sciences islamiques',
        'cours': 'Cours & pédagogie',
        'hadith': 'Hadith & Sunnah',
        'tech': 'Informatique & Tech',
        'tafsir': 'Tafsir & Coran',
        'hist': 'Histoire islamique'
      };
      catMatch = activeCategory === catMap[cat];
    }
    
    let langMatch = true;
    if (activeLang) {
      langMatch = lang.includes(activeLang);
    }
    
    let accessMatch = true;
    if (activeAccess === 'Accès libre 🟢') {
      accessMatch = access === 'libre';
    } else if (activeAccess === 'Inscrits uniquement ⭐') {
      accessMatch = access === 'inscrits';
    }
    
    let tagMatch = true;
    if (activeTag) {
      tagMatch = tags.includes(activeTag);
    }
    
    return catMatch && langMatch && accessMatch && tagMatch;
  };

  return (
    <main className="page-biblio">
{/* ═══ HERO ═══ */}
<section className="biblio-hero">
  <div className="biblio-hero-bg"></div>
  {/* Étagères décoratives */}
  <div className="biblio-hero-shelves" aria-hidden="true">
    <div className="shelf daara-taysiroul-hassir-bibliotheque-inl-001"></div>
    <div className="shelf daara-taysiroul-hassir-bibliotheque-inl-002"></div>
    <div className="shelf daara-taysiroul-hassir-bibliotheque-inl-003"></div>
    <div className="shelf daara-taysiroul-hassir-bibliotheque-inl-004"></div>
    <div className="daara-taysiroul-hassir-bibliotheque-inl-005">
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-006"></div>
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-007"></div>
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-008"></div>
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-009"></div>
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-010"></div>
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-011"></div>
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-012"></div>
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-013"></div>
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-014"></div>
      <div className="book-spine daara-taysiroul-hassir-bibliotheque-inl-015"></div>
    </div>
  </div>

  <div className="biblio-hero-content">
    <div>
      <div className="biblio-hero-label">المَكتَبَة الرَّقمِيَّة — La Bibliothèque numérique</div>
      <h1 className="biblio-hero-h1">
        Biblio-
        <em>thèque</em>
        <span className="sub">Taysiroul Hassir</span>
      </h1>
      <p className="biblio-hero-desc">Plus de 1 400 ressources soigneusement sélectionnées — ouvrages islamiques, supports pédagogiques, références de hadith et ressources technologiques. Lisez, apprenez, mémorisez. La connaissance est un trésor que rien n'efface.</p>
      <div className="biblio-hero-stats">
        <div className="hs"><span className="hs-n">1 400+</span><span className="hs-l">Ressources</span></div>
        <div className="hs"><span className="hs-n">280</span><span className="hs-l">Accès libre</span></div>
        <div className="hs"><span className="hs-n">18</span><span className="hs-l">Collections</span></div>
        <div className="hs"><span className="hs-n">7</span><span className="hs-l">Langues</span></div>
      </div>
      <div className="biblio-hero-btns">
        <a href="#catalogue" className="btn-gold">Parcourir le catalogue</a>
        <a href="#collections" className="btn-out">Voir les collections</a>
      </div>
    </div>
  </div>
</section>

{/* ═══ HADITH DU JOUR ═══ */}
<section className="hadith-section sec daara-taysiroul-hassir-bibliotheque-inl-016">
  <div className="hadith-bg"></div>
  <div className="hadith-inner inner">
    <div className="hadith-ornament">
      <div className="ho-line"></div>
      <div className="ho-diamond"></div>
      <span className="daara-taysiroul-hassir-bibliotheque-inl-017">حَدِيث اليَوم · Hadith du jour</span>
      <div className="ho-diamond"></div>
      <div className="ho-line r"></div>
    </div>

    <div id="hadith-display">
      <div className="hadith-ar" id="h-ar">مَنْ سَلَكَ طَرِيقًا يَلتَمِسُ فِيهِ عِلمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الجَنَّة</div>
      <div className="hadith-fr" id="h-fr">« Celui qui emprunte un chemin pour y chercher un savoir, Allah lui facilite par cela un chemin vers le Paradis. »</div>
      <div className="hadith-ref" id="h-ref">Sahih Muslim · Livre de dhikr et du'a · Hadith 2699 · Rapporté par Abu Hurayra (رضي الله عنه)</div>
    </div>

    <div className="hadith-nav">
      <button className="hadith-btn">←</button>
      <div className="hadith-dots" id="h-dots">
        <div className="h-dot active"></div>
        <div className="h-dot"></div>
        <div className="h-dot"></div>
        <div className="h-dot"></div>
        <div className="h-dot"></div>
      </div>
      <button className="hadith-btn">→</button>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* ═══ BARRE RECHERCHE + FILTRES ═══ */}
<div className="search-bar-section">
  <div className="search-bar-inner">
    <div className="search-field">
      <input type="text" id="search-input" placeholder="🔍  Rechercher un titre, auteur, sujet…" />
      <span className="search-icon">↵</span>
    </div>
    <div className="filter-chips">
      <button className="chip active">Tout</button>
      <button className="chip">📗 Islamiques</button>
      <button className="chip">📚 Cours</button>
      <button className="chip">📿 Hadith</button>
      <button className="chip">💻 Tech</button>
      <button className="chip">✨ Tafsir</button>
      <button className="chip">🏛️ Histoire</button>
    </div>
    <select className="sort-select">
      <option value="recent">Plus récents</option>
      <option value="popular">Plus populaires</option>
      <option value="alpha">A → Z</option>
      <option value="pages">Nb. pages</option>
    </select>
    <div className="view-toggle">
      <button className="view-btn active" id="btn-grid" title="Vue grille">⊞</button>
      <button className="view-btn" id="btn-list" title="Vue liste">☰</button>
    </div>
  </div>
</div>

{/* ═══ CATALOGUE ═══ */}
<div className="catalogue-section" id="catalogue">
  <div className="catalogue-layout">

    {/* Sidebar */}
    <aside className="cat-sidebar">
      <div className="sidebar-section">
        <div className="sidebar-title">Catégories</div>
        {[
          { name: 'Toutes les ressources', count: '1 428', colorClass: 'daara-taysiroul-hassir-bibliotheque-inl-018' },
          { name: 'Sciences islamiques', count: '384', colorClass: 'daara-taysiroul-hassir-bibliotheque-inl-019' },
          { name: 'Cours & pédagogie', count: '312', colorClass: 'daara-taysiroul-hassir-bibliotheque-inl-020' },
          { name: 'Hadith & Sunnah', count: '198', colorClass: 'daara-taysiroul-hassir-bibliotheque-inl-021' },
          { name: 'Informatique & Tech', count: '256', colorClass: 'daara-taysiroul-hassir-bibliotheque-inl-022' },
          { name: 'Tafsir & Coran', count: '144', colorClass: 'daara-taysiroul-hassir-bibliotheque-inl-023' },
          { name: 'Histoire islamique', count: '134', colorClass: 'daara-taysiroul-hassir-bibliotheque-inl-024' },
        ].map(cat => (
          <div 
            key={cat.name}
            className={`cat-item ${activeCategory === cat.name ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.name)}
          >
            <div className="cat-item-left">
              <div className={`cat-dot ${cat.colorClass}`}></div>
              <span className="cat-name">{cat.name}</span>
            </div>
            <span className="cat-count">{cat.count}</span>
          </div>
        ))}
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">Langue</div>
        {[
          { name: 'Français', emoji: '🇫🇷', count: '680' },
          { name: 'عربي', emoji: '🇸🇦', count: '520' },
          { name: 'English', emoji: '🇬🇧', count: '148' },
          { name: 'Wolof / Pulaar', emoji: '🌍', count: '80' },
        ].map(lang => (
          <div 
            key={lang.name}
            className={`cat-item ${activeLang === lang.name ? 'active-lang active' : ''}`}
            onClick={() => setActiveLang(activeLang === lang.name ? '' : lang.name)}
          >
            <div className="cat-item-left">
              <span className="daara-taysiroul-hassir-bibliotheque-inl-025">{lang.emoji}</span>
              <span className="cat-name">{lang.name}</span>
            </div>
            <span className="cat-count">{lang.count}</span>
          </div>
        ))}
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">Accès</div>
        <div className="access-filter">
          {[
            'Toutes les ressources',
            'Accès libre 🟢',
            'Inscrits uniquement ⭐'
          ].map(acc => (
            <div 
              key={acc}
              className={`acc-item ${activeAccess === acc ? 'active' : ''}`}
              onClick={() => setActiveAccess(acc)}
            >
              <div className="acc-radio"><div className="acc-radio-inner"></div></div>
              <span className="acc-label">{acc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">Tags populaires</div>
        <div className="tag-cloud">
          {['Tajwid', 'Fiqh', 'Python', 'Aqida', 'Hadith', 'Sirah', 'IA', 'Quran', 'Usul', 'Linux', 'Sarf', 'Nahw'].map(tag => (
            <span 
              key={tag}
              className={`tag-pill ${activeTag === tag ? 'active' : ''}`}
              onClick={() => setActiveTag(activeTag === tag ? '' : tag)}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </aside>

    {/* Zone livres */}
    <div className="books-area" id="books-area">
      <div className="books-area-header">
        <div className="books-count">Affichage de <strong>1 428</strong> ressources</div>
        <div className="active-filters">
          <span className="af-badge">Toutes catégories ✕</span>
          <span className="af-badge">Tous accès ✕</span>
        </div>
      </div>

      <div className="books-grid" id="books-grid">

        {/* Livre 1 */}
        {isVisible('isl', 'Français عربي', 'inscrits', ['Fiqh', 'Aqida']) && (
        <div className="book-card" data-cat="isl">
          <div className="book-spine-deco daara-taysiroul-hassir-bibliotheque-inl-019"></div>
          <div className="book-cover daara-taysiroul-hassir-bibliotheque-inl-050">
            <div className="bc-pattern"></div>
            <div className="bc-glow daara-taysiroul-hassir-bibliotheque-inl-051"></div>
            <span className="bc-icon">📜</span>
            <div className="bc-badges"><span className="bc-badge">Inscrits</span></div>
          </div>
          <div className="book-info">
            <div className="bi-cat daara-taysiroul-hassir-bibliotheque-inl-052">📗 Sciences islamiques · Aqida</div>
            <div className="bi-title">Al-Aqida At-Tahawiyya</div>
            <div className="bi-author">Imam Abu Jafar at-Tahawi (853–933)</div>
            <div className="bi-desc">Le traité fondamental sur les croyances islamiques. Une synthèse claire et consensuelle de l'orthodoxie sunnite.</div>
          </div>
          <div className="book-footer">
            <div className="bf-stats"><span className="bf-stat">📄 142 p.</span><span className="bf-stat">⭐ 4.8</span><span className="bf-stat">👁 8.7k</span></div>
            <button className="bf-action daara-taysiroul-hassir-bibliotheque-inl-053">Lire</button>
          </div>
        </div>
        )}

        {/* Livre 2 */}
        {isVisible('cours', 'Français', 'inscrits', ['Python', 'IA', 'Informatique']) && (
        <div className="book-card" data-cat="cours">
          <div className="book-spine-deco daara-taysiroul-hassir-bibliotheque-inl-020"></div>
          <div className="book-cover daara-taysiroul-hassir-bibliotheque-inl-030">
            <div className="bc-pattern"></div>
            <div className="bc-glow daara-taysiroul-hassir-bibliotheque-inl-031"></div>
            <span className="bc-icon">🤖</span>
            <div className="bc-badges"><span className="bc-badge">Inscrits</span><span className="bc-badge new">Nouveau</span></div>
          </div>
          <div className="book-info">
            <div className="bi-cat daara-taysiroul-hassir-bibliotheque-inl-032">🤖 Informatique · Python</div>
            <div className="bi-title">Python pour l'IslamTech</div>
            <div className="bi-author">M. Ibrahima Sow · Daara Taysiroul Hassir, 2024</div>
            <div className="bi-desc">Manuel complet pour apprendre Python en construisant des projets liés aux horaires de prière et API islamiques.</div>
          </div>
          <div className="book-footer">
            <div className="bf-stats"><span className="bf-stat">📄 380 p.</span><span className="bf-stat">⭐ 4.8</span><span className="bf-stat">👁 5.2k</span></div>
            <button className="bf-action daara-taysiroul-hassir-bibliotheque-inl-033">Lire</button>
          </div>
        </div>
        )}

        {/* Livre 3 */}
        {isVisible('hadith', 'Français عربي', 'libre', ['Hadith', 'Sunnah']) && (
        <div className="book-card" data-cat="hadith">
          <div className="book-spine-deco daara-taysiroul-hassir-bibliotheque-inl-021"></div>
          <div className="book-cover daara-taysiroul-hassir-bibliotheque-inl-034">
            <div className="bc-pattern"></div>
            <div className="bc-glow daara-taysiroul-hassir-bibliotheque-inl-035"></div>
            <span className="bc-icon">📿</span>
            <div className="bc-badges"><span className="bc-badge libre">Libre</span></div>
          </div>
          <div className="book-info">
            <div className="bi-cat daara-taysiroul-hassir-bibliotheque-inl-036">📿 Hadith · Sunnah</div>
            <div className="bi-title">Sahih Al-Bukhari — Sélection commentée</div>
            <div className="bi-author">Imam Muhammad Al-Bukhari (810–870)</div>
            <div className="bi-desc">Sélection de 500 hadiths parmi les plus authentiques, avec chaîne de transmission complète et annotations pédagogiques.</div>
          </div>
          <div className="book-footer">
            <div className="bf-stats"><span className="bf-stat">📄 500 hadiths</span><span className="bf-stat">⭐ 5.0</span><span className="bf-stat">👁 18.1k</span></div>
            <button className="bf-action daara-taysiroul-hassir-bibliotheque-inl-037">Lire</button>
          </div>
        </div>
        )}

        {/* Livre 4 */}
        {isVisible('tech', 'Français', 'inscrits', ['IA', 'Tech', 'Usul']) && (
        <div className="book-card" data-cat="tech">
          <div className="book-spine-deco daara-taysiroul-hassir-bibliotheque-inl-022"></div>
          <div className="book-cover daara-taysiroul-hassir-bibliotheque-inl-038">
            <div className="bc-pattern"></div>
            <div className="bc-glow daara-taysiroul-hassir-bibliotheque-inl-039"></div>
            <span className="bc-icon">✨</span>
            <div className="bc-badges"><span className="bc-badge">Inscrits</span></div>
          </div>
          <div className="book-info">
            <div className="bi-cat daara-taysiroul-hassir-bibliotheque-inl-040">🤖 IA · Éthique islamique</div>
            <div className="bi-title">IA & Maqasid Al-Sharia</div>
            <div className="bi-author">Dr. Aminata Diallo - INRIA / Daara Taysiroul Hassir, 2025</div>
            <div className="bi-desc">Premier ouvrage en français sur l'intelligence artificielle vue à travers le prisme des finalités de la charia islamique.</div>
          </div>
          <div className="book-footer">
            <div className="bf-stats"><span className="bf-stat">📄 290 p.</span><span className="bf-stat">⭐ 4.9</span><span className="bf-stat">👁 3.8k</span></div>
            <button className="bf-action daara-taysiroul-hassir-bibliotheque-inl-041">Lire</button>
          </div>
        </div>
        )}

        {/* Livre 5 */}
        {isVisible('tafsir', 'Français عربي', 'libre', ['Quran', 'Tafsir']) && (
        <div className="book-card" data-cat="tafsir">
          <div className="book-spine-deco daara-taysiroul-hassir-bibliotheque-inl-023"></div>
          <div className="book-cover daara-taysiroul-hassir-bibliotheque-inl-042">
            <div className="bc-pattern"></div>
            <div className="bc-glow daara-taysiroul-hassir-bibliotheque-inl-043"></div>
            <span className="bc-icon">🏛️</span>
            <div className="bc-badges"><span className="bc-badge libre">Libre</span></div>
          </div>
          <div className="book-info">
            <div className="bi-cat daara-taysiroul-hassir-bibliotheque-inl-044">✨ Tafsir · Coran</div>
            <div className="bi-title">Tafsir Ibn Kathir (Vol. 1)</div>
            <div className="bi-author">Imam Imad ad-Din Ibn Kathir (1301–1373)</div>
            <div className="bi-desc">L'une des exégèses coraniques les plus reconnues, basée sur l'explication du Coran par le Coran lui-même et par la Sunnah authentique.</div>
          </div>
          <div className="book-footer">
            <div className="bf-stats"><span className="bf-stat">📄 842 p.</span><span className="bf-stat">⭐ 5.0</span><span className="bf-stat">👁 22.1k</span></div>
            <button className="bf-action daara-taysiroul-hassir-bibliotheque-inl-045">Lire</button>
          </div>
        </div>
        )}

        {/* Livre 6 */}
        {isVisible('hist', 'Français', 'libre', ['Sirah', 'Histoire']) && (
        <div className="book-card" data-cat="hist">
          <div className="book-spine-deco daara-taysiroul-hassir-bibliotheque-inl-024"></div>
          <div className="book-cover daara-taysiroul-hassir-bibliotheque-inl-046">
            <div className="bc-pattern"></div>
            <div className="bc-glow daara-taysiroul-hassir-bibliotheque-inl-047"></div>
            <span className="bc-icon">🐍</span>
            <div className="bc-badges"><span className="bc-badge libre">Libre</span></div>
          </div>
          <div className="book-info">
            <div className="bi-cat daara-taysiroul-hassir-bibliotheque-inl-048">🏛️ Histoire islamique</div>
            <div className="bi-title">La Sirah prophétique</div>
            <div className="bi-author">Cheikh Safi-ur-Rahman al-Mubarakpuri</div>
            <div className="bi-desc">La biographie scellée (Ar-Raheeq Al-Makhtum) - Étude détaillée et primée de la vie du Prophète Muhammad ﷺ.</div>
          </div>
          <div className="book-footer">
            <div className="bf-stats"><span className="bf-stat">📄 592 p.</span><span className="bf-stat">⭐ 4.9</span><span className="bf-stat">👁 15.3k</span></div>
            <button className="bf-action daara-taysiroul-hassir-bibliotheque-inl-049">Lire</button>
          </div>
        </div>
        )}

        {/* Livre 7 */}
        {isVisible('isl', 'Français عربي', 'inscrits', ['Nahw', 'Sarf', 'Langue arabe']) && (
        <div className="book-card" data-cat="isl">
          <div className="book-spine-deco daara-taysiroul-hassir-bibliotheque-inl-019"></div>
          <div className="book-cover daara-taysiroul-hassir-bibliotheque-inl-026">
            <div className="bc-pattern"></div>
            <div className="bc-glow daara-taysiroul-hassir-bibliotheque-inl-050"></div>
            <span className="bc-icon">✒️</span>
            <div className="bc-badges"><span className="bc-badge premium">⭐ Inscrits</span></div>
          </div>
          <div className="book-info">
            <div className="bi-cat daara-taysiroul-hassir-bibliotheque-inl-028">✒️ Langue arabe · Grammaire</div>
            <div className="bi-title">Grammaire Arabe — Niveau Intermédiaire</div>
            <div className="bi-author">Ustaza Khadija Mbaye · Daara Taysiroul Hassir, 2023</div>
            <div className="bi-desc">Nahw et Sarf de niveau intermédiaire, avec exercices progressifs, textes authentiques et lexique coranique intégré.</div>
          </div>
          <div className="book-footer">
            <div className="bf-stats"><span className="bf-stat">📄 248 p.</span><span className="bf-stat">⭐ 4.7</span><span className="bf-stat">👁 6.8k</span></div>
            <button className="bf-action daara-taysiroul-hassir-bibliotheque-inl-029" data-stop-propagation="true">Lire</button>
          </div>
        </div>
        )}

        {/* Livre 8 */}
        {isVisible('tech', 'Français', 'inscrits', ['Linux', 'Systèmes', 'Tech']) && (
        <div className="book-card" data-cat="tech">
          <div className="book-spine-deco daara-taysiroul-hassir-bibliotheque-inl-022"></div>
          <div className="book-cover daara-taysiroul-hassir-bibliotheque-inl-038">
            <div className="bc-pattern"></div>
            <div className="bc-glow daara-taysiroul-hassir-bibliotheque-inl-051"></div>
            <span className="bc-icon">🐧</span>
            <div className="bc-badges"><span className="bc-badge premium">⭐ Inscrits</span></div>
          </div>
          <div className="book-info">
            <div className="bi-cat daara-taysiroul-hassir-bibliotheque-inl-040">💻 Informatique · Systèmes</div>
            <div className="bi-title">Linux & Réseaux — Guide pratique</div>
            <div className="bi-author">Dr. Ibrahima Cissé · Daara Taysiroul Hassir, 2024</div>
            <div className="bi-desc">Administration système Linux, réseaux IP, sécurité informatique. Manuel de référence du BTS Informatique Daara Taysiroul Hassir. Labs pratiques inclus.</div>
          </div>
          <div className="book-footer">
            <div className="bf-stats"><span className="bf-stat">📄 412 p.</span><span className="bf-stat">⭐ 4.8</span><span className="bf-stat">👁 4.1k</span></div>
            <button className="bf-action daara-taysiroul-hassir-bibliotheque-inl-041" data-stop-propagation="true">Lire</button>
          </div>
        </div>
        )}
      </div>

      <div className="daara-taysiroul-hassir-bibliotheque-inl-052">
        <button className="btn-out" onClick={() => setAddModalOpen(true)}>Ajouter une ressource</button>
      </div>
    </div>{/* /books-area */}
  </div>{/* /catalogue-layout */}
</div>

<div className="divider"></div>

{/* ═══ STATS BIBLIOTHÈQUE ═══ */}
<div className="stats-section">
  <div className="stats-grid">
    <div className="stat-item"><span className="stat-num">1 428</span><span className="stat-lbl">Ressources totales</span><span className="stat-ar">كُتُب</span></div>
    <div className="stat-item"><span className="stat-num">280</span><span className="stat-lbl">Accès libre</span><span className="stat-ar">حُرٌّ</span></div>
    <div className="stat-item"><span className="stat-num">7</span><span className="stat-lbl">Langues</span><span className="stat-ar">لُغَات</span></div>
    <div className="stat-item"><span className="stat-num">48k</span><span className="stat-lbl">Lectures / mois</span><span className="stat-ar">قِرَاءَة</span></div>
    <div className="stat-item"><span className="stat-num">18</span><span className="stat-lbl">Collections</span><span className="stat-ar">مَجمُوعَات</span></div>
  </div>
</div>

<div className="divider"></div>

{/* ═══ RESSOURCES EN VEDETTE ═══ */}
<section className="sec featured-section">
  <div className="inner">
    <div className="eyelet"><div className="el-l"></div><span className="el-t">Sélection de la semaine</span></div>
    <h2 className="s-title">Ressources <em>en vedette</em></h2>
    <div className="featured-layout">
      {/* Ressource principale */}
      <div className="feat-main">
        <div className="feat-cover daara-taysiroul-hassir-bibliotheque-inl-053">
          <div className="feat-cover-pattern"></div>
          <div className="daara-taysiroul-hassir-bibliotheque-inl-054"></div>
          <span className="feat-cover-icon">📜</span>
          <span className="feat-badge">Classique fondamental</span>
        </div>
        <div className="feat-info">
          <div className="feat-cat daara-taysiroul-hassir-bibliotheque-inl-028">📗 Sciences islamiques · Spiritualité · Classique</div>
          <div className="feat-title">Ihyaʾ Ulum Al-Din — Revivification des sciences de la religion</div>
          <div className="feat-desc">Le chef-d'œuvre d'Al-Ghazali, considéré comme l'ouvrage islamique le plus important après le Coran et le Hadith. Quatre volumes couvrant le droit, la spiritualité et l'éthique islamique. Traduction française annotée par l'équipe Daara Taysiroul Hassir.</div>
          <div className="feat-meta">
            <span className="feat-mi">✍️ Imam Abu Hamid Al-Ghazali (1058–1111)</span>
            <span className="feat-mi">📄 2 240 pages · 4 volumes</span>
            <span className="feat-mi">⭐ 5.0 · 22 480 lectures</span>
            <span className="feat-mi">🟢 Accès libre</span>
          </div>
        </div>
      </div>

      {/* Ressources secondaires */}
      <div className="feat-secondary">
        <div className="feat-small">
          <div className="feat-small-cover daara-taysiroul-hassir-bibliotheque-inl-034"><span>⚖️</span></div>
          <div className="feat-small-info">
            <div className="feat-small-cat daara-taysiroul-hassir-bibliotheque-inl-036">⚖️ Fiqh · Usul</div>
            <div className="feat-small-title">Usul Al-Fiqh — Introduction à la jurisprudence islamique</div>
            <div className="feat-small-author">Dr. Moustapha Kane · 220 p. · ⭐ 4.8</div>
          </div>
          <div className="feat-small-badge"><span className="bc-badge libre">Libre</span></div>
        </div>
        <div className="feat-small">
          <div className="feat-small-cover daara-taysiroul-hassir-bibliotheque-inl-038"><span>⚛️</span></div>
          <div className="feat-small-info">
            <div className="feat-small-cat daara-taysiroul-hassir-bibliotheque-inl-040">💻 React.js · Frontend</div>
            <div className="feat-small-title">React.js pour l'IslamTech — Applications modernes</div>
            <div className="feat-small-author">M. Ousmane Ba · 340 p. · ⭐ 4.7</div>
          </div>
          <div className="feat-small-badge"><span className="bc-badge premium">⭐ Inscrits</span></div>
        </div>
        <div className="feat-small">
          <div className="feat-small-cover daara-taysiroul-hassir-bibliotheque-inl-026"><span>📖</span></div>
          <div className="feat-small-info">
            <div className="feat-small-cat daara-taysiroul-hassir-bibliotheque-inl-044">📖 Tajwid · Récitation</div>
            <div className="feat-small-title">Tajwid Complet — Toutes les règles avec exercices audio</div>
            <div className="feat-small-author">Sh. Abdou Aziz Mbaye · 190 p. · ⭐ 4.9</div>
          </div>
          <div className="feat-small-badge"><span className="bc-badge libre">Libre</span></div>
        </div>
        <div className="feat-small">
          <div className="feat-small-cover daara-taysiroul-hassir-bibliotheque-inl-046"><span>🏛️</span></div>
          <div className="feat-small-info">
            <div className="feat-small-cat daara-taysiroul-hassir-bibliotheque-inl-048">🏛️ Histoire · Sénégal</div>
            <div className="feat-small-title">Histoire de l'Islam au Sénégal — Des origines à nos jours</div>
            <div className="feat-small-author">Pr. Fatou Diallo · 480 p. · ⭐ 4.8</div>
          </div>
          <div className="feat-small-badge"><span className="bc-badge libre">Libre</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* ═══ COLLECTIONS THÉMATIQUES ═══ */}
<section className="sec collections-section" id="collections">
  <div className="inner">
    <div className="eyelet"><div className="el-l"></div><span className="el-t">Bibliothèque organisée</span></div>
    <h2 className="s-title">18 collections <em>thématiques</em></h2>
    <div className="col-grid">

      <div className="col-card daara-taysiroul-hassir-bibliotheque-inl-055">
        <div className="col-header">
          <span className="col-icon">📗</span>
          <div className="col-body">
            <div className="col-name">Sciences islamiques fondamentales</div>
            <div className="col-desc">Aqida, Fiqh, Usul, Tazkiya — les piliers de la connaissance islamique classique et contemporaine</div>
          </div>
        </div>
        <div className="col-books">
          <div className="col-book-thumb">📗</div><div className="col-book-thumb">⚖️</div><div className="col-book-thumb">📿</div><div className="col-book-thumb">✨</div><div className="col-book-thumb">🕌</div><div className="col-book-thumb">📜</div>
        </div>
        <div className="col-footer"><span className="col-count">384 ressources · 7 sous-collections</span><button className="col-btn">Explorer →</button></div>
      </div>

      <div className="col-card daara-taysiroul-hassir-bibliotheque-inl-056">
        <div className="col-header">
          <span className="col-icon">💻</span>
          <div className="col-body">
            <div className="col-name">Informatique & Développement</div>
            <div className="col-desc">Python, JavaScript, Linux, bases de données, IA — tous les outils du développeur musulman moderne</div>
          </div>
        </div>
        <div className="col-books">
          <div className="col-book-thumb">🐍</div><div className="col-book-thumb">⚛️</div><div className="col-book-thumb">🐧</div><div className="col-book-thumb">🤖</div><div className="col-book-thumb">🗄️</div><div className="col-book-thumb">🔐</div>
        </div>
        <div className="col-footer"><span className="col-count">256 ressources · 5 sous-collections</span><button className="col-btn">Explorer →</button></div>
      </div>

      <div className="col-card daara-taysiroul-hassir-bibliotheque-inl-057">
        <div className="col-header">
          <span className="col-icon">📿</span>
          <div className="col-body">
            <div className="col-name">Hadith & Sciences du Hadith</div>
            <div className="col-desc">Les six grands recueils (Kutub Al-Sitta), Musnad Ahmad, études d'isnad, terminologie du hadith</div>
          </div>
        </div>
        <div className="col-books">
          <div className="col-book-thumb">📿</div><div className="col-book-thumb">🔵</div><div className="col-book-thumb">📖</div><div className="col-book-thumb">🌙</div><div className="col-book-thumb">⭐</div><div className="col-book-thumb">📜</div>
        </div>
        <div className="col-footer"><span className="col-count">198 ressources · 3 sous-collections</span><button className="col-btn">Explorer →</button></div>
      </div>

      <div className="col-card daara-taysiroul-hassir-bibliotheque-inl-058">
        <div className="col-header">
          <span className="col-icon">✨</span>
          <div className="col-body">
            <div className="col-name">Tafsir & Sciences coraniques</div>
            <div className="col-desc">Exégèses classiques et contemporaines, asbab al-nuzul, i'jaz scientifique, tajwid et qira'at</div>
          </div>
        </div>
        <div className="col-books">
          <div className="col-book-thumb">✨</div><div className="col-book-thumb">📖</div><div className="col-book-thumb">🌟</div><div className="col-book-thumb">💫</div><div className="col-book-thumb">☀️</div><div className="col-book-thumb">🕊️</div>
        </div>
        <div className="col-footer"><span className="col-count">144 ressources · 4 sous-collections</span><button className="col-btn">Explorer →</button></div>
      </div>

      <div className="col-card daara-taysiroul-hassir-bibliotheque-inl-059">
        <div className="col-header">
          <span className="col-icon">🏛️</span>
          <div className="col-body">
            <div className="col-name">Histoire islamique & Sirah</div>
            <div className="col-desc">Sirah du Prophète ﷺ, histoire des califats, Islam en Afrique de l'Ouest, figures historiques</div>
          </div>
        </div>
        <div className="col-books">
          <div className="col-book-thumb">🏛️</div><div className="col-book-thumb">🌙</div><div className="col-book-thumb">🦁</div><div className="col-book-thumb">🌍</div><div className="col-book-thumb">⚔️</div><div className="col-book-thumb">🏰</div>
        </div>
        <div className="col-footer"><span className="col-count">134 ressources · 4 sous-collections</span><button className="col-btn">Explorer →</button></div>
      </div>

      <div className="col-card daara-taysiroul-hassir-bibliotheque-inl-060">
        <div className="col-header">
          <span className="col-icon">🗺️</span>
          <div className="col-body">
            <div className="col-name">Géomatique & SIG</div>
            <div className="col-desc">QGIS, cartographie africaine, télédétection, SIG appliqués au développement islamique et humanitaire</div>
          </div>
        </div>
        <div className="col-books">
          <div className="col-book-thumb">🗺️</div><div className="col-book-thumb">🛰️</div><div className="col-book-thumb">📍</div><div className="col-book-thumb">🌐</div><div className="col-book-thumb">📊</div><div className="col-book-thumb">🌿</div>
        </div>
        <div className="col-footer"><span className="col-count">112 ressources · 3 sous-collections</span><button className="col-btn">Explorer →</button></div>
      </div>

    </div>
  </div>
</section>

{/* ═══ CTA ACCÈS PREMIUM ═══ */}
<section className="cta-section">
  <div className="cta-bg"></div>
  <div className="cta-rings"><div className="cta-ring"></div><div className="cta-ring"></div><div className="cta-ring"></div></div>
  <div className="cta-inner">
    <span className="cta-ar">اقْرَأْ وَرَبُّكَ الأَكرَم</span>
    <span className="cta-ar-fr">« Lis, et ton Seigneur est le Très Noble » — Al-Alaq 96:3</span>
    <div className="cta-line"></div>
    <h2>Accédez aux <em>1 400+ ressources</em></h2>
    <p>280 ressources sont accessibles gratuitement à tous. Pour accéder à l'ensemble du catalogue — 1 148 ressources supplémentaires, le lecteur annoté et les collections complètes — inscrivez-vous à Daara Taysiroul Hassir.</p>
    <div className="cta-plans">
      <div className="cta-plan">
        <div className="cp-label">Gratuit · Pour tous</div>
        <div className="cp-title">Accès libre</div>
        <div className="cp-feats">
          <div className="cp-feat"><span className="cp-check">✓</span>280 ressources sélectionnées</div>
          <div className="cp-feat"><span className="cp-check">✓</span>Lecteur de base</div>
          <div className="cp-feat"><span className="cp-check">✓</span>Hadith du jour</div>
          <div className="cp-feat daara-taysiroul-hassir-bibliotheque-inl-061"><span className="daara-taysiroul-hassir-bibliotheque-inl-061">✗</span> Annotations personnelles</div>
        </div>
      </div>
      <div className="cta-plan feat">
        <div className="cp-label">⭐ Inscrits Daara Taysiroul Hassir</div>
        <div className="cp-title">Accès complet</div>
        <div className="cp-feats">
          <div className="cp-feat"><span className="cp-check">✓</span>1 428 ressources complètes</div>
          <div className="cp-feat"><span className="cp-check">✓</span>Lecteur annoté avancé</div>
          <div className="cp-feat"><span className="cp-check">✓</span>Téléchargement PDF</div>
          <div className="cp-feat"><span className="cp-check">✓</span>Collections personnelles</div>
        </div>
      </div>
    </div>
    <div className="cta-btns">
      <a href="#" className="btn-gold">S'inscrire — Accès complet</a>
      <a href="#catalogue" className="btn-out">Parcourir les ressources libres</a>
    </div>
  </div>
</section>

{/* FOOTER */}
<footer>
  <div className="footer-top">
    <div>
      <div className="daara-taysiroul-hassir-bibliotheque-inl-062">
        <div className="daara-taysiroul-hassir-bibliotheque-inl-063">🕌</div>
        <div><span className="daara-taysiroul-hassir-bibliotheque-inl-064">دار تيسير العسير</span><span className="daara-taysiroul-hassir-bibliotheque-inl-065">DAARA TAYSIROUL HASSIR</span></div>
      </div>
      <div className="footer-brand-ar">نُورٌ عَلَى نُور</div>
      <p className="footer-brand-p">Lumière sur Lumière. Former les bâtisseurs de l'Afrique numérique dans la tradition islamique sénégalaise depuis 2004.</p>
    </div>
    <div className="footer-col">
      <h4>Bibliothèque</h4>
      <ul>
        <li><a href="#">📗 Sciences islamiques</a></li>
        <li><a href="#">💻 Informatique</a></li>
        <li><a href="#">📿 Hadith & Sunnah</a></li>
        <li><a href="#">✨ Tafsir & Coran</a></li>
        <li><a href="#">🏛️ Histoire islamique</a></li>
        <li><a href="#">📚 Toutes les collections</a></li>
      </ul>
    </div>
    <div className="footer-col">
      <h4>Navigation</h4>
      <ul>
        <li><a href="#">Accueil</a></li>
        <li><a href="#">Programmes</a></li>
        <li><a href="#">E-learning</a></li>
        <li><a href="#">Vie associative</a></li>
        <li><a href="#">Actualités</a></li>
        <li><a href="#">Inscription</a></li>
      </ul>
    </div>
    <div className="footer-col">
      <h4>Contact</h4>
      <ul>
        <li><a href="https://maps.google.com/?q=Plateau,Dakar,Senegal">📍 Plateau, Dakar</a></li>
        <li><a href="tel:+221330000000">📞 +221 33 000 00 00</a></li>
        <li><a href="mailto:bibliotheque@daara-taysiroul-hassir.sn">✉️ bibliotheque@daara-taysiroul-hassir.sn</a></li>
        <li><a href="https://wa.me/221770000000">💬 WhatsApp</a></li>
      </ul>
    </div>
  </div>
  <div className="footer-bottom">
    <p>© 2025 Daara Taysiroul Hassir · Bibliothèque numérique islamique · Tous droits réservés</p>
    <span>بِسْمِ اللَّه</span>
  </div>
</footer>

{/* ═══════════════════════════════════════
     LECTEUR DE DOCUMENT INTÉGRÉ (OVERLAY)
═══════════════════════════════════════ */}
<div className="reader-overlay" id="reader-overlay">
  <div className="reader-header">
    <button className="reader-close">✕</button>
    <div>
      <div className="reader-book-title" id="reader-title">Al-Muwattaʾ</div>
      <div className="reader-book-sub" id="reader-author">Imam Malik ibn Anas</div>
    </div>
    <div className="reader-controls">
      <button className="rc-btn active">📖 Lecture</button>
      <button className="rc-btn">✏️ Annoter</button>
      <button className="rc-btn">⬇️ Télécharger</button>
      <button className="rc-btn">🔖 Sauvegarder</button>
    </div>
    <div className="rpb-fill daara-taysiroul-hassir-bibliotheque-inl-066" id="reader-prog"></div>
  </div>

  <div className="reader-body">
    {/* Table des matières */}
    <div className="reader-toc">
      <div className="rtoc-head"><div className="rtoc-title">Table des matières</div></div>
      <div className="rtoc-item active">
        <div className="rtoc-ch">Introduction</div>
        <div className="rtoc-name">Avant-propos — Contexte historique</div>
        <div className="rtoc-pg">p. 1–8</div>
      </div>
      <div className="rtoc-item">
        <div className="rtoc-ch">Chapitre 1</div>
        <div className="rtoc-name">La Pureté — Kitab Al-Tahara</div>
        <div className="rtoc-pg">p. 9–42</div>
      </div>
      <div className="rtoc-item">
        <div className="rtoc-ch">Chapitre 2</div>
        <div className="rtoc-name">La Prière — Kitab Al-Salat</div>
        <div className="rtoc-pg">p. 43–112</div>
      </div>
      <div className="rtoc-item">
        <div className="rtoc-ch">Chapitre 3</div>
        <div className="rtoc-name">Le Jeûne — Kitab Al-Siyam</div>
        <div className="rtoc-pg">p. 113–148</div>
      </div>
      <div className="rtoc-item">
        <div className="rtoc-ch">Chapitre 4</div>
        <div className="rtoc-name">La Zakat — Kitab Al-Zakat</div>
        <div className="rtoc-pg">p. 149–198</div>
      </div>
      <div className="rtoc-item">
        <div className="rtoc-ch">Chapitre 5</div>
        <div className="rtoc-name">Le Pèlerinage — Kitab Al-Hajj</div>
        <div className="rtoc-pg">p. 199–280</div>
      </div>
      <div className="rtoc-item">
        <div className="rtoc-ch">Chapitre 6</div>
        <div className="rtoc-name">Le Mariage — Kitab Al-Nikah</div>
        <div className="rtoc-pg">p. 281–340</div>
      </div>
      <div className="rtoc-item">
        <div className="rtoc-ch">Annexes</div>
        <div className="rtoc-name">Glossaire & index des hadiths</div>
        <div className="rtoc-pg">p. 341–380</div>
      </div>
    </div>

    {/* Visionneuse */}
    <div className="reader-viewer" id="reader-viewer">
      <div className="pdf-page">
        <div className="pdf-page-header">
          <div className="pdf-page-title-ar" id="pdf-chapter-ar">الموطأ · الإمام مالك</div>
          <div className="pdf-page-num" id="pdf-page-num">Page 1 · Introduction</div>
        </div>
        <div className="pdf-content" id="pdf-content">
          <div className="pdf-ar-text" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ<br /><br />
            <span className="daara-taysiroul-hassir-bibliotheque-inl-067">قَالَ الإِمَامُ مَالِكُ بنُ أَنَس رَحِمَهُ اللَّهُ:</span><br /><br />
            هَذَا مَا جَمَعتُهُ مِن حَدِيثِ النَّبِيِّ صَلَّى اللَّهُ عَلَيهِ وَسَلَّمَ وَفَتَاوَى أَصحَابِهِ وَمَن بَعدَهُم مِن فُقَهَاءِ المَدِينَةِ المُنَوَّرَةِ.
          </div>
          <div className="pdf-fr-text">
            <strong>Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux.</strong><br /><br />
            Voici ce que l'Imam Malik ibn Anas (qu'Allah lui fasse miséricorde) a compilé des hadiths du Prophète ﷺ, des avis jurisprudentiels de ses Compagnons et des juristes de Médine la Lumineuse qui leur ont succédé.<br /><br />
            Le Muwattaʾ est le premier grand ouvrage de jurisprudence islamique systématisée. Composé à Médine vers 750 EC, il reflète la pratique (ʿamal) de la communauté médinoise — considérée comme une source juridique à part entière dans le Mazhab Maliki.
          </div>
          <div className="pdf-note">
            <strong>Note du traducteur :</strong> Cette édition bilingue arabe-français a été réalisée par l'équipe académique de Daara Taysiroul Hassir sous la supervision de Cheikh Abdou Aziz Mbaye. Les numéros de hadiths correspondent à la numérotation standard de l'édition Dar Al-Gharb Al-Islami.
          </div>
        </div>
        <div className="pdf-page-footer">
          <span className="pdf-ornament">❖</span>
        </div>
      </div>
    </div>

    {/* Panneau annotations / infos */}
    <div className="reader-annot">
      <div className="ra-book-info">
        <div className="rbi-title" id="ra-title">Al-Muwattaʾ</div>
        <div className="rbi-meta" id="ra-meta">Imam Malik ibn Anas · 1 894 hadiths · Accès libre</div>
        <div className="rbi-stats">
          <div className="rbi-stat"><span className="rbi-stat-n">1 894</span><span className="rbi-stat-l">Hadiths</span></div>
          <div className="rbi-stat"><span className="rbi-stat-n">15%</span><span className="rbi-stat-l">Lu</span></div>
          <div className="rbi-stat"><span className="rbi-stat-n">4.9⭐</span><span className="rbi-stat-l">Note</span></div>
        </div>
      </div>
      <div className="ra-tabs">
        <button className="ra-tab active">Notes</button>
        <button className="ra-tab">Signets</button>
        <button className="ra-tab">Infos</button>
      </div>
      <div className="ra-content" id="ra-content">
        <div className="ra-note">
          <div className="ra-note-text">« Imam Malik a été le premier à systématiser la jurisprudence islamique en liant les hadiths à la pratique de Médine — un apport révolutionnaire. »</div>
          <div className="ra-note-meta"><span>Note personnelle</span><span>p. 1</span></div>
        </div>
        <div className="ra-note">
          <div className="ra-note-text">Important : le concept d'ʿamal ahl al-Madina (pratique des gens de Médine) comme source juridique est unique au Mazhab Maliki.</div>
          <div className="ra-note-meta"><span>Note de cours</span><span>p. 1</span></div>
        </div>
        <button className="ra-add-note">+ Ajouter une note</button>
      </div>
    </div>
  </div>

  {/* Footer lecteur */}
  <div className="reader-footer">
    <div className="rf-page-nav">
      <button className="rf-btn">←</button>
      <input className="rf-page-input" type="number" id="rf-page-input" defaultValue="1" min="1" max="380" />
      <span className="rf-page-total" id="rf-total">/ 380</span>
      <button className="rf-btn">→</button>
    </div>
    <div className="rf-progress">
      <div className="rf-progress-fill" id="rf-pfill"></div>
    </div>
    <span className="rf-pct" id="rf-pct">15%</span>
    <div className="rf-actions">
      <button className="rc-btn">⏮ Préc.</button>
      <button className="rc-btn">Suiv. ⏭</button>
    </div>
  </div>
</div>

{/* ═══ MODAL AJOUT RESSOURCE ═══ */}
<div className={`am-overlay ${addModalOpen ? 'open' : ''}`}>
  <div className="absolute inset-0" style={{position:'absolute', inset:0}} onClick={() => setAddModalOpen(false)}></div>
  
  <div className="am-modal" style={{position:'relative'}}>
    <div className="am-header">
      <div>
        <h2 className="am-title">Ajouter une ressource</h2>
        <p className="am-subtitle">Enrichissez la bibliothèque avec de nouveaux contenus.</p>
      </div>
      <button onClick={() => setAddModalOpen(false)} className="am-close">✕</button>
    </div>

    <form onSubmit={(e) => { e.preventDefault(); setAddModalOpen(false); }}>
      
      {/* Informations Générales */}
      <div className="am-form-grid">
        <div className="am-form-group">
          <label className="am-label">Titre de la ressource</label>
          <input type="text" placeholder="Ex: Sahih Muslim" className="am-input" required />
        </div>
        <div className="am-form-group">
          <label className="am-label">Auteur</label>
          <input type="text" placeholder="Ex: Imam Muslim" className="am-input" required />
        </div>
      </div>

      {/* Critères de Filtrage */}
      <div className="am-section-box">
        <h3 className="am-section-title">Critères de Filtrage</h3>
        
        <div className="am-form-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="am-form-group">
            <label className="am-label">Catégorie</label>
            <select className="am-select" required>
              <option value="">Sélectionner...</option>
              <option value="isl">Sciences islamiques</option>
              <option value="cours">Cours & pédagogie</option>
              <option value="hadith">Hadith & Sunnah</option>
              <option value="tech">Informatique & Tech</option>
              <option value="tafsir">Tafsir & Coran</option>
              <option value="hist">Histoire islamique</option>
            </select>
          </div>
          
          <div className="am-form-group">
            <label className="am-label">Langue</label>
            <select className="am-select" required>
              <option value="">Sélectionner...</option>
              <option value="Français">Français</option>
              <option value="عربي">عربي (Arabe)</option>
              <option value="English">English</option>
              <option value="Wolof">Wolof / Pulaar</option>
            </select>
          </div>

          <div className="am-form-group">
            <label className="am-label">Accès</label>
            <select className="am-select" required>
              <option value="">Sélectionner...</option>
              <option value="libre">Libre</option>
              <option value="inscrits">Inscrits uniquement</option>
            </select>
          </div>
        </div>

        <div className="am-form-group" style={{ marginTop: '20px' }}>
          <label className="am-label">Tags (séparés par des virgules)</label>
          <input type="text" placeholder="Ex: Fiqh, Quran, Tajwid..." className="am-input" />
        </div>
      </div>

      <div className="am-form-group" style={{ marginBottom: '24px' }}>
        <label className="am-label">Description</label>
        <textarea placeholder="Brève description du contenu..." className="am-textarea"></textarea>
      </div>

      <div className="am-form-group">
        <label className="am-label">Fichier ou Lien</label>
        <label className="am-file-drop">
          <div className="am-file-text"><strong>Cliquez pour téléverser</strong> ou glissez-déposez</div>
          <div className="am-file-subtext">PDF, EPUB, DOCX (MAX. 50MB)</div>
          <input type="file" className="am-file-input" />
        </label>
      </div>

      <div className="am-footer">
        <button type="button" onClick={() => setAddModalOpen(false)} className="am-btn-cancel">Annuler</button>
        <button type="submit" className="am-btn-submit">Ajouter la ressource</button>
      </div>
    </form>
  </div>
</div>

    </main>
  );
}
