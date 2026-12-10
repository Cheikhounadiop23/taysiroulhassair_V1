// Galerie des visuels de démonstration. La collection locale associe les images à leurs informations de présentation puis alimente la grille.

import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export default function Galerie() {
  // Collection éditoriale locale, parcourue au rendu pour produire des éléments ayant la même structure.
  const images = [
    { src: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=1200', alt: 'Mosquée et architecture', span: 'col-span-1 row-span-2' },
    { src: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&q=80&w=800', alt: 'Lecture du Saint Coran', span: 'col-span-1 row-span-1' },
    { src: 'https://images.unsplash.com/photo-1603349136288-95d87bd0a268?auto=format&fit=crop&q=80&w=800', alt: 'Prières et recueillement', span: 'col-span-1 row-span-1' },
    { src: 'https://images.unsplash.com/photo-1519817914152-2a640c047190?auto=format&fit=crop&q=80&w=1200', alt: 'Campus technologique', span: 'col-span-2 row-span-1' },
    { src: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&q=80&w=800', alt: 'Calligraphie Islamique', span: 'col-span-1 row-span-1' },
    { src: 'https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=800', alt: 'Étudiants en concentration', span: 'col-span-1 row-span-1' },
  ];

  return (
    <main>
      <div className="geo-bg"></div>
      
      {/* Transforme le catalogue local de visuels en cartes de galerie avec leur texte de présentation. */}
      <section className="sec" style={{ paddingTop: '160px', paddingBottom: '80px' }}>
        <div className="inner" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
              <div className="eyelet" style={{ justifyContent: 'center' }}>
                <div className="el-l"></div><span className="el-t">Immersion</span><div className="el-l"></div>
              </div>
              <h1 className="s-title">Galerie <em>Photographique</em></h1>
              <p className="s-desc" style={{ marginTop: '1.5rem' }}>
                Découvrez, à travers cette galerie de démonstration, des exemples d'environnements d'apprentissage associés à la Daara à Touba.
              </p>
            </div>
          </Reveal>

          <style>{`
            .galerie-grid {
              display: grid;
              grid-template-columns: repeat(1, 1fr);
              gap: 1.5rem;
              grid-auto-rows: 250px;
            }
            @media (min-width: 768px) {
              .galerie-grid {
                grid-template-columns: repeat(3, 1fr);
              }
              .col-span-1 { grid-column: span 1; }
              .col-span-2 { grid-column: span 2; }
              .row-span-1 { grid-row: span 1; }
              .row-span-2 { grid-row: span 2; }
            }
            .galerie-item {
              position: relative;
              border-radius: 2rem;
              overflow: hidden;
              border: 1px solid rgba(255,255,255,0.1);
              background: rgba(0,0,0,0.5);
            }
            .galerie-item img {
              transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
              object-fit: cover;
            }
            .galerie-item:hover img {
              transform: scale(1.08);
            }
            .galerie-overlay {
              position: absolute;
              inset: 0;
              background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 50%, transparent 100%);
              opacity: 0;
              transition: opacity 0.4s ease;
              display: flex;
              align-items: flex-end;
              padding: 2rem;
            }
            .galerie-item:hover .galerie-overlay {
              opacity: 1;
            }
          `}</style>

          <div className="galerie-grid">
            {images.map((img, idx) => (
              <Reveal key={idx} delayClass={`reveal-delay-${(idx % 4) + 1}`}>
                <div className={`galerie-item ${img.span}`} style={{ height: '100%' }}>
                  <Image 
                    src={img.src} 
                    alt={img.alt} 
                    fill 
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="galerie-overlay">
                    <span style={{ 
                      color: 'white', 
                      fontFamily: 'var(--font-jost)', 
                      fontWeight: 600, 
                      fontSize: '1.2rem',
                      letterSpacing: '0.02em',
                      transform: 'translateY(10px)',
                      transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    }} className="overlay-text">
                      {img.alt}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <style>{`
            .galerie-item:hover .overlay-text {
              transform: translateY(0);
            }
          `}</style>

          <Reveal delayClass="reveal-delay-3">
            <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
              <Link href="/daara" className="btn-out">Retour à la présentation du Daara</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
