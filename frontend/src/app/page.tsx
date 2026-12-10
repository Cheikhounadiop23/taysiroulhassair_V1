// Page d’accueil du daara. Assemble les sections de présentation, de formation pour orienter le visiteur vers les pages et formulaires dédiés.

'use client';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import { BookMarked, BookOpen, Brain, GraduationCap, Landmark, LibraryBig, Map, School, ScrollText, Sparkles, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsSection />

      <div className="divider"></div>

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
              <p className="s-desc">Daara Taysiroul Hassir propose à Touba un enseignement associant apprentissage du Coran, sciences islamiques et formation primaire.</p>
              <Link href="/mission" className="btn-out">Notre mission →</Link>
            </div>
          </Reveal>
          <Reveal className="identity-right" delayClass="reveal-delay-2">
            <div className="identity-pillars">
              <div className="pillar">
                <div className="pillar-ico"><BookOpen size={30} strokeWidth={1.8} /></div>
                <div className="pillar-body">
                  <div className="pillar-name">Section Coranique</div>
                  <div className="pillar-desc">Mémorisation complète du Saint Coran (Hifz) et apprentissage des règles de lecture (Tajwid) pour les enfants et adolescents.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-ico"><Zap size={30} strokeWidth={1.8} /></div>
                <div className="pillar-body">
                  <div className="pillar-name">Primaire Accéléré</div>
                  <div className="pillar-desc">Un programme intensif de rattrapage permettant d'acquérir les bases académiques en un temps réduit après la mémorisation du Coran.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-ico"><School size={30} strokeWidth={1.8} /></div>
                <div className="pillar-body">
                  <div className="pillar-name">Primaire normal</div>
                  <div className="pillar-desc">Un cursus régulier combinant le programme scolaire officiel et une solide éducation religieuse et spirituelle.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-ico"><LibraryBig size={30} strokeWidth={1.8} /></div>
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
                  <div className="prog-cover-glow"></div>
                  <span className="prog-icon"><BookOpen size={50} strokeWidth={1.8} /></span>
                </div>
                <div className="prog-body">
                  <div className="prog-label"><BookOpen size={18} strokeWidth={2} aria-hidden="true" /> Mémorisation & Maîtrise</div>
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
                  <div className="prog-cover-glow"></div>
                  <span className="prog-icon"><Zap size={50} strokeWidth={1.8} /></span>
                </div>
                <div className="prog-body">
                  <div className="prog-label"><Zap size={18} strokeWidth={2} aria-hidden="true" /> Formation intensive · 3 ans</div>
                  <div className="prog-title">Cycle Primaire Accéléré</div>
                  <div className="prog-desc">Une section de trois ans, avec un programme distinct du Primaire normal. Les conditions d’admission sont à confirmer auprès du Daara.</div>
                </div>
                <div className="prog-footer">
                  <span className="pf-meta">Section de trois ans</span>
                  <span className="pf-arr">→</span>
                </div>
              </Link>
            </Reveal>
            <Reveal className="prog-card" delayClass="reveal-delay-2">
              <Link href="/programmes">
                <div className="prog-stripe" style={{ backgroundColor: 'var(--green)' }}></div>
                <div className="prog-cover">
                  <div className="prog-cover-glow"></div>
                  <span className="prog-icon"><GraduationCap size={50} strokeWidth={1.8} /></span>
                </div>
                <div className="prog-body">
                  <div className="prog-label"><GraduationCap size={18} strokeWidth={2} aria-hidden="true" /> Formation primaire · 6 ans</div>
                  <div className="prog-title">Cycle Primaire normal</div>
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
                  <div className="prog-cover-glow"></div>
                  <span className="prog-icon"><Landmark size={50} strokeWidth={1.8} /></span>
                </div>
                <div className="prog-body">
                  <div className="prog-label"><Landmark size={18} strokeWidth={2} aria-hidden="true" /> Sciences Supérieures</div>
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

      <section className="sec biblio-section">
        <div className="inner biblio-layout">
          <div>
            <div className="eyelet">
              <div className="el-l"></div><span className="el-t">Ressources numériques</span>
            </div>
            <h2 className="s-title">La <em>Bibliothèque</em><br />Taysiroul Hassir</h2>
            <p className="s-desc">Un espace consacré aux ressources pédagogiques et aux lectures. Le catalogue sera présenté après validation des documents par le Daara.</p>
            
            <div>
              <Link href="/bibliotheque" className="btn-gold">Parcourir la bibliothèque</Link>
              <Link href="/bibliotheque" className="btn-out">Informations sur les ressources</Link>
            </div>
          </div>
          <div>
            <div className="biblio-books-preview">
              <div className="bbp-book">
                <div className="bbp-spine"></div><BookOpen size={18} aria-hidden="true" />
              </div>
              <div className="bbp-book">
                <div className="bbp-spine"></div><Brain size={18} aria-hidden="true" />
              </div>
              <div className="bbp-book">
                <div className="bbp-spine"></div><BookMarked size={18} aria-hidden="true" />
              </div>
              <div className="bbp-book">
                <div className="bbp-spine"></div><Sparkles size={18} aria-hidden="true" />
              </div>
              <div className="bbp-book">
                <div className="bbp-spine"></div><Landmark size={18} aria-hidden="true" />
              </div>
              <div className="bbp-book">
                <div className="bbp-spine"></div><Zap size={18} aria-hidden="true" />
              </div>
              <div className="bbp-book">
                <div className="bbp-spine"></div><ScrollText size={18} aria-hidden="true" />
              </div>
              <div className="bbp-book">
                <div className="bbp-spine"></div><Map size={18} aria-hidden="true" />
              </div>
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

      <section className="sec campus-section">
        <div className="inner">
          <Reveal>
            <div className="eyelet">
              <div className="el-l"></div><span className="el-t">Présence territoriale</span>
              <div className="el-l"></div>
            </div>
            <h2 className="s-title">La Daara <em>à Touba</em></h2>
            <p className="s-desc">La Daara Taysiroul Hassir exerce à Touba, au Sénégal. Les coordonnées précises et les modalités de visite restent à confirmer auprès de l’établissement.</p>
          </Reveal>
          
        </div>
      </section>

      <div className="divider"></div>
<section className="cta-section">
        <div className="cta-bg"></div>
        <Reveal className="cta-inner">
          <span className="cta-ar">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</span>
          <span className="cta-ar-tr">Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux</span>
          <div className="cta-line"></div>
          <h2>Rejoignez <em>Daara Taysiroul Hassir</em></h2>
          <p>Choisissez votre section et transmettez une demande de préinscription. Le Daara vous appellera pour expliquer les étapes suivantes, sans délai fixe annoncé.</p>
          <div className="cta-btns">
            <Link href="/inscription" className="btn-gold">Me préinscrire</Link>
            <Link href="/programmes" className="btn-out">Découvrir les programmes</Link>
            <Link href="/contact" className="btn-out">Nous contacter</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
