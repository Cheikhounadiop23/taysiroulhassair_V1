"use client";

import Link from 'next/link';
import Script from 'next/script';
import { Phone, MessageCircle, Mail, GraduationCap, Handshake, Users, Newspaper, Check, ClipboardList, Landmark, Coins, BookOpen, Monitor, Bot, Map as MapIcon, Moon, Sparkles, MapPin, Globe, Star, Bus, Laptop, Award, HelpCircle, Trophy } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faYoutube, faLinkedin } from '@fortawesome/free-brands-svg-icons';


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
      <p className="hero-desc">Que vous soyez un futur étudiant, un parent, un partenaire ou simplement curieux — nous sommes à votre écoute. Chaque message reçoit une réponse personnalisée dans les 72 heures.</p>
    </div>
    <div className="hero-right">
      <div className="quick-contacts">
        <div className="qc-header">
          <span className="qc-header-ar">وَسَائِلُ التَّوَاصُل</span>
          <div className="qc-live"><span className="qc-live-dot"></span>Disponible</div>
        </div>
        <Link href="tel:+221330000000" className="qc-item">
          <div className="qc-icon-box"><Phone className="w-5 h-5" /></div>
          <div className="qc-body"><div className="qc-label">Téléphone principal</div><div className="qc-value">+221 33 000 00 00</div><div className="qc-detail">Lun–Ven 08h–17h · Sam 09h–13h</div></div>
          <div className="qc-arrow">→</div>
        </Link>
        <Link href="https://wa.me/221770000000" className="qc-item">
          <div className="qc-icon-box"><MessageCircle className="w-5 h-5" /></div>
          <div className="qc-body"><div className="qc-label">WhatsApp</div><div className="qc-value">+221 77 000 00 00</div><div className="qc-detail">7j/7 · 08h–20h · Réponse rapide</div></div>
          <div className="qc-badge">Rapide</div>
          <div className="qc-arrow">→</div>
        </Link>
        <Link href="mailto:contact@daara-taysiroul-hassir.sn" className="qc-item">
          <div className="qc-icon-box"><Mail className="w-5 h-5" /></div>
          <div className="qc-body"><div className="qc-label">Email général</div><div className="qc-value">contact@daara-taysiroul-hassir.sn</div><div className="qc-detail">Réponse sous 72h garantie</div></div>
          <div className="qc-arrow">→</div>
        </Link>
        <Link href="mailto:admission@daara-taysiroul-hassir.sn" className="qc-item">
          <div className="qc-icon-box"><GraduationCap className="w-5 h-5" /></div>
          <div className="qc-body"><div className="qc-label">Admissions</div><div className="qc-value">admission@daara-taysiroul-hassir.sn</div><div className="qc-detail">Dossiers · Programmes · Bourses</div></div>
          <div className="qc-arrow">→</div>
        </Link>
        <Link href="mailto:partenaires@daara-taysiroul-hassir.sn" className="qc-item">
          <div className="qc-icon-box"><Handshake className="w-5 h-5" /></div>
          <div className="qc-body"><div className="qc-label">Partenariats</div><div className="qc-value">partenaires@daara-taysiroul-hassir.sn</div><div className="qc-detail">Entreprises · Institutions · ONG</div></div>
          <div className="qc-arrow">→</div>
        </Link>
        <div className="qc-hours">
          <div className="qc-hour-item"><strong>Lun–Ven</strong> 08h–17h</div>
          <div className="qc-hour-item"><strong>Samedi</strong> 09h–13h</div>
          <div className="qc-hour-item"><strong>Dimanche</strong> Fermé</div>
        </div>
      </div>
    </div>
  </div>
  <div className="hero-breadcrumb"><Link href="/">Accueil</Link><span>›</span><span>Contact</span></div>
</section>

<div className="divider"></div>

{/* AIGUILLAGE */}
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
        <span className="aig-icon"><GraduationCap className="w-5 h-5" /></span>
        <div className="aig-who">Futur étudiant</div>
        <h3 className="aig-title">Je veux m'inscrire à Daara Taysiroul Hassir</h3>
        <p className="aig-desc">Informations sur les programmes, conditions d'admission, frais, bourses et dates de rentrée.</p>
        <div className="aig-cta">Contacter l'admission <span>→</span></div>
      </Link>
      <Link href="#formulaire" className="aig-card">
        <div className="aig-num">02</div>
        <span className="aig-icon"><Users className="w-5 h-5" /></span>
        <div className="aig-who">Parent / Famille</div>
        <h3 className="aig-title">Mon enfant est étudiant ou candidat</h3>
        <p className="aig-desc">Suivi académique, vie à l'internat, rencontres avec les enseignants et les cheikhs.</p>
        <div className="aig-cta">Nous écrire <span>→</span></div>
      </Link>
      <Link href="#formulaire" className="aig-card">
        <div className="aig-num">03</div>
        <span className="aig-icon"><Handshake className="w-5 h-5" /></span>
        <div className="aig-who">Partenaire / Institution</div>
        <h3 className="aig-title">Je représente une organisation</h3>
        <p className="aig-desc">Partenariats académiques, conventions de stage, bourses d'entreprise et mécénat.</p>
        <div className="aig-cta">Parler à la direction <span>→</span></div>
      </Link>
      <Link href="#formulaire" className="aig-card">
        <div className="aig-num">04</div>
        <span className="aig-icon"><Newspaper className="w-5 h-5" /></span>
        <div className="aig-who">Presse / Chercheur</div>
        <h3 className="aig-title">Je souhaite documenter notre approche</h3>
        <p className="aig-desc">Demandes d'interview, visites de campus, dossiers de presse, thèses et recherches.</p>
        <div className="aig-cta">Service communication <span>→</span></div>
      </Link>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* FORMULAIRE MULTI-ÉTAPES */}
