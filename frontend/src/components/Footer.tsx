import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand-logo">
              <div>🕌</div>
              <div><span>دار تيسير العسير</span><span>DAARA TAYSIROUL HASSIR</span></div>
            </div>
            <span className="footer-brand-ar">نُورٌ عَلَى نُور</span>
            <span className="footer-brand-tagline">Lumière sur Lumière</span>
            <p className="footer-brand-p">Former les bâtisseurs de l'Afrique numérique dans la tradition islamique sénégalaise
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
              <li><Link href="#">Licence Hifz & Informatique</Link></li>
              <li><Link href="#">Master IA & Éthique</Link></li>
              <li><Link href="#">BTS Développement Web</Link></li>
              <li><Link href="#">Sciences Islamiques</Link></li>
              <li><Link href="#">E-Learning Taysiroul Hassir</Link></li>
              <li><Link href="#">Bibliothèque numérique</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>L'institution</h4>
            <ul>
              <li><Link href="#">Notre mission</Link></li>
              <li><Link href="#">La Daara</Link></li>
              <li><Link href="#">Corps enseignant</Link></li>
              <li><Link href="#">Nos campus</Link></li>
              <li><Link href="#">Vie associative</Link></li>
              <li><Link href="#">Actualités</Link></li>
              <li><Link href="#">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Nous rejoindre</h4>
            <ul>
              <li><Link href="#">Inscription 2025–2026</Link></li>
              <li><Link href="#">Bourse d'excellence</Link></li>
              <li><Link href="#">📍 Plateau, Dakar</Link></li>
              <li><Link href="tel:+221330000000">📞 +221 33 000 00 00</Link></li>
              <li><Link href="mailto:contact@daara-taysiroul-hassir.sn">✉️ contact@daara-taysiroul-hassir.sn</Link></li>
              <li><Link href="https://wa.me/221770000000">💬 WhatsApp</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Daara Taysiroul Hassir · Tous droits réservés · Dakar, Sénégal</p>
          <div className="footer-bottom-right">
            <Link href="#">Mentions légales</Link>
            <Link href="#">Politique de confidentialité</Link>
            <Link href="#">Plan du site</Link>
          </div>
          <span>بِسْمِ اللَّه</span>
        </div>
      </div>
    </footer>
  );
}
