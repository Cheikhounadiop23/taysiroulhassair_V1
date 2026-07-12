import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export default function Partenaires() {
  const partenaires = [
    { name: 'Université Al-Azhar', category: 'Académique', desc: 'Partenariat d\'échange d\'étudiants et certification conjointe des diplômes en sciences islamiques.', logo: '🏛️' },
    { name: 'Islamic Development Bank', category: 'Institutionnel', desc: 'Soutien financier pour les bourses d\'excellence et l\'infrastructure technologique de nos 8 campus.', logo: '🏦' },
    { name: 'Tech4Sahel', category: 'Technologique', desc: 'Fournisseur de solutions Cloud et mentorat pour nos étudiants en cycle supérieur informatique.', logo: '💻' },
    { name: 'Fondation Maarif', category: 'Éducatif', desc: 'Programme bilatéral pour l\'amélioration continue des méthodes pédagogiques du Primaire Classique.', logo: '📚' },
    { name: 'Google for Education', category: 'Technologique', desc: 'Accès aux outils d\'apprentissage collaboratif pour l\'ensemble du corps enseignant.', logo: '🌐' },
    { name: 'Waqf Sénégal', category: 'Institutionnel', desc: 'Gestion des dotations pour assurer la pérennité financière de nos programmes de mémorisation.', logo: '🤲' },
  ];

  return (
    <main>
      <div className="geo-bg"></div>
      
      <section className="sec" style={{ paddingTop: '160px', paddingBottom: '80px' }}>
        <div className="inner" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
              <div className="eyelet" style={{ justifyContent: 'center' }}>
                <div className="el-l"></div><span className="el-t">Réseau</span><div className="el-l"></div>
              </div>
              <h1 className="s-title">Nos <em>Partenaires</em></h1>
              <p className="s-desc" style={{ marginTop: '1.5rem' }}>
                Daara Taysiroul Hassir collabore avec des institutions de renommée mondiale pour garantir l'excellence académique, technologique et spirituelle de ses formations.
              </p>
            </div>
          </Reveal>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem' 
          }}>
            {partenaires.map((p, i) => (
              <Reveal key={i} delayClass={`reveal-delay-${(i % 3) + 1}`}>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '2.5rem',
                  borderRadius: '2rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                className="hover-card-premium"
                >
                  <style>{`
                    .hover-card-premium:hover {
                      background: rgba(255, 255, 255, 0.08) !important;
                      transform: translateY(-5px);
                      border-color: rgba(201, 168, 76, 0.3) !important;
                    }
                  `}</style>
                  <div style={{ 
                    fontSize: '2.5rem', 
                    marginBottom: '1.5rem', 
                    background: 'rgba(0, 0, 0, 0.3)', 
                    width: '4rem', 
                    height: '4rem', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    borderRadius: '1rem', 
                    border: '1px solid rgba(255, 255, 255, 0.1)' 
                  }}>
                    {p.logo}
                  </div>
                  <div style={{ 
                    color: 'var(--gold)', 
                    fontSize: '0.75rem', 
                    fontFamily: 'var(--font-jost)', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.1em', 
                    marginBottom: '0.5rem',
                    fontWeight: 600
                  }}>
                    {p.category}
                  </div>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    fontFamily: 'var(--font-cormorant)', 
                    fontWeight: 700, 
                    marginBottom: '1rem' 
                  }}>
                    {p.name}
                  </h3>
                  <p style={{ 
                    color: 'rgba(255, 255, 255, 0.6)', 
                    fontSize: '0.95rem', 
                    lineHeight: 1.6,
                    flexGrow: 1
                  }}>
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delayClass="reveal-delay-4">
            <div style={{
              marginTop: '5rem',
              padding: '4rem',
              background: 'linear-gradient(135deg, rgba(201, 168, 76, 0.1) 0%, transparent 100%)',
              border: '1px solid rgba(201, 168, 76, 0.2)',
              borderRadius: '3rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-cormorant)', fontWeight: 700, marginBottom: '1rem' }}>Devenir Partenaire</h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '2.5rem', maxWidth: '600px', lineHeight: 1.6 }}>
                Vous partagez notre vision de l'excellence éducative alliant tradition et modernité ? Rejoignez notre réseau de partenaires et participez à la formation des leaders de demain.
              </p>
              <Link href="/contact" className="btn-gold" style={{ display: 'inline-flex' }}>
                Proposer un partenariat
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
