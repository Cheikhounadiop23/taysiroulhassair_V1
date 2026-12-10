// Anime un nombre depuis sa valeur initiale jusqu’à la cible. Le composant restitue l’état courant dans le libellé visible.

'use client';
import { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({ target, className = '' }: { target: number; className?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  // Observe la visibilité depuis le navigateur et libère l’observateur lors du nettoyage de l’effet.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let current = 0;
          const increment = target / 60;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className={className}>
      {count.toLocaleString('fr-FR')}
    </span>
  );
}