<section className="section form-section" id="formulaire">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-contact-inl-004">
      <div className="eyelet"><div className="el-line"></div><span className="el-txt">Formulaire de contact</span></div>
      <h2 className="s-title">Envoyez-nous<br />votre <em>message</em></h2>
    </div>
    <div className="form-layout">
      {/* Sidebar */}
      <div className="form-steps-sidebar">
        <div className="form-sidebar-top">
          <span className="form-sidebar-ar">تَوَاصَل مَعَنَا</span>
          <span className="form-sidebar-fr">Formulaire de contact</span>
        </div>
        <div className="step-nav">
          <button className="step-btn active" data-action="invoke" data-fn="goStep" data-args="1">
            <div className="step-circle"><span className="step-num">1</span><span className="step-check"><Check className="w-5 h-5" /></span></div>
            <div><span className="step-label">Vous identifier</span><span className="step-sublabel">Profil &amp; coordonnées</span></div>
          </button>
          <button className="step-btn" data-action="invoke" data-fn="goStep" data-args="2">
            <div className="step-circle"><span className="step-num">2</span><span className="step-check"><Check className="w-5 h-5" /></span></div>
            <div><span className="step-label">Votre demande</span><span className="step-sublabel">Objet &amp; détails</span></div>
          </button>
          <button className="step-btn" data-action="invoke" data-fn="goStep" data-args="3">
            <div className="step-circle"><span className="step-num">3</span><span className="step-check"><Check className="w-5 h-5" /></span></div>
            <div><span className="step-label">Programme souhaité</span><span className="step-sublabel">Optionnel</span></div>
          </button>
          <button className="step-btn" data-action="invoke" data-fn="goStep" data-args="4">
            <div className="step-circle"><span className="step-num">4</span><span className="step-check"><Check className="w-5 h-5" /></span></div>
            <div><span className="step-label">Confirmer &amp; envoyer</span><span className="step-sublabel">Récapitulatif</span></div>
          </button>
        </div>
        <div className="form-sidebar-bottom">
          <div className="form-progress-label">Progression</div>
          <div className="form-progress-bar"><div className="form-progress-fill daara-taysiroul-hassir-contact-inl-005" id="progressFill"></div></div>
          <div className="form-progress-pct" id="progressPct">25%</div>
        </div>
      </div>

      {/* Panels */}
      <div className="form-panel-wrap">
        {/* Header panel 1 */}
        <div id="step-header-1" className="form-panel-header">
          <h3 className="form-panel-title">Dites-nous qui vous êtes</h3>
          <span className="form-panel-step">Étape 1 sur 4</span>
        </div>
        {/* Panel 1 */}
        <div id="panel-1" className="form-panel active">
          <div className="choice-grid cols-3 daara-taysiroul-hassir-contact-inl-006">
            <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;profile&#x27;,&#x27;etudiant&#x27;"><span className="choice-icon"><GraduationCap className="w-5 h-5" /></span><div className="choice-label"><strong>Futur étudiant</strong>Candidature &amp; infos</div></div>
            <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;profile&#x27;,&#x27;parent&#x27;"><span className="choice-icon"><Users className="w-5 h-5" /></span><div className="choice-label"><strong>Parent / Tuteur</strong>Accompagnement</div></div>
            <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,'profile','alumni'"><span className="choice-icon"><Award className="w-5 h-5" /></span><div className="choice-label"><strong>Alumni</strong>Ancien étudiant</div></div>
            <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;profile&#x27;,&#x27;partenaire&#x27;"><span className="choice-icon"><Handshake className="w-5 h-5" /></span><div className="choice-label"><strong>Partenaire</strong>Institution / Entreprise</div></div>
            <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;profile&#x27;,&#x27;presse&#x27;"><span className="choice-icon"><Newspaper className="w-5 h-5" /></span><div className="choice-label"><strong>Presse / Chercheur</strong>Médias &amp; recherche</div></div>
            <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;profile&#x27;,&#x27;autre&#x27;"><span className="choice-icon"><MessageCircle className="w-5 h-5" /></span><div className="choice-label"><strong>Autre</strong>Question générale</div></div>
          </div>
          <div className="frow cols-2">
            <div className="fg"><label>Prénom *</label><input type="text" id="f-prenom" placeholder="Mamadou" /></div>
            <div className="fg"><label>Nom *</label><input type="text" id="f-nom" placeholder="Diallo" /></div>
          </div>
          <div className="frow cols-2">
            <div className="fg"><label>Email *</label><input type="email" id="f-email" placeholder="mamadou@example.com" /></div>
            <div className="fg"><label>Téléphone (WhatsApp)</label><input type="tel" id="f-tel" placeholder="+221 77 000 00 00" /></div>
          </div>
          <div className="frow cols-2">
            <div className="fg"><label>Ville / Pays</label><input type="text" id="f-ville" placeholder="Dakar, Sénégal" /></div>
            <div className="fg">
              <label>Comment nous avez-vous connus ?</label>
              <select id="f-source">
                <option value="">— Sélectionner —</option>
                <option>Bouche-à-oreille / famille</option>
                <option>Réseaux sociaux</option>
                <option>Google / Internet</option>
                <option>Événement / salon</option>
                <option>Imam / mosquée</option>
                <option>Ancien étudiant</option>
                <option>Presse / médias</option>
              </select>
            </div>
          </div>
        </div>

        {/* Header panel 2 */}
        <div id="step-header-2" className="form-panel-header daara-taysiroul-hassir-contact-inl-007">
          <h3 className="form-panel-title">Quel est l'objet de votre message ?</h3>
          <span className="form-panel-step">Étape 2 sur 4</span>
        </div>
        {/* Panel 2 */}
        <div id="panel-2" className="form-panel">
          <div className="daara-taysiroul-hassir-contact-inl-008">
            <label className="daara-taysiroul-hassir-contact-inl-009">Sujet de votre demande *</label>
            <div className="choice-grid">
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;sujet&#x27;,&#x27;inscription&#x27;"><span className="choice-icon"><ClipboardList className="w-5 h-5" /></span><div className="choice-label"><strong>Inscription &amp; Admission</strong>Dossier, tests, rentrée</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,'sujet','programmes'"><span className="choice-icon"><BookOpen className="w-5 h-5" /></span><div className="choice-label"><strong>Programmes &amp; Cursus</strong>Contenu, durée, niveau</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;sujet&#x27;,&#x27;campus&#x27;"><span className="choice-icon"><Landmark className="w-5 h-5" /></span><div className="choice-label"><strong>Campus &amp; Internat</strong>Logement, vie quotidienne</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;sujet&#x27;,&#x27;bourses&#x27;"><span className="choice-icon"><Coins className="w-5 h-5" /></span><div className="choice-label"><strong>Bourses &amp; Financement</strong>Aides, tarifs, facilités</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;sujet&#x27;,&#x27;partenariat&#x27;"><span className="choice-icon"><Handshake className="w-5 h-5" /></span><div className="choice-label"><strong>Partenariat</strong>Convention, stage, don</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;sujet&#x27;,&#x27;autre&#x27;"><span className="choice-icon"><MessageCircle className="w-5 h-5" /></span><div className="choice-label"><strong>Autre question</strong>Renseignement général</div></div>
            </div>
          </div>
          <div className="frow"><div className="fg"><label>Objet du message *</label><input type="text" id="f-objet" placeholder="Résumez votre demande en quelques mots" /></div></div>
          <div className="frow"><div className="fg"><label>Votre message *</label><textarea id="f-message" rows={5} placeholder="Décrivez votre demande avec le plus de détails possible…" defaultValue=""></textarea><span className="fg-hint">Minimum 30 caractères · Réponse personnalisée sous 72h</span></div></div>
          <div className="frow cols-2">
            <div className="fg">
              <label>Urgence</label>
              <select id="f-urgence">
                <option>Pas urgente — je me renseigne</option>
                <option>Normale — réponse sous une semaine</option>
                <option>Urgente — réponse sous 48h souhaitée</option>
                <option>Très urgente — rentrée imminente</option>
              </select>
            </div>
            <div className="fg">
              <label>Contact préféré</label>
              <select id="f-contact-pref">
                <option>Email</option>
                <option>Téléphone</option>
                <option>WhatsApp</option>
                <option>Rendez-vous en personne</option>
                <option>Visio / Zoom</option>
              </select>
            </div>
          </div>
        </div>

        {/* Header panel 3 */}
        <div id="step-header-3" className="form-panel-header daara-taysiroul-hassir-contact-inl-007">
          <h3 className="form-panel-title">Programme &amp; Campus souhaités</h3>
          <span className="form-panel-step">Étape 3 sur 4 — Optionnel</span>
        </div>
        {/* Panel 3 */}
        <div id="panel-3" className="form-panel">
          <p className="daara-taysiroul-hassir-contact-inl-010">Ces informations nous aident à vous orienter vers le bon responsable. Vous pouvez passer cette étape si elle ne vous concerne pas.</p>
          <div className="daara-taysiroul-hassir-contact-inl-008">
            <label className="daara-taysiroul-hassir-contact-inl-009">Programme d'intérêt</label>
            <div className="choice-grid">
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;prog&#x27;,&#x27;hifz&#x27;"><span className="choice-icon"><BookOpen className="w-5 h-5 inline-block mr-1" /></span><div className="choice-label"><strong>Licence Hifz &amp; Informatique</strong>Programme phare · 3 ans</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;prog&#x27;,&#x27;bts-web&#x27;"><span className="choice-icon"><Monitor className="w-5 h-5" /></span><div className="choice-label"><strong>BTS Dev Web &amp; Mobile</strong>2 ans · BTS+</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;prog&#x27;,&#x27;master-ia&#x27;"><span className="choice-icon"><Bot className="w-5 h-5" /></span><div className="choice-label"><strong>Master IA &amp; Éthique</strong>Nouveau 2025</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,'prog','islamique'"><span className="choice-icon"><Moon className="w-5 h-5" /></span><div className="choice-label"><strong>Licence Sciences Islamiques</strong>3 ans</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,&#x27;prog&#x27;,&#x27;geomatique&#x27;"><span className="choice-icon"><MapIcon className="w-5 h-5" /></span><div className="choice-label"><strong>Licence Géomatique &amp; SIG</strong>3 ans</div></div>
              <div className="choice-item" data-action="invoke" data-fn="selectChoice" data-args="this,'prog','incertain'"><span className="choice-icon"><HelpCircle className="w-5 h-5" /></span><div className="choice-label"><strong>Pas encore décidé</strong>Besoin de conseils</div></div>
            </div>
          </div>
          <div className="frow cols-2">
            <div className="fg">
              <label>Campus préféré</label>
              <select id="f-campus">
                <option value="">— Pas de préférence —</option>
                <option>Plateau — Campus Principal</option>
                <option>Ouakam — Pôle Tech</option>
                <option>Almadies — Multimédia</option>
                <option>Hann — Géomatique</option>
                <option>Parcelles Assainies</option>
                <option>Pikine</option>
                <option>Guédiawaye</option>
                <option>Rufisque</option>
              </select>
            </div>
            <div className="fg">
              <label>Rentrée souhaitée</label>
              <select id="f-rentree">
                <option>Octobre 2025</option>
                <option>Octobre 2026</option>
                <option>Je me renseigne seulement</option>
              </select>
            </div>
          </div>
          <div className="frow cols-2">
            <div className="fg">
              <label>Niveau d'études actuel</label>
              <select id="f-niveau">
                <option value="">— Sélectionner —</option>
                <option>Brevet / 3ème</option>
                <option>Baccalauréat en cours</option>
                <option>Baccalauréat obtenu</option>
                <option>BTS / DUT</option>
                <option>Licence</option>
                <option>Master ou plus</option>
              </select>
            </div>
            <div className="fg">
              <label>Internat souhaité</label>
              <select id="f-internat">
                <option>Oui, si disponible</option>
                <option>Oui, indispensable</option>
                <option>Non, externe</option>
                <option>À déterminer</option>
              </select>
            </div>
          </div>
        </div>

        {/* Header panel 4 */}
        <div id="step-header-4" className="form-panel-header daara-taysiroul-hassir-contact-inl-007">
          <h3 className="form-panel-title">Vérifier &amp; envoyer</h3>
          <span className="form-panel-step">Étape 4 sur 4 — Récapitulatif</span>
        </div>
        {/* Panel 4 */}
        <div id="panel-4" className="form-panel">
          <p className="daara-taysiroul-hassir-contact-inl-011">Vérifiez vos informations avant l'envoi. Vous pouvez revenir en arrière pour modifier.</p>
          <div className="recap-grid">
            <div className="recap-item"><div className="recap-label">Identité</div><div className="recap-value" id="recap-nom">—</div></div>
            <div className="recap-item"><div className="recap-label">Email</div><div className="recap-value" id="recap-email">—</div></div>
            <div className="recap-item"><div className="recap-label">Téléphone</div><div className="recap-value" id="recap-tel">—</div></div>
            <div className="recap-item"><div className="recap-label">Profil</div><div className="recap-value" id="recap-profil">—</div></div>
            <div className="recap-item"><div className="recap-label">Sujet</div><div className="recap-value" id="recap-sujet">—</div></div>
            <div className="recap-item"><div className="recap-label">Programme</div><div className="recap-value" id="recap-prog">—</div></div>
            <div className="recap-item daara-taysiroul-hassir-contact-inl-012"><div className="recap-label">Message</div><div className="recap-value daara-taysiroul-hassir-contact-inl-013" id="recap-msg">—</div></div>
          </div>
          <div className="daara-taysiroul-hassir-contact-inl-014">
            <input className="daara-taysiroul-hassir-contact-inl-015" type="checkbox" id="consent" />
            <label className="daara-taysiroul-hassir-contact-inl-016" htmlFor="consent">J'accepte que mes informations soient utilisées pour répondre à ma demande. Aucune donnée ne sera partagée avec des tiers.</label>
          </div>
          <div className="daara-taysiroul-hassir-contact-inl-017">
            <span><Moon className="w-5 h-5" /></span>
            <span className="daara-taysiroul-hassir-contact-inl-018">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ — Nous traitons chaque message avec soin et respect.</span>
          </div>
        </div>

        {/* SUCCESS */}
        <div className="form-success" id="form-success">
          <div className="success-icon"><Sparkles className="w-8 h-8" /></div>
          <span className="success-ar">جَزَاكُمُ اللَّهُ خَيرًا</span>
          <h3 className="success-title">Message envoyé avec succès !</h3>
          <p className="success-desc">Que Dieu vous bénisse. Votre message a bien été reçu. Notre équipe vous répondra dans les <strong>72 heures</strong>. Pour toute urgence, contactez-nous par WhatsApp.</p>
        </div>

        {/* Footer nav */}
        <div className="form-panel-footer" id="form-nav">
          <button className="btn-prev" id="btnPrev" disabled data-action="invoke" data-fn="prevStep">← Précédent</button>
          <span className="form-step-indicator" id="stepIndicator">Étape 1 / 4</span>
          <button className="btn-next" id="btnNext" data-action="invoke" data-fn="nextStep">Suivant →</button>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* INFOS CONTACT */}
