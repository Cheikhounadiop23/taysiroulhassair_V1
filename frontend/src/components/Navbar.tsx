// Navigation transversale. Configure les liens et les variantes de menu, puis gère l’interaction côté navigateur sur les écrans qui en ont besoin.

"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Gérer le scroll de la navbar
  useEffect(() => {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    const handleScroll = () => {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Gérer le overflow du body quand le menu est ouvert
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  if (pathname === '/inscription' || pathname === '/candidature' || pathname.startsWith('/admin')) return null;

  return (
    <nav id="main-nav">
      <Link href="/" className="nav-logo" onClick={closeMenu}>
        <div className="logo-circle">
          <img src="/Fichier 5.svg" alt="Logo de Daara Taysiroul Hassir" width="45" height="45" decoding="async"
            loading="eager" fetchPriority="high" />
        </div>
        <div className="logo-text">
          <span className="logo-ar">دار تيسير العسير</span>
          <span className="logo-en">DAARA TAYSIROUL HASSIR</span>
        </div>
      </Link>
      
      <ul className={`nav-links ${menuOpen ? 'mobile-open' : ''}`} id="nav-links">
        <li><Link href="/" onClick={closeMenu}>Accueil</Link></li>
        <li><Link href="/programmes" onClick={closeMenu}>Programmes</Link></li>
        <li><Link href="/mission" onClick={closeMenu}>Mission</Link></li>
        <li><Link href="/daara" onClick={closeMenu}>Daara</Link></li>
        <li><Link href="/bibliotheque" onClick={closeMenu}>Bibliothèque</Link></li>
        <li><Link href="/vie-associative" onClick={closeMenu}>Vie associative</Link></li>
        <li><Link href="/actualites" onClick={closeMenu}>Actualités</Link></li>
        <li><Link href="/contact" onClick={closeMenu}>Contact</Link></li>
      </ul>
      
      <Link href="/candidature" className="nav-cta" onClick={closeMenu}>Candidature</Link>
      
      <button 
        className={`hamburger ${menuOpen ? 'active' : ''}`} 
        id="hamburger" 
        type="button" 
        aria-label="Ouvrir le menu principal"
        aria-controls="nav-links" 
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span><span></span><span></span>
      </button>
    </nav>
  );
}
