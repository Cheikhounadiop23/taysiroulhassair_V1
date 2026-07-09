import Link from 'next/link';

export default function ProgrammesPage() {
  return (
    <main>
      <div className="geo-bg"></div>

      {/* ═══ PAGE HERO ═══ */}
      <section className="hero" style={{ minHeight: '60vh' }}>
        <div className="hero-bg"></div>

        <div className="hero-left" style={{ justifyContent: 'center' }}>
          <div className="hero-badge">اَلبَرَامِج</div>
          <h1>Nos <em>Programmes</em></h1>
          <p className="hero-desc">
            Découvrez nos 4 sections d'excellence, alliant mémorisation coranique, enseignement académique et études supérieures islamiques.
          </p>
        </div>
      </section>

      {/* ═══ PROGRAMMES GRID ═══ */}
      <section className="sec programmes-section">
        <div className="inner">
          <div className="progs-header">
            <div>
              <div className="eyelet">
                <div className="el-l"></div><span className="el-t">L'Institut Islamique</span>
              </div>
              <h2 className="s-title">Les 4 Sections de la <em>Daara</em></h2>
            </div>
          </div>

          <div className="progs-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>

            <div className="prog-card">
              <div className="prog-stripe"></div>
              <div className="prog-cover">
                <div className="prog-cover-pattern"></div>
                <div className="prog-cover-glow"></div>
                <span className="prog-icon">📖</span>
              </div>
              <div className="prog-body">
                <div className="prog-label">📖 Mémorisation & Maîtrise</div>
                <div className="prog-title">Section Coranique</div>
                <div className="prog-desc">Cette section est dédiée à l'enseignement rigoureux, à la mémorisation (Hifz) et à la maîtrise parfaite de la récitation coranique. Elle s'adresse aux élèves de tous âges souhaitant s'ancrer dans la parole divine.</div>
              </div>
              <div className="prog-footer">
                <span className="pf-meta">Apprentissage fondamental</span>
              </div>
              <div className="prog-line"></div>
            </div>

            <div className="prog-card">
              <div className="prog-stripe"></div>
              <div className="prog-cover">
                <div className="prog-cover-pattern"></div>
                <div className="prog-cover-glow"></div>
                <span className="prog-icon">⚡</span>
              </div>
              <div className="prog-body">
                <div className="prog-label">⚡ Formation intensive · 3 ans</div>
                <div className="prog-title">Cycle Primaire Accéléré</div>
                <div className="prog-desc">Pensé pour les élèves ayant déjà mémorisé le Saint Coran. Ce cursus intensif permet de valider l'ensemble du cycle primaire en seulement 3 ans, tout en préservant leurs acquis coraniques grâce à des révisions constantes.</div>
              </div>
              <div className="prog-footer">
                <span className="pf-meta">3 ans · Mémorisants du Coran</span>
              </div>
            </div>

            <div className="prog-card">
              <div className="prog-stripe"></div>
              <div className="prog-cover">
                <div className="prog-cover-pattern"></div>
                <div className="prog-cover-glow"></div>
                <span className="prog-icon">🎓</span>
              </div>
              <div className="prog-body">
                <div className="prog-label">🎓 Formation classique · 6 ans</div>
                <div className="prog-title">Cycle Primaire Classique</div>
                <div className="prog-desc">Un cursus complet étalé sur 6 ans pour les élèves débutant leur parcours. Il allie un enseignement académique de grande qualité (mathématiques, langues, sciences) et une éducation religieuse de base.</div>
              </div>
              <div className="prog-footer">
                <span className="pf-meta">6 ans · Enseignement standard</span>
              </div>
            </div>

            <div className="prog-card">
              <div className="prog-stripe"></div>
              <div className="prog-cover">
                <div className="prog-cover-pattern"></div>
                <div className="prog-cover-glow"></div>
                <span className="prog-icon">🕌</span>
              </div>
              <div className="prog-body">
                <div className="prog-label">🕌 Sciences Supérieures</div>
                <div className="prog-title">Section Majaliss</div>
                <div className="prog-desc">Le pôle d'érudition théologique de l'institut, exclusivement consacré à l'étude approfondie des sciences islamiques telles que la jurisprudence (Fiqh), l'exégèse (Tafsir), le Hadith et la grammaire arabe.</div>
              </div>
              <div className="prog-footer">
                <span className="pf-meta">Spécialisation · Savoir avancé</span>
              </div>
            </div>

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
        <div className="cta-inner">
          <span className="cta-ar">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</span>
          <span className="cta-ar-tr">Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux</span>
          <div className="cta-line"></div>
          <h2>Rejoignez <em>Daara Taysiroul Hassir</em></h2>
          <p>Session 2025–2026 ouverte. Candidatures acceptées jusqu'au 30 juin 2025. Bourse d'excellence disponible pour les candidats méritants.</p>
          <div className="cta-btns">
            <Link href="#" className="btn-gold">Déposer ma candidature</Link>
            <Link href="#" className="btn-out">Nous contacter</Link>
          </div>
        </div>
      </section>

    </main>
  );
}