<section className="section infos-section" id="infos">
  <div className="s-inner">
    <div className="infos-layout">
      <div>
        <div className="eyelet"><div className="el-line"></div><span className="el-txt">Canaux officiels</span></div>
        <h2 className="s-title daara-taysiroul-hassir-contact-inl-006">Nos <em>coordonnées</em></h2>
        <div className="contact-channels">
          <div className="channel-card">
            <div className="channel-inner">
              <div className="channel-icon-col"><MapPin className="w-5 h-5 inline-block mr-1" /></div>
              <div className="channel-body">
                <div className="channel-type">Adresse principale</div>
                <div className="channel-value">Campus du Plateau, Dakar</div>
                <div className="channel-detail">Rue de la Mosquée, Plateau · BP 12345 Dakar<br />Accessible en bus &amp; Dakar Dem Dikk · Parking disponible</div>
              </div>
            </div>
          </div>
          <div className="channel-card">
            <div className="channel-inner">
              <div className="channel-icon-col"><Phone className="w-5 h-5" /></div>
              <div className="channel-body">
                <div className="channel-type">Ligne principale</div>
                <div className="channel-value">+221 33 000 00 00</div>
                <div className="channel-detail">Lun–Ven 08h–17h · Sam 09h–13h · Accueil FR / AR / WO</div>
              </div>
              <div className="channel-badge">FR / AR / WO</div>
            </div>
          </div>
          <div className="channel-card">
            <div className="channel-inner">
              <div className="channel-icon-col"><MessageCircle className="w-5 h-5" /></div>
              <div className="channel-body">
                <div className="channel-type">WhatsApp Business</div>
                <div className="channel-value">+221 77 000 00 00</div>
                <div className="channel-detail">7j/7 · 08h–20h · Réponse rapide garantie · Pièces jointes acceptées</div>
              </div>
              <div className="channel-badge">Recommandé</div>
            </div>
          </div>
          <div className="channel-card">
            <div className="channel-inner">
              <div className="channel-icon-col"><Mail className="w-5 h-5" /></div>
              <div className="channel-body">
                <div className="channel-type">Emails dédiés</div>
                <div className="channel-value">contact@daara-taysiroul-hassir.sn</div>
                <div className="channel-detail">admission@ · partenaires@ · presse@ · alumni@ · bourses@daara-taysiroul-hassir.sn</div>
              </div>
            </div>
          </div>
          <div className="channel-card">
            <div className="channel-inner">
              <div className="channel-icon-col"><Globe className="w-5 h-5" /></div>
              <div className="channel-body">
                <div className="channel-type">Site web &amp; réseaux</div>
                <div className="channel-value">www.daara-taysiroul-hassir.sn</div>
                <div className="channel-detail">YouTube · Facebook · Instagram · LinkedIn · Twitter/X · @DaaraAlNour</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="eyelet"><div className="el-line"></div><span className="el-txt">Horaires d'ouverture</span></div>
        <h2 className="s-title daara-taysiroul-hassir-contact-inl-006">Quand nous <em>trouver</em> ?</h2>
        <div className="horaires-card">
          <div className="horaires-top">
            <span className="horaires-title-ar">أَوقَاتُ الدَّوَام</span>
            <span className="horaires-title-fr">Horaires officiels</span>
          </div>
          <div className="horaire-row"><div className="horaire-day">Samedi</div><div className="horaire-time">08h00 – 17h00</div><div className="horaire-note">Cours + Admin</div></div>
          <div className="horaire-row"><div className="horaire-day">Dimanche</div><div className="horaire-time">08h00 – 17h00</div><div className="horaire-note">Cours + Admin</div></div>
          <div className="horaire-row"><div className="horaire-day">Lundi</div><div className="horaire-time">08h00 – 17h00</div><div className="horaire-note">Cours + Admin</div></div>
          <div className="horaire-row"><div className="horaire-day">Mardi</div><div className="horaire-time">08h00 – 17h00</div><div className="horaire-note">Cours + Admin</div></div>
          <div className="horaire-row"><div className="horaire-day">Mercredi</div><div className="horaire-time">08h00 – 17h00</div><div className="horaire-note">Cours + Admin</div></div>
          <div className="horaire-row"><div className="horaire-day">Jeudi</div><div className="horaire-time">08h00 – 17h00</div><div className="horaire-note">Cours + Admin</div></div>
          <div className="horaire-row weekend"><div className="horaire-day">Vendredi</div><div className="horaire-time">09h00 – 13h00</div><div className="horaire-note">Admin seulement</div></div>
          <div className="horaire-row weekend"><div className="horaire-day">Dimanche soir</div><div className="horaire-time">Fermé administration</div><div className="horaire-note">Jumu'ah 13h</div></div>
          <div className="horaire-row special"><div className="horaire-day">Ramadan</div><div className="horaire-time">Horaires aménagés</div><div className="horaire-note">Nous contacter</div></div>
          <div className="horaire-row special"><div className="horaire-day">Fêtes islamiques</div><div className="horaire-time">Fermeture exceptionnelle</div><div className="horaire-note">Annoncé à l'avance</div></div>
        </div>
        <div className="daara-taysiroul-hassir-contact-inl-019">
          <div className="daara-taysiroul-hassir-contact-inl-020">Urgences étudiants 24h/24</div>
          <div className="daara-taysiroul-hassir-contact-inl-021">+221 77 111 11 11</div>
          <div className="daara-taysiroul-hassir-contact-inl-022">Urgences médicales, spirituelles ou de sécurité · Résidents uniquement</div>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* MAP CAMPUS */}
