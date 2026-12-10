// Page décrivant la mission et les axes de travail du daara. Les sections éditoriales suivent l’ordre du parcours affiché et réutilisent les composants de présentation.

import SiteIcon from '@/components/SiteIcon';
import Link from 'next/link';

export default function Mission() {
  return (
    <main>
      <div className="geo-fixed"></div>

      <section className="hero">
        <div className="hero-left">
          <div className="hero-verse">وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ</div>
          <p className="hero-verse-ref">Sourate Al-Qamar, 54:17 — « Nous avons certes facilité le Coran pour la méditation »</p>
          <div className="hero-eyelet">
            <div className="eyelet">
              <div className="el-line"></div>
              <span className="el-txt">Notre raison d'être</span>
            </div>
          </div>
          <h1 className="hero-h1">Notre<em>Mission</em></h1>
          <p className="hero-sub">Sagesse · Transmission · Excellence · Éducation</p>
          <p className="hero-p">Daara Taysiroul Hassir est née d'une vocation noble : préserver et transmettre la sagesse divine du Saint Coran. Nous formons des esprits complets et des âmes éclairées, profondément ancrés dans les nobles valeurs de l'Islam.</p>
          <div className="hero-actions">
            <Link href="#manifeste" className="btn-gold">Lire notre manifeste</Link>
            <Link href="/inscription" className="btn-outline">Rejoindre la Daara</Link>
          </div>
          <div className="hero-breadcrumb">
            <Link href="/">Accueil</Link>
            <span>›</span>
            <span>Mission</span>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-right-pattern"></div>
          <div className="hero-right-glow"></div>
          <div className="hero-right-inner">
            <div className="geo-octagon">
              
              <svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg">
                
                <circle cx="210" cy="210" r="190" fill="none" stroke="rgba(200,169,75,0.08)" strokeWidth="1"/>
                <polygon points="210,30 325,82 375,197 325,312 210,364 95,312 45,197 95,82" fill="none" stroke="rgba(200,169,75,0.22)" strokeWidth="1"/>
                
                <line x1="210" y1="30" x2="375" y2="197" stroke="rgba(200,169,75,0.07)" strokeWidth="1"/>
                <line x1="375" y1="197" x2="95" y2="312" stroke="rgba(200,169,75,0.07)" strokeWidth="1"/>
                <line x1="95" y1="312" x2="325" y2="82" stroke="rgba(200,169,75,0.07)" strokeWidth="1"/>
                <line x1="325" y1="82" x2="45" y2="197" stroke="rgba(200,169,75,0.07)" strokeWidth="1"/>
                <line x1="45" y1="197" x2="325" y2="312" stroke="rgba(200,169,75,0.07)" strokeWidth="1"/>
                <line x1="325" y1="312" x2="95" y2="82" stroke="rgba(200,169,75,0.07)" strokeWidth="1"/>
                <line x1="95" y1="82" x2="210" y2="364" stroke="rgba(200,169,75,0.07)" strokeWidth="1"/>
                <line x1="210" y1="364" x2="210" y2="30" stroke="rgba(200,169,75,0.07)" strokeWidth="1"/>
                <polygon points="210,80 290,115 320,197 290,278 210,314 130,278 100,197 130,115" fill="none" stroke="rgba(200,169,75,0.15)" strokeWidth="1"/>
                <polygon points="210,130 260,155 280,197 260,240 210,264 160,240 140,197 160,155" fill="none" stroke="rgba(200,169,75,0.25)" strokeWidth="1"/>
                
                <circle cx="210" cy="197" r="42" fill="none" stroke="rgba(200,169,75,0.3)" strokeWidth="1"/>
                <circle cx="210" cy="197" r="26" fill="rgba(200,169,75,0.05)" stroke="rgba(200,169,75,0.45)" strokeWidth="1"/>
              </svg>
              <div className="geo-center-text">
                <span className="geo-center-ar">نور</span>
                <span className="geo-center-fr">Lumière</span>
              </div>
            </div>
          </div>

        </div>

      </section>

      <div className="divider"></div>

      <section className="section manifeste-section" id="manifeste">
        <div className="section-inner">
          <div className="manifeste-grid">

            <div className="manifeste-aside">
              <p className="manifeste-aside-label">Notre manifeste</p>
              <div className="manifeste-aside-quote">
                <p>« Le croyant qui lit le Coran est comme une orange : elle est bonne et elle a bon goût. »</p>
                <cite>— Hadith du Prophète ﷺ</cite>
              </div>
            </div>

            <div className="manifeste-body">
              <div className="eyelet">
                <div className="el-line"></div>
                <span className="el-txt">Qui nous sommes</span>
              </div>
              <h2>Forger des esprits<br /><em>nobles et enracinés</em></h2>
              <p className="manifeste-lead">Daara Taysiroul Hassir n'est pas seulement un lieu d'apprentissage. C'est un projet de transmission, un engagement spirituel visant à préserver l'héritage prophétique en Afrique de l'Ouest.</p>
              <p>Nous œuvrons pour offrir une éducation de très haute qualité qui ne fait aucun compromis sur les valeurs religieuses. Nos étudiants apprennent dans la rigueur et la fraternité, avec des méthodes alliant la mémorisation traditionnelle (Hifz) et un accompagnement pédagogique moderne pour assurer leur réussite.</p>
              
              <div className="manifeste-pull">
                <p>« Nous formons des croyants équilibrés, des hommes et des femmes de savoir, ancrés dans les valeurs de justice, d'intégrité et de service communautaire. »</p>
              </div>

              <p>Notre pédagogie est intégrale. À côté de l'apprentissage du Saint Coran, nos étudiants explorent les fondements de la jurisprudence (Fiqh), approfondissent leur compréhension de la langue arabe et acquièrent les bases académiques indispensables pour évoluer harmonieusement dans la société.</p>
            </div>

          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section className="section piliers-section" id="piliers">
        <div className="section-inner">
          <div className="piliers-header">
            <div className="eyelet">
              <div className="el-line"></div>
              <span className="el-txt">La Structure de l'Institut</span>
              <div className="el-line r"></div>
            </div>
            <h2 className="piliers-title">Nos 4 <em>Sections</em></h2>
            <p className="piliers-subtitle">L'organisation de Daara Taysiroul Hassir repose sur quatre parcours d'excellence, conçus pour accompagner l'apprenant de ses premiers pas jusqu'aux sciences approfondies.</p>
          </div>

          <div className="piliers-layout" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>

            <div className="pilier-card">
              <div className="pilier-bg-num">I</div>
              <div className="pilier-num">Section 01</div>
              <div className="pilier-icon-wrap"><SiteIcon symbol="📖" /></div>
              <span className="pilier-ar">قِسْمُ القُرْآنِ</span>
              <h3 className="pilier-title" style={{ fontSize: '1.2rem' }}>Section Coranique</h3>
              <p className="pilier-desc">Le cœur du Daara, consacré exclusivement à la mémorisation du Coran et à l'apprentissage de ses règles de récitation.</p>
              <ul className="pilier-points">
                <li className="pilier-point">Mémorisation complète (Hifz)</li>
                <li className="pilier-point">Maîtrise du Tajwid</li>
                <li className="pilier-point">Récitations reconnues</li>
              </ul>
            </div>

            <div className="pilier-card">
              <div className="pilier-bg-num">II</div>
              <div className="pilier-num">Section 02</div>
              <div className="pilier-icon-wrap"><SiteIcon symbol="⚡" /></div>
              <span className="pilier-ar">المُسَرَّعُ</span>
              <h3 className="pilier-title" style={{ fontSize: '1.2rem' }}>Primaire Accéléré</h3>
              <p className="pilier-desc">Un programme intensif de rattrapage pour les élèves ayant terminé leur mémorisation coranique.</p>
              <ul className="pilier-points">
                <li className="pilier-point">Acquisition rapide des bases</li>
                <li className="pilier-point">Mathématiques et langues</li>
                <li className="pilier-point">Préparation au secondaire</li>
              </ul>
            </div>

            <div className="pilier-card">
              <div className="pilier-bg-num">III</div>
              <div className="pilier-num">Section 03</div>
              <div className="pilier-icon-wrap"><SiteIcon symbol="🏫" /></div>
              <span className="pilier-ar">النِّظَامِيُّ</span>
              <h3 className="pilier-title" style={{ fontSize: '1.2rem' }}>Primaire normal</h3>
              <p className="pilier-desc">Cursus standard fusionnant harmonieusement le programme académique officiel et l'éducation islamique.</p>
              <ul className="pilier-points">
                <li className="pilier-point">Enseignement général complet</li>
                <li className="pilier-point">Langue arabe</li>
                <li className="pilier-point">Éducation islamique de base</li>
              </ul>
            </div>

            <div className="pilier-card">
              <div className="pilier-bg-num">IV</div>
              <div className="pilier-num">Section 04</div>
              <div className="pilier-icon-wrap"><SiteIcon symbol="📚" /></div>
              <span className="pilier-ar">المَجَالِسُ</span>
              <h3 className="pilier-title" style={{ fontSize: '1.2rem' }}>Section Majaliss</h3>
              <p className="pilier-desc">Les cercles de savoir traditionnels pour l'étude avancée des sciences islamiques.</p>
              <ul className="pilier-points">
                <li className="pilier-point">Fiqh malékite approfondi</li>
                <li className="pilier-point">Aqida et Dogme</li>
                <li className="pilier-point">Littérature et Grammaire Arabe</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      <div className="divider"></div>
<section className="section valeurs-section" id="valeurs">
        <div className="section-inner">
          <div className="section-header">
            <div className="eyelet">
              <div className="el-line"></div>
              <span className="el-txt">Ce qui nous guide</span>
            </div>
            <h2>Nos <em>Valeurs</em></h2>
            <p>Ces principes fondamentaux guident chaque décision pédagogique et chaque interaction au sein de notre communauté.</p>
          </div>

          <div className="valeurs-grid">

            <div className="valeur-card large">
              <div>
                <span className="valeur-icon"><SiteIcon symbol="☀️" /></span>
                <span className="valeur-ar">الإِخلَاص</span>
                <h3 className="valeur-title">Sincérité & Ikhlas</h3>
                <p className="valeur-desc">Tout acte accompli à Daara Taysiroul Hassir — étudier, enseigner, diriger — doit être motivé par une intention pure tournée vers Dieu. L'ikhlas est notre fondement invisible, la racine de toute excellence durable. Nous l'enseignons avant tout autre savoir.</p>
              </div>
              <div className="valeur-verse">
                <span className="valeur-verse-ar">إِنَّمَا الأَعمَالُ بِالنِّيَّات</span>
                <span className="valeur-verse-ref">— Hadith Bukhari</span>
              </div>
              <div className="valeur-bg-num">I</div>
            </div>

            <div className="valeur-card">
              <div className="valeur-bg-num">II</div>
              <span className="valeur-icon"><SiteIcon symbol="📚" /></span>
              <span className="valeur-ar">العِلم</span>
              <h3 className="valeur-title">Savoir</h3>
              <p className="valeur-desc">L'apprentissage constant est au cœur de notre démarche. Nous valorisons la profondeur intellectuelle et la rigueur dans toutes les disciplines.</p>
            </div>

            <div className="valeur-card">
              <div className="valeur-bg-num">III</div>
              <span className="valeur-icon"><SiteIcon symbol="🌱" /></span>
              <span className="valeur-ar">التَّوَاضُع</span>
              <h3 className="valeur-title">Humilité</h3>
              <p className="valeur-desc">Plus on sait, plus on réalise l'étendue de ce qu'on ignore. L'humilité intellectuelle garde l'esprit ouvert et le cœur réceptif à la sagesse.</p>
            </div>

            <div className="valeur-card">
              <div className="valeur-bg-num">IV</div>
              <span className="valeur-icon"><SiteIcon symbol="🤝" /></span>
              <span className="valeur-ar">الأُخُوَّة</span>
              <h3 className="valeur-title">Fraternité</h3>
              <p className="valeur-desc">Notre daara est une famille. Les liens forgés entre étudiants et enseignants sont le tissu invisible qui donne sa force à notre institution.</p>
            </div>

            <div className="valeur-card">
              <div className="valeur-bg-num">V</div>
              <span className="valeur-icon"><SiteIcon symbol="🔬" /></span>
              <span className="valeur-ar">الإِتقَان</span>
              <h3 className="valeur-title">Excellence</h3>
              <p className="valeur-desc">Faire chaque chose à la perfection. Mémoriser sans erreur, enseigner avec clarté. L'excellence est une obligation morale dans notre tradition.</p>
            </div>

          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section className="cta-section" style={{ padding: '80px 5%', textAlign: 'center', background: 'var(--bg-mid)', marginTop: '40px' }}>
        <div className="cta-inner" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <p className="cta-ar" style={{ fontFamily: 'Amiri, serif', color: 'var(--gold)', fontSize: '2rem' }}>وَقُل رَّبِّ زِدْنِي عِلْمًا</p>
          <span className="cta-ar-translation" style={{ fontSize: '0.9rem', color: 'var(--tm3)', display: 'block', marginBottom: '20px' }}>« Seigneur, accrois mon savoir » — Sourate Ta-Ha, 20:114</span>
          <div className="cta-line" style={{ width: '40px', height: '1px', background: 'var(--gold)', margin: '0 auto 20px' }}></div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', fontFamily: 'Cormorant Garamond, serif' }}>Rejoignez notre<br /><em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>mission</em></h2>
          <p style={{ color: 'var(--tm2)', marginBottom: '30px' }}>Confiez l'éducation de vos enfants à une institution d'excellence, alliant rigueur religieuse et qualité académique.</p>
          <div className="cta-btns" style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <Link href="/inscription" className="btn-gold" style={{ padding: '12px 24px', background: 'var(--gold)', color: '#000', textDecoration: 'none', fontWeight: 'bold' }}>S'inscrire</Link>
            <Link href="/programmes" className="btn-outline" style={{ padding: '12px 24px', border: '1px solid var(--gold)', color: 'var(--gold)', textDecoration: 'none' }}>Découvrir nos sections</Link>
          </div>
        </div>
      </section>

    </main>
  );
}
