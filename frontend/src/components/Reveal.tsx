'use client';
import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, className = '', delayClass = '' }: { children: React.ReactNode; className?: string; delayClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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
