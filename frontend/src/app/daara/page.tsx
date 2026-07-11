'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Daara() {
  const [activeAcc, setActiveAcc] = useState(0);

  const toggleAcc = (index: number) => {
    setActiveAcc(activeAcc === index ? -1 : index);
  };

  return (
    <main className="page-daara">
      <div className="geo-fixed"></div>

      {/* ══ HERO ══ */}
      <section className="daara-hero">
        <div className="daara-hero-bg"></div>

        {/* Grand SVG géométrique en fond */}
        <div className="daara-hero-geo">
          <svg viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="#c8a94b" strokeWidth="0.8">
              <polygon points="450,40 670,165 730,390 630,600 450,680 270,600 170,390 230,165"/>
              <polygon points="450,80 640,190 694,390 604,570 450,640 296,570 206,390 260,190"/>
              <polygon points="450,140 600,230 648,390 578,530 450,588 322,530 252,390 300,230"/>
              <circle cx="450" cy="390" r="120"/>
              <circle cx="450" cy="390" r="80"/>
              <circle cx="450" cy="390" r="40"/>
              <circle cx="450" cy="390" r="12" fill="rgba(200,169,75,0.15)"/>
              <line x1="450" y1="40" x2="450" y2="390"/>
              <line x1="670" y1="165" x2="450" y2="390"/>
              <line x1="730" y1="390" x2="450" y2="390"/>
              <line x1="630" y1="600" x2="450" y2="390"/>
              <line x1="450" y1="680" x2="450" y2="390"/>
              <line x1="270" y1="600" x2="450" y2="390"/>
              <line x1="170" y1="390" x2="450" y2="390"/>
              <line x1="230" y1="165" x2="450" y2="390"/>
            </g>
          </svg>
        </div>

        <div className="daara-hero-content">
          <div className="daara-hero-left">
            <div className="daara-hero-badge">
              <span className="daara-hero-badge-dot"></span>
              المَدرَسَة القُرآنِيَّة — La Daara
            </div>
            <h1 className="daara-hero-h1">
              La Daara<em>Taysiroul Hassir</em>
              <span>Vivre · Apprendre · S'épanouir</span>
            </h1>

            <div className="daara-hero-verse-block">
              <span className="daara-hero-verse-ar">طَلَبُ العِلمِ فَرِيضَةٌ عَلَى كُلِّ مُسلِم</span>
              <span className="daara-hero-verse-fr">« La quête du savoir est une obligation pour tout musulman »</span>
              <span className="daara-hero-verse-ref">— Hadith Ibn Mâja · Recueil authentifié</span>
            </div>

            <p className="daara-hero-p">Bienvenue dans l'univers de Daara Taysiroul Hassir. Ici, chaque journée est rythmée par la récitation coranique à l'aube, les enseignements l'après-midi, et la fraternité au coucher du soleil. Une vie communautaire d'exception au cœur du Sénégal.</p>

            <div className="daara-hero-actions">
              <Link href="#vie" className="btn-gold">Découvrir la vie à la Daara</Link>
              <Link href="#campus" className="btn-outline">Voir nos campus</Link>
            </div>
          </div>

          <div className="daara-hero-right">
            <div className="day-card">
              <div className="day-card-header">
                <span className="day-card-title">يَومٌ فِي الدَّارَة — Aujourd'hui</span>
                <div className="day-live"><span className="day-live-dot"></span>En direct</div>
              </div>
              <div className="day-schedule">
                <div className="day-slot">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">04h45</div>
                  <div className="slot-icon">🌙</div>
                  <div className="slot-label">Salat Al-Fajr — Prière de l'aube</div>
                </div>
                <div className="day-slot">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">05h15</div>
                  <div className="slot-icon">📖</div>
                  <div className="slot-label">Hifz matinal — Mémorisation</div>
                  <div className="slot-tag">Coran</div>
                </div>
                <div className="day-slot">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">07h00</div>
                  <div className="slot-icon">☕</div>
                  <div className="slot-label">Petit-déjeuner communautaire</div>
                </div>
                <div className="day-slot">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">08h00</div>
                  <div className="slot-icon">🏫</div>
                  <div className="slot-label">Enseignement général et académique</div>
                  <div className="slot-tag">École</div>
                </div>
                <div className="day-slot active">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">12h30</div>
                  <div className="slot-icon">🕐</div>
                  <div className="slot-label">Salat Al-Dhuhr + Déjeuner</div>
                </div>
                <div className="day-slot">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">14h00</div>
                  <div className="slot-icon">📚</div>
                  <div className="slot-label">Sciences islamiques — Fiqh, Arabe</div>
                  <div className="slot-tag">Islam</div>
                </div>
                <div className="day-slot">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">16h00</div>
                  <div className="slot-icon">🔁</div>
                  <div className="slot-label">Révision Coran en groupe</div>
                </div>
                <div className="day-slot">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">18h15</div>
                  <div className="slot-icon">🌅</div>
                  <div className="slot-label">Salat Al-Maghrib</div>
                </div>
                <div className="day-slot">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">20h00</div>
                  <div className="slot-icon">💡</div>
                  <div className="slot-label">Révisions & temps libre</div>
                  <div className="slot-tag">Libre</div>
                </div>
                <div className="day-slot">
                  <div className="day-active-indicator"></div>
                  <div className="slot-time">22h00</div>
                  <div className="slot-icon">🌙</div>
                  <div className="slot-label">Salat Al-Isha — Repos</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="daara-hero-breadcrumb">
          <Link href="/">Accueil</Link><span>›</span><span>La Daara</span>
        </div>
      </section>

      <div className="divider"></div>

      {/* ══ VIE QUOTIDIENNE ══ */}
      <section className="daara-section vie-section" id="vie">
        <div className="s-inner">
          <div className="vie-intro">
            <div className="vie-intro-text">
              <div className="eyelet">
                <div className="el-line"></div>
                <span className="el-txt">24h dans la Daara</span>
              </div>
              <h2 className="s-title">La vie <em>quotidienne</em></h2>
              <p className="s-desc">Chaque journée à Daara Taysiroul Hassir suit un rythme ancestral revisité. Les cinq prières ponctuent le temps, la mémorisation forge la mémoire, et l'enseignement académique prépare l'avenir.</p>
              <p className="s-desc">Ce n'est pas seulement un emploi du temps — c'est un art de vivre, une discipline joyeuse, une communauté qui grandit ensemble dans la lumière de la connaissance.</p>
            </div>

            <div className="horloge-wrap">
              <svg className="horloge-svg" viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg">
                <circle cx="140" cy="140" r="130" fill="rgba(15,28,18,0.8)" stroke="rgba(200,169,75,0.15)" strokeWidth="1"/>
                <circle cx="140" cy="140" r="100" fill="none" stroke="rgba(200,169,75,0.07)" strokeWidth="1"/>
                <circle cx="140" cy="140" r="70" fill="none" stroke="rgba(200,169,75,0.05)" strokeWidth="1"/>
                <path d="M140 140 L140 10 A130 130 0 0 1 236 65 Z" fill="rgba(200,169,75,0.12)" stroke="none"/>
                <path d="M140 140 L236 65 A130 130 0 0 1 270 140 Z" fill="rgba(30,122,61,0.12)" stroke="none"/>
                <path d="M140 140 L270 140 A130 130 0 0 1 195 255 Z" fill="rgba(100,100,200,0.1)" stroke="none"/>
                <path d="M140 140 L57 235 A130 130 0 0 1 10 140 Z" fill="rgba(200,169,75,0.06)" stroke="none"/>
                <g fill="none" stroke="rgba(200,169,75,0.2)" strokeWidth="0.6">
                  <line x1="140" y1="10" x2="140" y2="25"/>
                  <line x1="206" y1="30" x2="198" y2="43"/>
                  <line x1="250" y1="74" x2="239" y2="81"/>
                  <line x1="270" y1="140" x2="255" y2="140"/>
                  <line x1="250" y1="206" x2="239" y2="199"/>
                  <line x1="206" y1="250" x2="198" y2="238"/>
                  <line x1="140" y1="270" x2="140" y2="255"/>
                  <line x1="74" y1="250" x2="82" y2="238"/>
                  <line x1="30" y1="206" x2="41" y2="199"/>
                  <line x1="10" y1="140" x2="25" y2="140"/>
                  <line x1="30" y1="74" x2="41" y2="81"/>
                  <line x1="74" y1="30" x2="82" y2="43"/>
                </g>
                <text x="140" y="42" fill="rgba(200,169,75,0.5)" fontSize="8" textAnchor="middle" fontFamily="Jost,sans-serif">00h</text>
                <text x="248" y="144" fill="rgba(200,169,75,0.5)" fontSize="8" textAnchor="start" fontFamily="Jost,sans-serif">06h</text>
                <text x="140" y="252" fill="rgba(200,169,75,0.5)" fontSize="8" textAnchor="middle" fontFamily="Jost,sans-serif">12h</text>
                <text x="18" y="144" fill="rgba(200,169,75,0.5)" fontSize="8" textAnchor="end" fontFamily="Jost,sans-serif">18h</text>
                <line x1="140" y1="140" x2="140" y2="48" stroke="rgba(200,169,75,0.7)" strokeWidth="1.5" strokeLinecap="round" transform="rotate(187.5 140 140)"/>
                <line x1="140" y1="140" x2="140" y2="80" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" transform="rotate(180 140 140)"/>
                <circle cx="140" cy="140" r="5" fill="var(--gold)" stroke="none"/>
                <text x="140" y="118" fill="rgba(200,169,75,0.6)" fontSize="9" textAnchor="middle" fontFamily="Amiri,serif">12h30</text>
                <text x="140" y="132" fill="rgba(255,255,255,0.25)" fontSize="7" textAnchor="middle" fontFamily="Jost,sans-serif">Dhuhr</text>
              </svg>
              <div className="horloge-labels">
                <div className="horloge-label"><div className="horloge-dot" style={{background:'rgba(200,169,75,0.8)'}}></div>Coran & Hifz</div>
                <div className="horloge-label"><div className="horloge-dot" style={{background:'rgba(30,122,61,0.8)'}}></div>École</div>
                <div className="horloge-label"><div className="horloge-dot" style={{background:'rgba(100,100,200,0.8)'}}></div>Sciences isl.</div>
                <div className="horloge-label"><div className="horloge-dot" style={{background:'rgba(200,169,75,0.3)'}}></div>Temps libre</div>
              </div>
            </div>
          </div>

          <div className="vie-grid">
            <div className="vie-card tall">
              <div className="vie-card-inner">
                <span className="vie-time">04:45</span>
                <span className="vie-icon">🌙</span>
                <span className="vie-card-ar">صَلَاةُ الفَجر</span>
                <h3 className="vie-card-title">L'aube — Fajr & Hifz matinal</h3>
                <p className="vie-card-desc">La journée commence bien avant le lever du soleil. À 04h45, la mosquée de la daara s'illumine. Les étudiants se réunissent pour Salat Al-Fajr, puis entament la récitation coranique. Ces heures de l'aube sont les plus bénies pour la mémorisation. Chaque étudiant récite sa portion quotidienne devant le maître, qui corrige la prononciation et valide l'avancement.</p>
                <div className="vie-card-footer">
                  <span className="vie-tag">🕌 Fajr</span>
                  <span className="vie-tag">📖 Hifz</span>
                  <span className="vie-tag">04h45–07h00</span>
                </div>
              </div>
            </div>

            <div className="vie-card">
              <div className="vie-card-inner">
                <span className="vie-icon">🏫</span>
                <span className="vie-card-ar">الدُّروسُ النِّظَامِيَّة</span>
                <h3 className="vie-card-title">Enseignement académique</h3>
                <p className="vie-card-desc">De 08h à 12h30, l'enseignement classique prend le relais. Français, mathématiques, et connaissances générales. Un équilibre parfait entre éducation religieuse et socle scolaire.</p>
                <div className="vie-card-footer">
                  <span className="vie-tag">📚 École</span>
                  <span className="vie-tag">08h–12h30</span>
                </div>
              </div>
            </div>

            <div className="vie-card">
              <div className="vie-card-inner">
                <span className="vie-icon">🍚</span>
                <span className="vie-card-ar">الغَدَاء المُشتَرَك</span>
                <h3 className="vie-card-title">Le déjeuner communautaire</h3>
                <p className="vie-card-desc">Après Dhuhr, toute la communauté se retrouve autour du même repas. Ce moment de convivialité renforce la cohésion et la fraternité entre les étudiants.</p>
                <div className="vie-card-footer">
                  <span className="vie-tag">🤝 Communauté</span>
                  <span className="vie-tag">13h–14h</span>
                </div>
              </div>
            </div>

            <div className="vie-card">
              <div className="vie-card-inner">
                <span className="vie-icon">📚</span>
                <span className="vie-card-ar">عُلُومُ الشَّرِيعَة</span>
                <h3 className="vie-card-title">L'après-midi — Sciences Islamiques et Majaliss</h3>
                <p className="vie-card-desc">L'après-midi est dédié aux sciences islamiques avancées pour les plus âgés. Alternance entre cours de Fiqh malékite, sessions de Tafsir, et grammaire arabe. Ces enseignements suivent la méthode traditionnelle des grandes madrasas. Les étudiants développent une maîtrise rare des textes originaux en langue arabe classique.</p>
                <div className="vie-card-footer">
                  <span className="vie-tag">📜 Fiqh</span>
                  <span className="vie-tag">🌿 Tafsir</span>
                  <span className="vie-tag">🗣️ Arabe</span>
                  <span className="vie-tag">14h–17h30</span>
                </div>
              </div>
            </div>

            <div className="vie-card">
              <div className="vie-card-inner">
                <span className="vie-icon">🌅</span>
                <span className="vie-card-ar">المَغرِب وَالعِشَاء</span>
                <h3 className="vie-card-title">Maghrib, Isha & repos</h3>
                <p className="vie-card-desc">Le coucher du soleil marque une pause sacrée. Après Maghrib et le dîner, place aux révisions nocturnes avant Isha, puis l'extinction des feux.</p>
                <div className="vie-card-footer">
                  <span className="vie-tag">🌙 Maghrib</span>
                  <span className="vie-tag">18h15–22h</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ══ PLANNING SEMAINE ══ */}
      <section className="daara-section planning-section">
        <div className="s-inner">
          <div className="eyelet">
            <div className="el-line"></div>
            <span className="el-txt">Organisation pédagogique</span>
          </div>
          <h2 className="s-title">Planning de la <em>semaine</em></h2>
          <p className="s-desc">Un emploi du temps type équilibré pour un développement intégral, de l'aube au coucher.</p>

          <div className="planning-table-wrap">
            <table className="planning-table">
              <thead>
                <tr>
                  <th className="time-col">Horaire</th>
                  <th>Samedi</th>
                  <th>Dimanche</th>
                  <th>Lundi</th>
                  <th>Mardi</th>
                  <th>Mercredi</th>
                  <th>Jeudi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="td-time">04h45</td>
                  <td colSpan={6}><div className="plan-cell salat"><strong>Salat Al-Fajr</strong>Mosquée</div></td>
                </tr>
                <tr>
                  <td className="td-time">05h15</td>
                  <td colSpan={6}><div className="plan-cell coran"><strong>Hifz matinal</strong>Mémorisation individuelle</div></td>
                </tr>
                <tr>
                  <td className="td-time">08h00</td>
                  <td><div className="plan-cell arabe"><strong>Arabe</strong>Lecture</div></td>
                  <td><div className="plan-cell info"><strong>Mathématiques</strong>Opérations</div></td>
                  <td><div className="plan-cell arabe"><strong>Grammaire</strong>Règles</div></td>
                  <td><div className="plan-cell info"><strong>Français</strong>Conjugaison</div></td>
                  <td><div className="plan-cell info"><strong>Histoire & Géo</strong></div></td>
                  <td><div className="plan-cell coran"><strong>Révision Coran</strong>Groupe</div></td>
                </tr>
                <tr>
                  <td className="td-time">10h00</td>
                  <td><div className="plan-cell info"><strong>Éveil scientifique</strong></div></td>
                  <td><div className="plan-cell coran"><strong>Tajwid</strong>Règles</div></td>
                  <td><div className="plan-cell info"><strong>Orthographe</strong></div></td>
                  <td><div className="plan-cell coran"><strong>Hadith</strong>Apprentissage</div></td>
                  <td><div className="plan-cell info"><strong>Français</strong>Lecture</div></td>
                  <td><div className="plan-cell arabe"><strong>Arabe littéraire</strong></div></td>
                </tr>
                <tr>
                  <td className="td-time">12h30</td>
                  <td colSpan={6}><div className="plan-cell salat"><strong>Salat Al-Dhuhr</strong>Déjeuner</div></td>
                </tr>
                <tr>
                  <td className="td-time">14h00</td>
                  <td><div className="plan-cell arabe"><strong>Fiqh malékite</strong>Bases</div></td>
                  <td><div className="plan-cell info"><strong>Exercices</strong>Application</div></td>
                  <td><div className="plan-cell coran"><strong>Aqida</strong>Dogme</div></td>
                  <td><div className="plan-cell arabe"><strong>Fiqh</strong>Pratique</div></td>
                  <td><div className="plan-cell arabe"><strong>Seerah</strong>Histoire du Prophète</div></td>
                  <td><div className="plan-cell sport"><strong>Sport</strong>Jeux & détente</div></td>
                </tr>
                <tr>
                  <td className="td-time">16h00</td>
                  <td colSpan={5}><div className="plan-cell coran"><strong>Révision Coran</strong>Cercles de révision par groupe</div></td>
                  <td><div className="plan-cell libre">Quartier libre</div></td>
                </tr>
                <tr>
                  <td className="td-time">18h15</td>
                  <td colSpan={6}><div className="plan-cell salat"><strong>Salat Al-Maghrib</strong>Dîner</div></td>
                </tr>
                <tr>
                  <td className="td-time">20h00</td>
                  <td colSpan={6}><div className="plan-cell projet"><strong>Étude du soir</strong>Révisions personnelles & devoirs</div></td>
                </tr>
                <tr>
                  <td className="td-time">22h00</td>
                  <td colSpan={6}><div className="plan-cell salat"><strong>Salat Al-Isha & Repos</strong></div></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ══ LES CAMPUS ══ */}
      <section className="daara-section campus-section" id="campus">
        <div className="s-inner">
          <div className="eyelet">
            <div className="el-line"></div>
            <span className="el-txt">Présence au Sénégal</span>
          </div>
          <h2 className="s-title">Nos <em>Campus</em></h2>
          <p className="s-desc">Un maillage territorial pensé pour rendre l'excellence coranique et académique accessible à tous.</p>

          <div className="campus-layout">
            <div className="campus-map">
              <div className="map-bg"></div>
              <div className="map-geo"></div>
              <div className="map-inner">
                {/* Représentation simplifiée des pins */}
                <div className="map-pin" style={{top: '40%', left: '30%'}}>
                  <div className="map-pin-dot"></div>
                  <div className="map-pin-label">Plateau</div>
                </div>
                <div className="map-pin" style={{top: '30%', left: '50%'}}>
                  <div className="map-pin-dot" style={{background: 'rgba(200,169,75,0.5)'}}></div>
                  <div className="map-pin-label">Parcelles</div>
                </div>
                <div className="map-pin" style={{top: '60%', left: '70%'}}>
                  <div className="map-pin-dot" style={{background: 'rgba(200,169,75,0.5)'}}></div>
                  <div className="map-pin-label">Rufisque</div>
                </div>
              </div>
              <div className="map-legend">
                <div className="map-legend-dot"></div>
                <span>Campus Daara Taysiroul Hassir</span>
              </div>
            </div>

            <div className="campus-list">
              <div className="campus-item main">
                <div className="campus-num">1</div>
                <div className="campus-icon-wrap">🕌</div>
                <div className="campus-body">
                  <div className="campus-name">Siège Principal</div>
                  <div className="campus-detail">Internat · Salles de classe · Mosquée · 400 étudiants</div>
                </div>
                <span className="campus-badge">Principal</span>
              </div>
              <div className="campus-item">
                <div className="campus-num">2</div>
                <div className="campus-icon-wrap">🏫</div>
                <div className="campus-body">
                  <div className="campus-name">Pôle Primaire Accéléré</div>
                  <div className="campus-detail">Spécialisé pour la remise à niveau académique</div>
                </div>
              </div>
              <div className="campus-item">
                <div className="campus-num">3</div>
                <div className="campus-icon-wrap">📚</div>
                <div className="campus-body">
                  <div className="campus-name">Pôle Mémorisation</div>
                  <div className="campus-detail">Dédié exclusivement au Hifz intensif</div>
                </div>
              </div>
              <div className="campus-item">
                <div className="campus-num">4</div>
                <div className="campus-icon-wrap">🎓</div>
                <div className="campus-body">
                  <div className="campus-name">Centre des Majaliss</div>
                  <div className="campus-detail">Hautes études islamiques & Fiqh avancé</div>
                </div>
                <span className="campus-badge">Expertise</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ══ INTERNAT ══ */}
      <section className="daara-section internat-section" id="internat">
        <div className="s-inner">
          <div className="internat-layout">
            <div className="internat-text">
              <div className="eyelet">
                <div className="el-line"></div>
                <span className="el-txt">Vivre à la Daara</span>
              </div>
              <h2 className="s-title">L'<em>Internat</em></h2>
              <p>Notre internat est pensé comme un foyer chaleureux et rigoureux. Accueillir des étudiants venus de divers horizons, c'est la promesse d'une expérience de vie fraternelle inoubliable.</p>
              <p>Un encadrement bienveillant est assuré 24h/24 par des éducateurs résidents, garantissant la discipline, la concentration et le développement spirituel des enfants et adolescents.</p>

              <div className="internat-features">
                <div className="int-feature">
                  <span className="int-feat-icon">🛏️</span>
                  <div>
                    <div className="int-feat-title">Dortoirs soignés</div>
                    <div className="int-feat-desc">Espaces de repos propres et confortables.</div>
                  </div>
                </div>
                <div className="int-feature">
                  <span className="int-feat-icon">🍽️</span>
                  <div>
                    <div className="int-feat-title">Repas équilibrés</div>
                    <div className="int-feat-desc">Trois repas quotidiens sains préparés sur place.</div>
                  </div>
                </div>
                <div className="int-feature">
                  <span className="int-feat-icon">🕌</span>
                  <div>
                    <div className="int-feat-title">Mosquée intégrée</div>
                    <div className="int-feat-desc">Un espace de prière central pour la congrégation.</div>
                  </div>
                </div>
                <div className="int-feature">
                  <span className="int-feat-icon">🔒</span>
                  <div>
                    <div className="int-feat-title">Sécurité 24h/24</div>
                    <div className="int-feat-desc">Vigiles et contrôle d'accès strict.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="internat-visual">
              <div className="internat-main-card">
                <span className="int-verse">وَجَعَلنَا مِنَ المَاءِ كُلَّ شَيءٍ حَيّ</span>
                <div className="int-rooms-grid">
                  <div className="int-room">
                    <span className="int-room-icon">🛏️</span>
                    <div className="int-room-label">Repos</div>
                  </div>
                  <div className="int-room">
                    <span className="int-room-icon">🍽️</span>
                    <div className="int-room-label">Réfectoire</div>
                  </div>
                  <div className="int-room">
                    <span className="int-room-icon">🕌</span>
                    <div className="int-room-label">Mosquée</div>
                  </div>
                  <div className="int-room">
                    <span className="int-room-icon">🏥</span>
                    <div className="int-room-label">Infirmerie</div>
                  </div>
                </div>
              </div>
              <div className="int-float-card">
                <span className="int-float-ar">الجَمَاعَة رَحمَة</span>
                <span className="int-float-label">La communauté est une grâce</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ══ RÈGLEMENT ══ */}
      <section className="daara-section reglement-section" id="reglement">
        <div className="s-inner">
          <div className="eyelet">
            <div className="el-line"></div>
            <span className="el-txt">Cadre de vie</span>
          </div>
          <h2 className="s-title">Règlement <em>intérieur</em></h2>
          <p className="s-desc">Un cadre bienveillant et rigoureux, fondé sur les valeurs islamiques. La discipline est au service de l'épanouissement intellectuel et spirituel.</p>

          <div className="reglement-grid">
            <div className={`reg-accordion ${activeAcc === 0 ? 'open' : ''}`}>
              <div className="reg-acc-header" onClick={() => toggleAcc(0)}>
                <span className="reg-acc-icon">🕌</span>
                <span className="reg-acc-title">Obligations spirituelles</span>
                <span className="reg-acc-toggle">{activeAcc === 0 ? '−' : '+'}</span>
              </div>
              <div className="reg-acc-body" style={{ maxHeight: activeAcc === 0 ? '500px' : '0px' }}>
                <div className="reg-acc-content">
                  <div className="reg-rule"><span className="reg-rule-num">1.</span>Les cinq prières quotidiennes en congrégation sont obligatoires.</div>
                  <div className="reg-rule"><span className="reg-rule-num">2.</span>La session de Hifz matinal (après Fajr) est le socle de la journée.</div>
                  <div className="reg-rule"><span className="reg-rule-num">3.</span>La tenue vestimentaire doit être propre, digne et pudique.</div>
                </div>
              </div>
            </div>

            <div className={`reg-accordion ${activeAcc === 1 ? 'open' : ''}`}>
              <div className="reg-acc-header" onClick={() => toggleAcc(1)}>
                <span className="reg-acc-icon">📚</span>
                <span className="reg-acc-title">Règles académiques</span>
                <span className="reg-acc-toggle">{activeAcc === 1 ? '−' : '+'}</span>
              </div>
              <div className="reg-acc-body" style={{ maxHeight: activeAcc === 1 ? '500px' : '0px' }}>
                <div className="reg-acc-content">
                  <div className="reg-rule"><span className="reg-rule-num">1.</span>L'assiduité aux cours coraniques et académiques est de rigueur.</div>
                  <div className="reg-rule"><span className="reg-rule-num">2.</span>Le respect absolu des enseignants et des éducateurs est exigé.</div>
                  <div className="reg-rule"><span className="reg-rule-num">3.</span>Un quota de révision mensuel est défini pour chaque étudiant.</div>
                </div>
              </div>
            </div>

            <div className={`reg-accordion ${activeAcc === 2 ? 'open' : ''}`}>
              <div className="reg-acc-header" onClick={() => toggleAcc(2)}>
                <span className="reg-acc-icon">🏠</span>
                <span className="reg-acc-title">Vie en communauté</span>
                <span className="reg-acc-toggle">{activeAcc === 2 ? '−' : '+'}</span>
              </div>
              <div className="reg-acc-body" style={{ maxHeight: activeAcc === 2 ? '500px' : '0px' }}>
                <div className="reg-acc-content">
                  <div className="reg-rule"><span className="reg-rule-num">1.</span>La fraternité, l'entraide et le bon comportement sont les piliers de la vie à la Daara.</div>
                  <div className="reg-rule"><span className="reg-rule-num">2.</span>L'hygiène personnelle et la propreté des espaces communs sont la responsabilité de tous.</div>
                  <div className="reg-rule"><span className="reg-rule-num">3.</span>L'utilisation de téléphones est soumise à une réglementation stricte selon l'âge.</div>
                </div>
              </div>
            </div>

            <div className={`reg-accordion ${activeAcc === 3 ? 'open' : ''}`}>
              <div className="reg-acc-header" onClick={() => toggleAcc(3)}>
                <span className="reg-acc-icon">🤝</span>
                <span className="reg-acc-title">Relation avec les parents</span>
                <span className="reg-acc-toggle">{activeAcc === 3 ? '−' : '+'}</span>
              </div>
              <div className="reg-acc-body" style={{ maxHeight: activeAcc === 3 ? '500px' : '0px' }}>
                <div className="reg-acc-content">
                  <div className="reg-rule"><span className="reg-rule-num">1.</span>Les parents sont des partenaires éducatifs ; leur implication est indispensable.</div>
                  <div className="reg-rule"><span className="reg-rule-num">2.</span>Les visites sont organisées selon un calendrier précis pour préserver la concentration.</div>
                  <div className="reg-rule"><span className="reg-rule-num">3.</span>Un suivi pédagogique et comportemental régulier est communiqué aux familles.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
