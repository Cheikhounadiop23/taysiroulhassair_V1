// Composant d’apparition au défilement. Associe l’observation du conteneur aux classes visuelles et nettoie cette observation quand le composant est retiré.

'use client';
import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, className = '', delayClass = '' }: { children: React.ReactNode; className?: string; delayClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Observe la visibilité depuis le navigateur et libère l’observateur lors du nettoyage de l’effet.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className} reveal ${delayClass} ${isVisible ? 'visible' : ''}`}>
      {children}
    </div>
  );
}
