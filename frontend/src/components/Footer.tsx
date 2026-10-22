'use client';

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
              depuis 2004. 8 campus · 3 200 étudiants · 18 pays.</p>
            <div className="footer-socials">
              <Link href="https://facebook.com/DaaraAlNourDakar" className="social-btn" title="Facebook">f</Link>
              <Link href="https://instagram.com/daara_taysiroul_hassir" className="social-btn" title="Instagram">ig</Link>
              <Link href="https://youtube.com/@DaaraAlNourTV" className="social-btn" title="YouTube">yt</Link>
              <Link href="https://linkedin.com/company/daara-taysiroul-hassir" className="social-btn" title="LinkedIn">in</Link>
              <Link href="https://wa.me/221770000000" className="social-btn" title="WhatsApp">wa</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Formation</h4>
            <ul>
              <li><Link href="/programmes">Tous les programmes</Link></li>
              <li><Link href="/programmes">Section Coranique</Link></li>
              <li><Link href="/programmes">Primaire Accéléré</Link></li>
              <li><Link href="/programmes">Primaire Classique</Link></li>
              <li><Link href="/programmes">Section Majaliss</Link></li>
              <li><Link href="/bibliotheque">Bibliothèque numérique</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>L'institution</h4>
            <ul>
              <li><Link href="/mission">Notre mission</Link></li>
              <li><Link href="/daara">La Daara</Link></li>
              <li><Link href="/daara">Corps enseignant</Link></li>
              <li><Link href="/daara">Nos campus</Link></li>
              <li><Link href="/vie-associative">Vie associative</Link></li>
              <li><Link href="/actualites">Actualités</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Nous rejoindre</h4>
            <ul>
              <li><Link href="/inscription">Inscription 2025–2026</Link></li>
              <li><Link href="/candidature">Bourse d'excellence — candidater</Link></li>
              <li><Link href="/daara">📍 Plateau, Dakar</Link></li>
              <li><Link href="tel:+221330000000">📞 +221 33 000 00 00</Link></li>
              <li><Link href="mailto:contact@daara-taysiroul-hassir.sn">✉️ contact@daara-taysiroul-hassir.sn</Link></li>
              <li><Link href="https://wa.me/221770000000">💬 WhatsApp</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Daara Taysiroul Hassir · Tous droits réservés · Dakar, Sénégal</p>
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