<section className="section map-section" id="trouver">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-contact-inl-004">
      <div className="eyelet"><div className="el-line"></div><span className="el-txt">Nous trouver</span></div>
      <h2 className="s-title">Nos campus <em>à Dakar</em></h2>
      <p className="daara-taysiroul-hassir-contact-inl-023">Huit campus répartis dans l'agglomération dakaroise. Le campus du Plateau est notre adresse principale et accueille l'administration centrale.</p>
    </div>
    <div className="map-layout">
      <div className="map-visual">
        <div className="map-grid-overlay"></div>
        <div className="map-inner">
          <div className="map-campus-pin daara-taysiroul-hassir-contact-inl-024"><div className="map-pin-outer main"></div><div className="map-pin-name"><Star className="w-4 h-4 inline-block text-yellow-500" /> Plateau — Principal</div></div>
          <div className="map-campus-pin daara-taysiroul-hassir-contact-inl-025"><div className="map-pin-outer"></div><div className="map-pin-name">Ouakam</div></div>
          <div className="map-campus-pin daara-taysiroul-hassir-contact-inl-026"><div className="map-pin-outer"></div><div className="map-pin-name">Almadies</div></div>
          <div className="map-campus-pin daara-taysiroul-hassir-contact-inl-027"><div className="map-pin-outer"></div><div className="map-pin-name">Parcelles</div></div>
          <div className="map-campus-pin daara-taysiroul-hassir-contact-inl-028"><div className="map-pin-outer"></div><div className="map-pin-name">Guédiawaye</div></div>
          <div className="map-campus-pin daara-taysiroul-hassir-contact-inl-029"><div className="map-pin-outer"></div><div className="map-pin-name">Hann</div></div>
          <div className="map-campus-pin daara-taysiroul-hassir-contact-inl-030"><div className="map-pin-outer"></div><div className="map-pin-name">Pikine</div></div>
          <div className="map-campus-pin daara-taysiroul-hassir-contact-inl-031"><div className="map-pin-outer"></div><div className="map-pin-name">Rufisque</div></div>
          <svg className="daara-taysiroul-hassir-contact-inl-032">
            <line x1="48%" y1="50%" x2="24%" y2="40%" stroke="#c8a94b" strokeWidth="1" strokeDasharray="4,4"/>
            <line x1="48%" y1="50%" x2="10%" y2="52%" stroke="#c8a94b" strokeWidth="1" strokeDasharray="4,4"/>
            <line x1="48%" y1="50%" x2="38%" y2="28%" stroke="#c8a94b" strokeWidth="1" strokeDasharray="4,4"/>
            <line x1="48%" y1="50%" x2="58%" y2="32%" stroke="#c8a94b" strokeWidth="1" strokeDasharray="4,4"/>
            <line x1="48%" y1="50%" x2="64%" y2="62%" stroke="#c8a94b" strokeWidth="1" strokeDasharray="4,4"/>
            <line x1="48%" y1="50%" x2="44%" y2="72%" stroke="#c8a94b" strokeWidth="1" strokeDasharray="4,4"/>
            <line x1="48%" y1="50%" x2="84%" y2="55%" stroke="#c8a94b" strokeWidth="1" strokeDasharray="4,4"/>
          </svg>
          <div className="coastline"></div>
          <div className="map-scale"><div className="map-scale-bar"></div><span>5 km</span></div>
        </div>
      </div>
      <div>
        <div className="campus-infos">
          <div className="campus-infos-header"><h3>8 campus — Grand Dakar</h3></div>
          <div className="ci-row active"><div className="ci-num">1</div><div className="ci-body"><div className="ci-name">Plateau — Campus Principal <Star className="w-4 h-4 inline-block text-yellow-500" /></div><div className="ci-addr">Rue de la Mosquée, Plateau, Dakar · +221 33 000 00 00</div></div><div className="ci-tag">Siège</div></div>
          <div className="ci-row"><div className="ci-num">2</div><div className="ci-body"><div className="ci-name">Ouakam — Pôle Technologique</div><div className="ci-addr">Avenue Cheikh Anta Diop, Ouakam · +221 33 111 11 11</div></div><div className="ci-tag">Tech</div></div>
          <div className="ci-row"><div className="ci-num">3</div><div className="ci-body"><div className="ci-name">Almadies — Centre Multimédia</div><div className="ci-addr">Zone résidentielle Almadies · +221 33 222 22 22</div></div><div className="ci-tag">Créa</div></div>
          <div className="ci-row"><div className="ci-num">4</div><div className="ci-body"><div className="ci-name">Hann — Campus Sciences &amp; SIG</div><div className="ci-addr">Cité des Eaux, Hann Bel Air · +221 33 333 33 33</div></div><div className="ci-tag">Géo</div></div>
          <div className="ci-row"><div className="ci-num">5</div><div className="ci-body"><div className="ci-name">Parcelles Assainies — Innovation Hub</div><div className="ci-addr">Unité 17, Parcelles Assainies · +221 33 444 44 44</div></div><div className="ci-tag">Hub</div></div>
          <div className="ci-row"><div className="ci-num">6</div><div className="ci-body"><div className="ci-name">Guédiawaye — Campus Nord</div><div className="ci-addr">Cité Lobatt Fall, Guédiawaye · +221 33 555 55 55</div></div><div className="ci-tag">Nord</div></div>
          <div className="ci-row"><div className="ci-num">7</div><div className="ci-body"><div className="ci-name">Pikine — Campus Est</div><div className="ci-addr">Tivaouane Peulh, Pikine · +221 33 666 66 66</div></div><div className="ci-tag">Est</div></div>
          <div className="ci-row"><div className="ci-num">8</div><div className="ci-body"><div className="ci-name">Rufisque — Campus Nouveau</div><div className="ci-addr">Centre-ville Rufisque · +221 33 777 77 77</div></div><div className="ci-tag">Neuf</div></div>
        </div>
        <div className="daara-taysiroul-hassir-contact-inl-033">
          <Link href="https://maps.google.com/?q=Plateau,Dakar,Senegal" className="btn-gold daara-taysiroul-hassir-contact-inl-034"><MapPin className="w-5 h-5 inline-block mr-1" /> Ouvrir dans Maps</Link>
          <Link href="https://maps.google.com/?q=Plateau,Dakar,Senegal" className="btn-outline daara-taysiroul-hassir-contact-inl-035"><Bus className="w-5 h-5 inline-block mr-1" /> Itinéraire en bus</Link>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* FAQ */}
