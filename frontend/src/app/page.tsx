'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <main>
      <div className="geo-bg"></div>

      <HeroSection />
      <StatsSection />

      <div className="divider"></div>

      {/* ═══ IDENTITÉ ═══ */}
      <section className="sec identity-section">
        <div className="inner identity-grid">
          <Reveal className="identity-left">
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
              <Link href="/mission" className="btn-out">Notre mission →</Link>
            </div>
          </Reveal>
          <Reveal className="identity-right" delayClass="reveal-delay-2">
            <div className="identity-pillars">
              <div className="pillar">
                <div className="pillar-ico">📖</div>
                <div className="pillar-body">
                  <div className="pillar-name">Section Coranique</div>
                  <div className="pillar-desc">Mémorisation complète du Saint Coran (Hifz) et apprentissage des règles de lecture (Tajwid) pour les enfants et adolescents.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-ico">⚡</div>
                <div className="pillar-body">
                  <div className="pillar-name">Primaire Accéléré</div>
                  <div className="pillar-desc">Un programme intensif de rattrapage permettant d'acquérir les bases académiques en un temps réduit après la mémorisation du Coran.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-ico">🏫</div>
                <div className="pillar-body">
                  <div className="pillar-name">Primaire Classique</div>
                  <div className="pillar-desc">Un cursus régulier combinant le programme scolaire officiel et une solide éducation religieuse et spirituelle.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-ico">📚</div>
                <div className="pillar-body">
                  <div className="pillar-name">Section Majaliss</div>
                  <div className="pillar-desc">Des cercles de savoir pour l'étude approfondie des sciences islamiques, de la jurisprudence (Fiqh), du dogme (Aqida) et de la langue arabe.</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="divider"></div>

      {/* ═══ PROGRAMMES ═══ */}
      <section className="sec programmes-section">
        <div className="inner">
          <Reveal className="progs-header">
            <div>
              <div className="eyelet">
                <div className="el-l"></div><span className="el-t">L'Institut Islamique</span>
              </div>
              <h2 className="s-title">Nos <em>4 Sections</em></h2>
            </div>
          </Reveal>

          <div className="progs-grid">
            <Reveal className="prog-card" delayClass="">
              <Link href="/programmes">
                <div className="prog-stripe" style={{ backgroundColor: 'var(--gold)' }}></div>
                <div className="prog-cover">
                  <div className="prog-cover-pattern"></div>
                  <div className="prog-cover-glow"></div>
                  <span className="prog-icon">📖</span>
                </div>
                <div className="prog-body">
                  <div className="prog-label">📖 Mémorisation & Maîtrise</div>
                  <div className="prog-title">Section Coranique</div>
                  <div className="prog-desc">Cette section est dédiée à l'enseignement rigoureux, à la mémorisation (Hifz) et à la maîtrise parfaite de la récitation coranique.</div>
                </div>
                <div className="prog-footer">
                  <span className="pf-meta">Apprentissage fondamental</span>
                  <span className="pf-arr">→</span>
                </div>
              </Link>
            </Reveal>
            <Reveal className="prog-card" delayClass="reveal-delay-1">
              <Link href="/programmes">
                <div className="prog-stripe" style={{ backgroundColor: 'var(--blue)' }}></div>
                <div className="prog-cover">
                  <div className="prog-cover-pattern"></div>
                  <div className="prog-cover-glow"></div>
                  <span className="prog-icon">⚡</span>
                </div>
                <div className="prog-body">
                  <div className="prog-label">⚡ Formation intensive · 3 ans</div>
                  <div className="prog-title">Cycle Primaire Accéléré</div>
                  <div className="prog-desc">Pour les élèves ayant mémorisé le Saint Coran. Ce cursus intensif valide le cycle primaire en 3 ans tout en préservant leurs acquis.</div>
                </div>
                <div className="prog-footer">
                  <span className="pf-meta">3 ans · Mémorisants du Coran</span>
                  <span className="pf-arr">→</span>
                </div>
              </Link>
            </Reveal>
            <Reveal className="prog-card" delayClass="reveal-delay-2">
              <Link href="/programmes">
                <div className="prog-stripe" style={{ backgroundColor: 'var(--green)' }}></div>
                <div className="prog-cover">
                  <div className="prog-cover-pattern"></div>
                  <div className="prog-cover-glow"></div>
                  <span className="prog-icon">🎓</span>
                </div>
                <div className="prog-body">
                  <div className="prog-label">🎓 Formation classique · 6 ans</div>
                  <div className="prog-title">Cycle Primaire Classique</div>
                  <div className="prog-desc">Un cursus complet sur 6 ans pour les élèves débutant. Il allie enseignement académique de qualité et éducation religieuse de base.</div>
                </div>
                <div className="prog-footer">
                  <span className="pf-meta">6 ans · Enseignement standard</span>
                  <span className="pf-arr">→</span>
                </div>
              </Link>
            </Reveal>
            <Reveal className="prog-card" delayClass="reveal-delay-3">
              <Link href="/programmes">
                <div className="prog-stripe" style={{ backgroundColor: 'var(--red)' }}></div>
                <div className="prog-cover">
                  <div className="prog-cover-pattern"></div>
                  <div className="prog-cover-glow"></div>
                  <span className="prog-icon">🕌</span>
                </div>
                <div className="prog-body">
                  <div className="prog-label">🕌 Sciences Supérieures</div>
                  <div className="prog-title">Section Majaliss</div>
                  <div className="prog-desc">Le pôle d'érudition théologique consacré à l'étude approfondie des sciences islamiques (jurisprudence, exégèse, hadith, langue arabe).</div>
                </div>
                <div className="prog-footer">
                  <span className="pf-meta">Spécialisation · Savoir avancé</span>
                  <span className="pf-arr">→</span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ═══ BIBLIOTHÈQUE ═══ */}
      <section className="sec biblio-section">
        <div className="inner biblio-layout">
          <div>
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
              <Link href="/bibliotheque" className="btn-gold">Parcourir la bibliothèque</Link>
              <Link href="/bibliotheque" className="btn-out">Accès libre gratuit →</Link>
            </div>
          </div>
          <div>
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
        </div>
      </section>

      <div className="divider"></div>

      {/* ═══ CAMPUS ═══ */}
      <section className="sec campus-section">
        <div className="inner">
          <Reveal>
            <div className="eyelet">
              <div className="el-l"></div><span className="el-t">Présence territoriale</span>
              <div className="el-l"></div>
            </div>
            <h2 className="s-title">8 campus <em>à Dakar</em></h2>
            <p className="s-desc">Daara Taysiroul Hassir est présente dans 8 quartiers de Dakar pour être proche de chaque
              famille, chaque communauté.</p>
          </Reveal>
          <div className="campus-grid">
            <div className="campus-card principal">
              <span className="cc-ico">🏛️</span>
              <div className="cc-name">Plateau</div>
              <div className="cc-addr">Av. Léopold Sédar Senghor, Dakar-Plateau</div>
              <div className="cc-meta"><span className="cc-tag">Siège</span><span className="cc-tag">1 200 étudiants</span></div>
            </div>
            <div className="campus-card">
              <span className="cc-ico">🕌</span>
              <div className="cc-name">Ouakam</div>
              <div className="cc-addr">Route de l'Aéroport, Ouakam</div>
              <div className="cc-meta"><span className="cc-tag">480 étudiants</span></div>
            </div>
            <div className="campus-card">
              <span className="cc-ico">🌊</span>
              <div className="cc-name">Almadies</div>
              <div className="cc-addr">Route des Almadies, Ngor</div>
              <div className="cc-meta"><span className="cc-tag">350 étudiants</span></div>
            </div>
            <div className="campus-card">
              <span className="cc-ico">🔬</span>
              <div className="cc-name">Hann</div>
              <div className="cc-addr">Cité Hann Marinas, Dakar</div>
              <div className="cc-meta"><span className="cc-tag">Tech</span><span className="cc-tag">420 étudiants</span></div>
            </div>
            <div className="campus-card">
              <span className="cc-ico">🏘️</span>
              <div className="cc-name">Parcelles Assainies</div>
              <div className="cc-addr">Unité 15, Parcelles Assainies</div>
              <div className="cc-meta"><span className="cc-tag">290 étudiants</span></div>
            </div>
            <div className="campus-card">
              <span className="cc-ico">📚</span>
              <div className="cc-name">Pikine</div>
              <div className="cc-addr">Rue 10, Pikine Icotaf</div>
              <div className="cc-meta"><span className="cc-tag">260 étudiants</span></div>
            </div>
            <div className="campus-card">
              <span className="cc-ico">🌳</span>
              <div className="cc-name">Guédiawaye</div>
              <div className="cc-addr">Cité Fadia, Guédiawaye</div>
              <div className="cc-meta"><span className="cc-tag">Nouveau</span><span className="cc-tag">180 étudiants</span></div>
            </div>
            <Link href="/daara" className="campus-card campus-more">
              + Rufisque en 2026<br /><span>Voir tous les campus →</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ═══ TÉMOIGNAGES ═══ */}
      <section className="sec temoins-section">
        <div className="inner">
          <Reveal className="temoins-header">
            <div>
              <div className="eyelet">
                <div className="el-l"></div><span className="el-t">Ils nous ont fait confiance</span>
              </div>
              <h2 className="s-title">Paroles d'<em>alumni</em></h2>
            </div>
            <Link href="/daara" className="btn-out">Tous les témoignages →</Link>
          </Reveal>
          <div className="temoins-grid">
            <Reveal className="temoin-card">
              <span className="tc-flag">🇸🇳</span>
              <div className="tc-stars">⭐⭐⭐⭐⭐</div>
              <div className="tc-quote">« Daara Taysiroul Hassir m'a donné ce que je cherchais depuis des années : une formation
                technique de niveau international sans sacrifier ma foi. J'ai mémorisé 30 juz tout en obtenant ma licence en
                informatique. »</div>
              <div className="tc-bottom">
                <Image src="https://randomuser.me/api/portraits/men/22.jpg" alt="Ibrahima Sow" className="tc-av" width={48} height={48} style={{ objectFit: 'cover', padding: 0 }} />
                <div>
                  <div className="tc-name">Ibrahima Sow</div>
                  <div className="tc-role">Lead Développeur · Al-Mubtakir Tech · Promo 2021</div>
                </div>
              </div>
              <div className="tc-deco">❝</div>
            </Reveal>

            <Reveal className="temoin-card" delayClass="reveal-delay-2">
              <span className="tc-flag">🇬🇳</span>
              <div className="tc-stars">⭐⭐⭐⭐⭐</div>
              <div className="tc-quote">« Je venais de Conakry sans connexions à Dakar. La daara m'a offert une famille, un
                réseau et une formation. Aujourd'hui je dirige une startup d'AgriTech islamique avec 3 projets au Sahel. »
              </div>
              <div className="tc-bottom">
                <Image src="https://randomuser.me/api/portraits/men/54.jpg" alt="Mamadou Kouyaté" className="tc-av" width={48} height={48} style={{ objectFit: 'cover', padding: 0 }} />
                <div>
                  <div className="tc-name">Mamadou Kouyaté</div>
                  <div className="tc-role">CEO · AgriHalal Sahel · Promo 2020</div>
                </div>
              </div>
              <div className="tc-deco">❝</div>
            </Reveal>

            <Reveal className="temoin-card" delayClass="reveal-delay-4">
              <span className="tc-flag">🇫🇷</span>
              <div className="tc-stars">⭐⭐⭐⭐⭐</div>
              <div className="tc-quote">« J'ai suivi le Master IA & Éthique Islamique en ligne depuis Lyon. La qualité des cours
                est comparable aux meilleures universités européennes — avec en plus une profondeur spirituelle qu'on ne
                trouve nulle part ailleurs. »</div>
              <div className="tc-bottom">
                <Image src="https://randomuser.me/api/portraits/women/33.jpg" alt="Kenza Benali" className="tc-av" width={48} height={48} style={{ objectFit: 'cover', padding: 0 }} />
                <div>
                  <div className="tc-name">Kenza Benali</div>
                  <div className="tc-role">Data Scientist · ONG IslamicAI · Lyon, France</div>
                </div>
              </div>
              <div className="tc-deco">❝</div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* ═══ ACTUALITÉS ═══ */}
      <section className="sec actu-section">
        <div className="inner">
          <Reveal>
            <div>
              <div className="eyelet">
                <div className="el-l"></div><span className="el-t">La vie de la daara</span>
              </div>
              <h2 className="s-title">Dernières <em>actualités</em></h2>
            </div>
            <Link href="/actualites" className="btn-out">Toutes les actualités →</Link>
          </Reveal>
          <div className="actu-grid">
            <Reveal className="actu-main">
              <Link href="/actualites">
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
              </Link>
            </Reveal>
            <Reveal className="actu-small" delayClass="reveal-delay-2">
              <Link href="/actualites">
                <div className="actu-small-cover">
                  <div></div>
                  📖
                </div>
                <div className="actu-body">
                  <div className="actu-cat">📖 Coran & Spiritualité</div>
                  <div className="actu-title">12 étudiants obtiennent leur Ijaza de mémorisation complète</div>
                  <div className="actu-date">3 février 2025</div>
                </div>
              </Link>
            </Reveal>
            <Reveal className="actu-small" delayClass="reveal-delay-3">
              <Link href="/actualites">
                <div className="actu-small-cover">
                  <div></div>
                  🏆
                </div>
                <div className="actu-body">
                  <div className="actu-cat">🏆 Événements</div>
                  <div className="actu-title">Journées Portes Ouvertes 2025 — Inscriptions ouvertes</div>
                  <div className="actu-date">28 mars 2025 · Campus Plateau</div>
                </div>
              </Link>
            </Reveal>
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
        <Reveal className="cta-inner">
          <span className="cta-ar">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</span>
          <span className="cta-ar-tr">Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux</span>
          <div className="cta-line"></div>
          <h2>Rejoignez <em>Daara Taysiroul Hassir</em></h2>
          <p>Session 2025–2026 ouverte. Candidatures acceptées jusqu'au 30 juin 2025. Bourse d'excellence disponible pour
            les candidats méritants. Présentiel ou e-learning selon votre situation.</p>
          <div className="cta-btns">
            <Link href="/inscription" className="btn-gold">Déposer ma candidature</Link>
            <Link href="/programmes" className="btn-out">Découvrir les programmes</Link>
            <Link href="/contact" className="btn-out">Nous contacter</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
