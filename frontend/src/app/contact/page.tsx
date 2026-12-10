// Page de contact publique. Fournit le contexte et les informations de contact disponibles, et délègue l’envoi au composant ContactForm.

"use client";

import Link from 'next/link';
import ContactForm from '../../components/ContactForm';
import { GraduationCap, Users, Handshake, Newspaper } from 'lucide-react';

export default function Contact() {
  return (
    <main className="page-contact">
      <section className="hero">
  <div className="hero-bg"></div>
  <div className="hero-vline"><div className="hero-vline-dot"></div></div>
  <div className="hero-deco-num">نور</div>
  <div className="hero-content">
    <div className="hero-left">
      <div className="hero-label">تَوَاصَل مَعَنَا — Parlons-nous</div>
      <h1 className="hero-h1">Nous<em>contacter</em></h1>
      <div className="hero-verse">
        <span className="hero-verse-ar">وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى</span>
        <span className="hero-verse-fr">« Entraidez-vous dans la piété et la droiture »</span>
        <span className="hero-verse-ref">— Sourate Al-Mâ'ida, 5:2</span>
      </div>
      <p className="hero-desc">Que vous soyez un futur apprenant, un parent, un étudiant ou un partenaire, vous pouvez préciser votre demande dans le formulaire ci-dessous. Aucun délai fixe de réponse n’est annoncé.</p>
    </div>
    <div className="hero-right"><div className="quick-contacts">
    <div className="qc-header">Touba · Sénégal</div>
    <p style={{padding:'1.5rem',lineHeight:1.8}}>L’adresse précise, les numéros de téléphone et WhatsApp, les adresses e-mail et les horaires d’accueil restent à confirmer auprès du Daara.</p>
    <Link href="#formulaire" className="btn-gold">Utiliser le formulaire</Link>
  </div></div>
  </div>
  <div className="hero-breadcrumb"><Link href="/">Accueil</Link><span>›</span><span>Contact</span></div>
</section>

<div className="divider"></div>

<section className="section aiguillage-section">
  <div className="s-inner">
    <div className="aiguillage-header">
      <div className="eyelet daara-taysiroul-hassir-contact-inl-001"><div className="el-line"></div><span className="el-txt">Trouver le bon interlocuteur</span><div className="el-line r"></div></div>
      <h2 className="s-title daara-taysiroul-hassir-contact-inl-002">Vous êtes… <em>qui ?</em></h2>
      <p className="daara-taysiroul-hassir-contact-inl-003">Sélectionnez votre profil pour être orienté vers le bon interlocuteur de Daara Taysiroul Hassir.</p>
    </div>
    <div className="aiguillage-grid">
      <Link href="#formulaire" className="aig-card">
        <div className="aig-num">01</div>
        <span className="aig-icon"><GraduationCap size={24} /></span>
        <div className="aig-who">Futur étudiant</div>
        <h3 className="aig-title">Je veux m'inscrire à Daara Taysiroul Hassir</h3>
        <p className="aig-desc">Informations sur les programmes, conditions d'admission, frais, bourses et dates de rentrée.</p>
        <div className="aig-cta">Contacter l'admission <span>→</span></div>
      </Link>
      <Link href="#formulaire" className="aig-card">
        <div className="aig-num">02</div>
        <span className="aig-icon"><Users size={24} /></span>
        <div className="aig-who">Parent / Famille</div>
        <h3 className="aig-title">Mon enfant est étudiant ou candidat</h3>
        <p className="aig-desc">Suivi académique, vie à l'internat, rencontres avec les enseignants et les cheikhs.</p>
        <div className="aig-cta">Nous écrire <span>→</span></div>
      </Link>
      <Link href="#formulaire" className="aig-card">
        <div className="aig-num">03</div>
        <span className="aig-icon"><Handshake size={24} /></span>
        <div className="aig-who">Partenaire / Institution</div>
        <h3 className="aig-title">Je représente une organisation</h3>
        <p className="aig-desc">Partenariats académiques, conventions de stage, bourses d'entreprise et mécénat.</p>
        <div className="aig-cta">Parler à la direction <span>→</span></div>
      </Link>
      <Link href="#formulaire" className="aig-card">
        <div className="aig-num">04</div>
        <span className="aig-icon"><Newspaper size={24} /></span>
        <div className="aig-who">Presse / Chercheur</div>
        <h3 className="aig-title">Je souhaite documenter notre approche</h3>
        <p className="aig-desc">Demandes d'interview, visites de campus, dossiers de presse, thèses et recherches.</p>
        <div className="aig-cta">Service communication <span>→</span></div>
      </Link>
    </div>
  </div>
</section>

<div className="divider"></div>

<section className="section form-section" id="formulaire">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-contact-inl-004">
      <div className="eyelet"><div className="el-line"></div><span className="el-txt">Formulaire de contact</span></div>
      <h2 className="s-title">Envoyez-nous<br />votre <em>message</em></h2>
    </div>
    <ContactForm />
  </div>
</section>

<div className="divider"></div>
</main>
  );
}