<section className="section faq-section" id="faq">
  <div className="s-inner">
    <div className="faq-layout">
      <div>
        <div className="eyelet"><div className="el-line"></div><span className="el-txt">Questions fréquentes</span></div>
        <h2 className="s-title daara-taysiroul-hassir-contact-inl-036">Questions <em>fréquentes</em></h2>
        <p className="daara-taysiroul-hassir-contact-inl-037">Avant de nous contacter, consultez les réponses aux questions les plus courantes. Vous trouverez peut-être directement ce que vous cherchez.</p>
        <div className="daara-taysiroul-hassir-contact-inl-038">
          <Link href="#formulaire" className="btn-gold">Nous écrire</Link>
          <Link href="https://wa.me/221770000000" className="btn-outline">WhatsApp direct</Link>
        </div>
      </div>
      <div className="faq-items">
        <div className="faq-item open">
          <div className="faq-q" data-action="invoke" data-fn="toggleFaq" data-args="this"><span className="faq-q-text">Quel est le délai de réponse à un email ou message ?</span><span className="faq-q-icon">+</span></div>
          <div className="faq-a"><div className="faq-a-inner">Nous garantissons une réponse sous 72 heures ouvrables pour tous les emails. Pour les messages WhatsApp, la réponse est généralement dans la journée. Les demandes urgentes sont traitées en priorité sous 24h. Durant les périodes de rentrée (sept–oct), les délais peuvent être légèrement plus longs.</div></div>
        </div>
        <div className="faq-item">
          <div className="faq-q" data-action="invoke" data-fn="toggleFaq" data-args="this"><span className="faq-q-text">Puis-je visiter le campus avant de postuler ?</span><span className="faq-q-icon">+</span></div>
          <div className="faq-a"><div className="faq-a-inner">Absolument ! Les visites guidées du Campus du Plateau ont lieu chaque samedi matin de 10h à 12h. Pour les autres campus, prenez rendez-vous par téléphone ou WhatsApp. Des journées portes ouvertes sont organisées deux fois par an (janvier et mai). Pour les candidats venant de loin, des visites virtuelles en visio sont disponibles.</div></div>
        </div>
        <div className="faq-item">
          <div className="faq-q" data-action="invoke" data-fn="toggleFaq" data-args="this"><span className="faq-q-text">Comment postuler à une bourse d'études ?</span><span className="faq-q-icon">+</span></div>
          <div className="faq-a"><div className="faq-a-inner">Les demandes de bourses s'effectuent simultanément à l'inscription. Trois types : bourses de mérite (résultats test d'entrée), bourses sociales (dossier financier) et bourses entreprises (partenaires). Envoyez votre demande à bourses@daara-taysiroul-hassir.sn avec vos justificatifs. Les dossiers sont examinés de manière bienveillante et confidentielle.</div></div>
        </div>
        <div className="faq-item">
          <div className="faq-q" data-action="invoke" data-fn="toggleFaq" data-args="this"><span className="faq-q-text">Acceptez-vous des étudiants internationaux ?</span><span className="faq-q-icon">+</span></div>
          <div className="faq-a"><div className="faq-a-inner">Oui ! Daara Taysiroul Hassir accueille des étudiants de 18 pays différents. Des lettres d'invitation pour les démarches de visa peuvent être fournies. L'internat du Campus Plateau est prioritairement réservé aux étudiants étrangers. Contactez international@daara-taysiroul-hassir.sn pour un accompagnement personnalisé.</div></div>
        </div>
        <div className="faq-item">
          <div className="faq-q" data-action="invoke" data-fn="toggleFaq" data-args="this"><span className="faq-q-text">Comment devenir partenaire ou sponsor ?</span><span className="faq-q-icon">+</span></div>
          <div className="faq-a"><div className="faq-a-inner">Conventions de stage, bourses d'entreprise, apport d'équipements informatiques, interventions professionnelles, mécénat culturel — toutes les formes sont bienvenues. Contactez partenaires@daara-taysiroul-hassir.sn ou le +221 33 000 00 01. Un dossier de présentation complet vous sera envoyé sous 48h.</div></div>
        </div>
        <div className="faq-item">
          <div className="faq-q" data-action="invoke" data-fn="toggleFaq" data-args="this"><span className="faq-q-text">Est-il possible de suivre des cours en ligne seulement ?</span><span className="faq-q-icon">+</span></div>
          <div className="faq-a"><div className="faq-a-inner">La majorité des formations nécessitent une présence physique, en particulier pour le Hifz et le Tajwid. Notre plateforme e-learning permet de suivre les modules théoriques à distance. Des parcours hybrides sont à l'étude pour 2026. Pour les alumni, des cours entièrement en ligne sont disponibles.</div></div>
        </div>
        <div className="faq-item">
          <div className="faq-q" data-action="invoke" data-fn="toggleFaq" data-args="this"><span className="faq-q-text">Dans quelle langue sont dispensés les cours ?</span><span className="faq-q-icon">+</span></div>
          <div className="faq-a"><div className="faq-a-inner">Les cours islamiques (Coran, Fiqh, Hadith) sont principalement en arabe classique, avec des explications en wolof et en français. Les cours informatiques sont en français (option anglais pour les masters). Un cours intensif d'arabe est inclus pour les étudiants non arabophones. L'administration fonctionne en français et en wolof.</div></div>
        </div>
        <div className="faq-item">
          <div className="faq-q" data-action="invoke" data-fn="toggleFaq" data-args="this"><span className="faq-q-text">Y a-t-il des cours les jours de fêtes islamiques ?</span><span className="faq-q-icon">+</span></div>
          <div className="faq-a"><div className="faq-a-inner">Le vendredi matin, des cours ont lieu jusqu'à 12h30 ; l'après-midi est libéré pour Jumu'ah. Les grandes fêtes (Aïd Al-Fitr, Aïd Al-Adha, Maouloud) sont jours fériés officiels. Durant le Ramadan, les horaires sont aménagés — l'administration communique le planning spécifique en avance.</div></div>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/* RÉSEAUX & NEWSLETTER */}
