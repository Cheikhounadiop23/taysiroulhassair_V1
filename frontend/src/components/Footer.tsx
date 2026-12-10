// Pied de page transversal. Centralise les rubriques, coordonnées de démonstration et liens qui complètent la navigation principale.

'use client';

import SiteIcon from '@/components/SiteIcon';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  if (pathname === '/inscription' || pathname.startsWith('/admin')) return null;

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand-logo">
              <div className="logo-circle">
                <img src="/Fichier 5.svg" alt="Logo de Daara Taysiroul Hassir" width="45" height="45" decoding="async" loading="lazy" />
              </div>
              <div><span>دار تيسير العسير</span><span>DAARA TAYSIROUL HASSIR</span></div>
            </div>
            <span className="footer-brand-ar">نُورٌ عَلَى نُور</span>
            <span className="footer-brand-tagline">Lumière sur Lumière</span>
            <p className="footer-brand-p">Préserver et transmettre la sagesse coranique dans la tradition islamique sénégalaise
              à Touba.</p>
            
          </div>

          <div className="footer-col">
            <h4>Formation</h4>
            <ul>
              <li><Link href="/programmes">Tous les programmes</Link></li>
              <li><Link href="/programmes">Section Coranique</Link></li>
              <li><Link href="/programmes">Primaire Accéléré</Link></li>
              <li><Link href="/programmes">Primaire normal</Link></li>
              <li><Link href="/programmes">Section Majaliss</Link></li>
              <li><Link href="/bibliotheque">Bibliothèque numérique</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>L'institution</h4>
            <ul>
              <li><Link href="/mission">Notre mission</Link></li>
              <li><Link href="/daara">La Daara</Link></li>
              
              
              <li><Link href="/vie-associative">Vie associative</Link></li>
              <li><Link href="/actualites">Actualités</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Nous rejoindre</h4>
            <ul>
              <li><Link href="/inscription">Préinscription</Link></li>
              <li><Link href="/candidature">Candidature avec pièces</Link></li>
              <li><Link href="/daara"><SiteIcon symbol="📍" /> Touba, Sénégal</Link></li>
              <li><span><SiteIcon symbol="📞" /> Téléphone à confirmer</span></li>
              <li><span><SiteIcon symbol="✉️" /> E-mail à confirmer</span></li>
              <li><span><SiteIcon symbol="💬" /> WhatsApp à confirmer</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p><SiteIcon symbol="©" /> Daara Taysiroul Hassir · Touba, Sénégal · Site de démonstration</p>
          <div className="footer-bottom-right">
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Politique de confidentialité</Link>
            <Link href="/plan-du-site">Plan du site</Link>
          </div>
          <span>بِسْمِ اللَّه</span>
        </div>
      </div>
    </footer>
  );
}