<section className="section social-section" id="reseaux">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-contact-inl-004">
      <div className="eyelet"><div className="el-line"></div><span className="el-txt">Rester connecté</span></div>
      <h2 className="s-title">Suivez-nous &amp; <em>restez informé</em></h2>
    </div>
    <div className="social-layout">
      <div>
        <p className="daara-taysiroul-hassir-contact-inl-039">Actualités de la daara, conseils coraniques quotidiens, annonces de concours et nouvelles de nos alumni — suivez-nous sur nos réseaux officiels.</p>
        <div className="social-cards">
          <Link href="https://facebook.com/DaaraAlNourDakar" target="_blank" rel="noopener" className="social-card">
            <span className="social-platform"><FontAwesomeIcon icon={faFacebook} className="w-6 h-6 text-current" /></span>
            <div className="social-name">Facebook</div>
            <div className="social-handle">@DaaraAlNourDakar</div>
            <div className="social-desc">Actualités, événements et vie de la communauté. Notre réseau le plus actif.</div>
            <div className="social-followers"><strong>12 400</strong>&nbsp;abonnés</div>
          </Link>
          <Link href="https://instagram.com/daara_taysiroul_hassir" target="_blank" rel="noopener" className="social-card">
            <span className="social-platform"><FontAwesomeIcon icon={faInstagram} className="w-6 h-6 text-current" /></span>
            <div className="social-name">Instagram</div>
            <div className="social-handle">@daara_taysiroul_hassir</div>
            <div className="social-desc">Photos de la vie quotidienne, galeries et stories des étudiants.</div>
            <div className="social-followers"><strong>8 200</strong>&nbsp;abonnés</div>
          </Link>
          <Link href="https://youtube.com/@DaaraAlNourTV" target="_blank" rel="noopener" className="social-card">
            <span className="social-platform"><FontAwesomeIcon icon={faYoutube} className="w-6 h-6 text-current" /></span>
            <div className="social-name">YouTube</div>
            <div className="social-handle">Daara Taysiroul Hassir TV</div>
            <div className="social-desc">Conférences islamiques, récitations coraniques et tutoriels tech.</div>
            <div className="social-followers"><strong>5 600</strong>&nbsp;abonnés</div>
          </Link>
          <Link href="https://linkedin.com/company/daara-taysiroul-hassir" target="_blank" rel="noopener" className="social-card">
            <span className="social-platform"><FontAwesomeIcon icon={faLinkedin} className="w-6 h-6 text-current" /></span>
            <div className="social-name">LinkedIn</div>
            <div className="social-handle">Daara Taysiroul Hassir Sénégal</div>
            <div className="social-desc">Actualités académiques, offres de stage et réseau alumni professionnel.</div>
            <div className="social-followers"><strong>3 100</strong>&nbsp;abonnés</div>
          </Link>
        </div>
      </div>
      <div className="newsletter-card">
        <span className="newsletter-ar">النَّشرَةُ الإِخبَارِيَّة</span>
        <h3>Newsletter Daara Taysiroul Hassir</h3>
        <p>Recevez chaque semaine nos actualités, un verset coranique commenté, les annonces de programmes et les nouvelles de nos diplômés. Une lettre pensée pour nourrir l'esprit et l'âme.</p>
        <div className="newsletter-form">
          <input type="email" className="newsletter-input" placeholder="votre@email.com" />
          <button className="newsletter-btn">S'abonner</button>
        </div>
        <p className="newsletter-note">Désabonnement en un clic · Aucun spam · Fréquence hebdomadaire</p>
        <div className="nl-topics">
          <span className="nl-topic"><BookOpen className="w-5 h-5 inline-block mr-1" /> Coran du vendredi</span>
          <span className="nl-topic"><GraduationCap className="w-5 h-5" /> Bourses &amp; admissions</span>
          <span className="nl-topic"><Laptop className="w-4 h-4 inline-block mr-1" /> Tech islamique</span>
          <span className="nl-topic"><Trophy className="w-4 h-4 inline-block mr-1" /> Succès alumni</span>
          <span className="nl-topic"><Globe className="w-4 h-4 inline-block mr-1" /> Actu daara</span>
        </div>
      </div>
    </div>
  </div>
</section>

{/* CTA FINAL */}
<section className="cta-section">
  <div className="cta-glow"></div>
  <div className="cta-rings"><div className="cta-ring"></div><div className="cta-ring"></div><div className="cta-ring"></div></div>
  <div className="cta-inner">
    <span className="cta-ar">السَّلَامُ عَلَيكُم</span>
    <span className="cta-ar-fr">« La paix soit sur vous » — Salutation de l'Islam</span>
    <div className="cta-line"></div>
    <h2>Une porte toujours<br /><em>ouverte</em></h2>
    <p>Chez Daara Taysiroul Hassir, chaque visiteur est un hôte, chaque question mérite une réponse, chaque candidature est lue avec attention et bienveillance. Venez nous rencontrer.</p>
    <div className="cta-btns">
      <Link href="#formulaire" className="btn-gold">Nous envoyer un message</Link>
      <Link href="#trouver" className="btn-outline">Visiter un campus</Link>
    </div>
  </div>
</section>

{/* FOOTER */}
      <Script src="/common.js" strategy="lazyOnload" />
      <Script src="/script/daara_taysiroul_hassir_contact.js" strategy="lazyOnload" />
    </main>
  );
}
