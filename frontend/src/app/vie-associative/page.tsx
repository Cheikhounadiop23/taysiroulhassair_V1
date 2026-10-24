'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { createIdempotencyKey } from '@/lib/idempotency';

type ClubJoinField =
  | 'club'
  | 'prenom'
  | 'nom'
  | 'email'
  | 'whatsapp'
  | 'anneeEtudes'
  | 'campus'
  | 'motivations'
  | 'competences'
  | 'consent';

type ClubJoinErrors = Partial<Record<ClubJoinField, string>>;

const validationMessages: Record<string, { field: ClubJoinField; message: string }> = {
  club: { field: 'club', message: 'Vérifiez le club sélectionné.' },
  prenom: { field: 'prenom', message: 'Vérifiez votre prénom.' },
  nom: { field: 'nom', message: 'Vérifiez votre nom.' },
  email: { field: 'email', message: 'Vérifiez votre adresse e-mail.' },
  whatsapp: { field: 'whatsapp', message: 'Vérifiez votre numéro WhatsApp.' },
  anneeEtudes: { field: 'anneeEtudes', message: 'Sélectionnez votre année d’études.' },
  campus: { field: 'campus', message: 'Vérifiez le campus sélectionné.' },
  motivations: { field: 'motivations', message: 'Sélectionnez au moins une motivation.' },
  competences: { field: 'competences', message: 'Vérifiez ce champ.' },
  consent: { field: 'consent', message: 'Votre accord est obligatoire.' },
};

function fieldErrorsFromResponse(payload: unknown): ClubJoinErrors {
  if (!payload || typeof payload !== 'object') return {};

  const details = 'details' in payload ? payload.details : null;
  if (!details || typeof details !== 'object' || !('errors' in details)) return {};

  const errors = details.errors;
  if (!errors || typeof errors !== 'object') return {};

  return Object.keys(errors).reduce<ClubJoinErrors>((fieldErrors, key) => {
    const validation = validationMessages[key.startsWith('motivations.') ? 'motivations' : key];
    if (validation) fieldErrors[validation.field] = validation.message;
    return fieldErrors;
  }, {});
}

function retryDelaySeconds(response: Response): number {
  const retryAfter = response.headers.get('Retry-After');
  if (!retryAfter) return 60;

  if (/^\d+$/.test(retryAfter)) return Math.max(1, Number(retryAfter));

  const retryAt = Date.parse(retryAfter);
  return Number.isNaN(retryAt) ? 60 : Math.max(1, Math.ceil((retryAt - Date.now()) / 1000));
}

export default function VieAssociative() {
  const [activeNav, setActiveNav] = useState('club-info');
  const [selectedClub, setSelectedClub] = useState('Al-Mubtakir');
  const [formValues, setFormValues] = useState({
    prenom: '',
    nom: '',
    email: '',
    whatsapp: '',
    anneeEtudes: '',
    campus: 'Plateau — Principal',
    motivations: ['Développer mes compétences'],
    competences: '',
  });
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<ClubJoinErrors>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const submissionKey = useRef<string | null>(null);
  const submissionInProgress = useRef(false);
  const [openClubs, setOpenClubs] = useState<Record<string, boolean>>({
    'club-info': true
  });
  const toggleClub = (id: string) => {
    setOpenClubs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const updateField = <Field extends keyof typeof formValues>(
    field: Field,
    value: (typeof formValues)[Field],
  ) => {
    setFormValues(previous => ({ ...previous, [field]: value }));
    setFieldErrors(previous => ({ ...previous, [field]: undefined }));
    setFormError('');
  };

  const toggleMotivation = (motivation: string) => {
    const selected = formValues.motivations.includes(motivation)
      ? formValues.motivations.filter(item => item !== motivation)
      : [...formValues.motivations, motivation];
    updateField('motivations', selected);
  };

  const submitClubJoin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionInProgress.current) return;

    if (!consentAccepted) {
      setFieldErrors(previous => ({ ...previous, consent: 'Votre accord est obligatoire.' }));
      return;
    }

    submissionInProgress.current = true;
    setIsSubmitting(true);
    setFormError('');
    setFieldErrors({});

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');
      if (!apiUrl) {
        setFormError('Impossible de joindre le service. Réessayez plus tard.');
        return;
      }

      const idempotencyKey = submissionKey.current ?? createIdempotencyKey();
      submissionKey.current = idempotencyKey;
      const response = await fetch(`${apiUrl}/club-joins`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify({
          club: selectedClub,
          ...formValues,
          consent: true,
        }),
      });

      if (response.ok) {
        submissionKey.current = null;
        setIsSuccess(true);
        return;
      }

      if (response.status === 409 || response.status === 422) {
        submissionKey.current = null;
      }

      if (response.status === 422) {
        let payload: unknown = null;
        try {
          payload = await response.json();
        } catch {
          setFormError('Vérifiez les champs du formulaire puis réessayez.');
          return;
        }

        const validationErrors = fieldErrorsFromResponse(payload);
        if (Object.keys(validationErrors).length > 0) {
          setFieldErrors(validationErrors);
        } else {
          setFormError('Vérifiez les champs du formulaire puis réessayez.');
        }
        return;
      }

      if (response.status === 429) {
        const seconds = retryDelaySeconds(response);
        setFormError(`Trop de demandes. Réessayez dans ${seconds} seconde${seconds === 1 ? '' : 's'}.`);
        return;
      }

      setFormError('Impossible d’envoyer votre demande. Réessayez plus tard.');
    } catch {
      setFormError('Impossible de joindre le service. Vérifiez votre connexion puis réessayez.');
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-vie">
{/*  HERO  */}
<section className="vie-hero">
  <div className="vie-hero-bg"></div>
  {/*  Orbes flottants  */}
  <div className="vie-hero-orb"></div><div className="vie-hero-orb"></div>
  <div className="vie-hero-orb"></div><div className="vie-hero-orb"></div>
  <div className="vie-hero-orb"></div><div className="vie-hero-orb"></div>

  <div className="vie-hero-content">
    <div className="vie-hero-ar-label">الحَيَاة الجَمَاعِيَّة — La communauté en action</div>
    <h1 className="vie-hero-h1">
      Vie
      <em>Associative</em>
      <span className="line-3">Ensemble, nous grandissons</span>
    </h1>
    <p className="vie-hero-desc">Six associations étudiantes vivantes, portées par des centaines de membres passionnés. Ici, on code, on récite, on débat, on crée, on joue et on sert — ensemble et pour Allah.</p>

    {/*  Compteurs live  */}
    <div className="vie-hero-counters">
      <div className="vie-hero-counter-item">
        <div className="counter-live"></div>
        <span className="counter-num" id="c-membres">480</span>
        <span className="counter-label">Membres actifs</span>
      </div>
      <div className="vie-hero-counter-item">
        <span className="counter-num">6</span>
        <span className="counter-label">Associations</span>
      </div>
      <div className="vie-hero-counter-item">
        <span className="counter-num">34</span>
        <span className="counter-label">Projets en cours</span>
      </div>
      <div className="vie-hero-counter-item">
        <span className="counter-num">12</span>
        <span className="counter-label">Prix &amp; distinctions</span>
      </div>
      <div className="vie-hero-counter-item">
        <span className="counter-num">800+</span>
        <span className="counter-label">Bénéficiaires Nafâa</span>
      </div>
    </div>
  </div>

  <div className="vie-hero-scroll">
    <div className="vie-hero-scroll-line"></div>
    <span>Découvrir</span>
  </div>
</section>

{/*  NAVIGATION CLUBS  */}
<div className="clubs-nav">
  <a href="#club-info" className={`club-nav-btn ${activeNav === 'club-info' ? 'active' : ''}`} onClick={() => setActiveNav('club-info')}>
    <span className="cnb-icon">💻</span>
    <span className="cnb-name">Al-Mubtakir</span>
    <span className="cnb-members">120 membres</span>
  </a>
  <a href="#club-coran" className={`club-nav-btn ${activeNav === 'club-coran' ? 'active' : ''}`} onClick={() => setActiveNav('club-coran')}>
    <span className="cnb-icon">📖</span>
    <span className="cnb-name">Halqat Taysiroul Hassir</span>
    <span className="cnb-members">95 membres</span>
  </a>
  <a href="#club-nafaa" className={`club-nav-btn ${activeNav === 'club-nafaa' ? 'active' : ''}`} onClick={() => setActiveNav('club-nafaa')}>
    <span className="cnb-icon">🌍</span>
    <span className="cnb-name">Nafâa</span>
    <span className="cnb-members">80 membres</span>
  </a>
  <a href="#club-debat" className={`club-nav-btn ${activeNav === 'club-debat' ? 'active' : ''}`} onClick={() => setActiveNav('club-debat')}>
    <span className="cnb-icon">🎤</span>
    <span className="cnb-name">Al-Fasaha</span>
    <span className="cnb-members">65 membres</span>
  </a>
  <a href="#club-sport" className={`club-nav-btn ${activeNav === 'club-sport' ? 'active' : ''}`} onClick={() => setActiveNav('club-sport')}>
    <span className="cnb-icon">⚽</span>
    <span className="cnb-name">Al-Quwwa</span>
    <span className="cnb-members">75 membres</span>
  </a>
  <a href="#club-arts" className={`club-nav-btn ${activeNav === 'club-arts' ? 'active' : ''}`} onClick={() => setActiveNav('club-arts')}>
    <span className="cnb-icon">🎨</span>
    <span className="cnb-name">Zakhraf</span>
    <span className="cnb-members">45 membres</span>
  </a>
</div>

<div className="divider"></div>

{/*  ASSOCIATIONS — FICHES DÉTAILLÉES  */}
<section className="section assoc-section">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-vie-associative-inl-001">
      <div className="eyelet"><div className="el-line"></div><span className="el-txt">Nos 6 associations</span></div>
      <h2 className="s-title">Une communauté qui <em>pulse</em></h2>
      <p className="daara-taysiroul-hassir-vie-associative-inl-002">Cliquez sur chaque association pour en découvrir les projets, l'équipe, l'agenda et comment rejoindre la famille.</p>
    </div>

    {/*  ─── CLUB 1 : AL-MUBTAKIR ───  */}
    <div className={`assoc-card ${openClubs['club-info'] ? 'open' : ''}`} id="club-info">
      <div className="assoc-header" onClick={() => toggleClub('club-info')} style={{ cursor: 'pointer' }}>
        <div className="assoc-color-col daara-taysiroul-hassir-vie-associative-inl-003">
          <div className="assoc-color-ring daara-taysiroul-hassir-vie-associative-inl-004"></div>
          <span className="daara-taysiroul-hassir-vie-associative-inl-005">💻</span>
        </div>
        <div className="assoc-header-body">
          <div className="assoc-name-ar daara-taysiroul-hassir-vie-associative-inl-006">نَادِي المُبتَكِر</div>
          <div className="assoc-name-fr">Club Informatique «&thinsp;Al-Mubtakir&thinsp;»</div>
          <div className="assoc-tagline">Le club des innovateurs — coder pour Allah et pour l'Afrique</div>
          <div className="assoc-meta">
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-007">💻 Tradition &amp; Innovation</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">👥 120 membres</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">📅 Fondé 2014</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-009">🏆 GOV'ATHON 2025</span>
          </div>
        </div>
        <div className="assoc-toggle-col">
          <div className="assoc-toggle-icon daara-taysiroul-hassir-vie-associative-inl-006">+</div>
        </div>
      </div>

      <div className="assoc-body">
        <div className="assoc-body-inner">
          {/*  Col 1 : Mission + projets  */}
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-006">Mission &amp; projets</div>
            <p className="assoc-desc">Al-Mubtakir est le club technologique le plus actif de Daara Taysiroul Hassir. Il réunit des étudiants passionnés de programmation, d'intelligence artificielle, de cybersécurité et d'entrepreneuriat numérique. Notre philosophie : chaque ligne de code est un acte d'adoration si elle sert l'humanité.</p>
            <div className="project-list">
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-010">
                <div className="project-item daara-taysiroul-hassir-vie-associative-inl-011">
                  <div className="project-name">🏆 QuranCode v2.0</div>
                  <div className="project-desc">App IA de mémorisation coranique. 5 000 utilisateurs actifs. Lauréate GOV'ATHON 2025.</div>
                  <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-012">Open Source</span>
                </div>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-010">
                <div className="project-name">🕌 MosqueConnect</div>
                <div className="project-desc">Plateforme de gestion pour mosquées sénégalaises : agenda, finances, annonces. 28 mosquées partenaires.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-012">En production</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-010">
                <div className="project-name">🤖 HalalAI — éthique islamique &amp; IA</div>
                <div className="project-desc">Guide et framework open source pour développeurs musulmans sur les biais algorithmiques. En cours.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-013">En développement</span>
              </div>
            </div>
          </div>

          {/*  Col 2 : Équipe  */}
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-006">L'équipe dirigeante</div>
            <div className="team-grid">
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-014">👨‍💻</div><div className="tm-info"><div className="tm-name">Ibrahima Sow</div><div className="tm-role">Président · 4ème année</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-014">👩‍💻</div><div className="tm-info"><div className="tm-name">Mariama Keïta</div><div className="tm-role">VP Projets · 3ème année</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-014">👨‍💻</div><div className="tm-info"><div className="tm-name">Ousmane Ba</div><div className="tm-role">Lead Dev · 4ème année</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-014">👩‍🎓</div><div className="tm-info"><div className="tm-name">Awa Diallo</div><div className="tm-role">Trésorière · 2ème année</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-014">👨‍🏫</div><div className="tm-info"><div className="tm-name">M. Mbaye</div><div className="tm-role">Encadrant professeur</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-014">👨‍💼</div><div className="tm-info"><div className="tm-name">Thierry Gomis</div><div className="tm-role">Alumni · Mentor</div></div></div>
            </div>
            <div className="daara-taysiroul-hassir-vie-associative-inl-015">
              <div className="daara-taysiroul-hassir-vie-associative-inl-016">Réunions</div>
              <div className="daara-taysiroul-hassir-vie-associative-inl-017">Chaque mercredi 17h30 · Labo info campus Plateau</div>
              <div className="daara-taysiroul-hassir-vie-associative-inl-018">+ Sessions hackathon mensuelles le week-end</div>
            </div>
          </div>

          {/*  Col 3 : Agenda  */}
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-006">Agenda 2025</div>
            <div className="assoc-agenda">
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">05</div><div className="agenda-mo">Avr</div></div>
                <div className="agenda-body"><div className="agenda-title">Journée d'Étude Al-Mubtakir 3.0</div><div className="agenda-detail">48h, tous campus · Thème : Apps pour mosquées · Inscription ouverte</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">22</div><div className="agenda-mo">Mar</div></div>
                <div className="agenda-body"><div className="agenda-title">Conférence Islam &amp; IA</div><div className="agenda-detail">Co-organisée avec la direction · 14h–18h · Campus Plateau</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">10</div><div className="agenda-mo">Mai</div></div>
                <div className="agenda-body"><div className="agenda-title">Demo Day IslamTradition</div><div className="agenda-detail">Présentation des projets aux investisseurs &amp; partenaires</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">28</div><div className="agenda-mo">Juin</div></div>
                <div className="agenda-body"><div className="agenda-title">Clôture annuelle + remise prix</div><div className="agenda-detail">Cérémonie de fin d'année + annonce du meilleur projet 2024–25</div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="assoc-stats-row">
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-006">120</div><div className="as-label">Membres actifs</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-006">1er</div><div className="as-label">Prix GOV'ATHON 2025</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-006">8</div><div className="as-label">Projets en production</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-006">5k</div><div className="as-label">Utilisateurs QuranCode</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-006">3</div><div className="as-label">Journée d'Études par an</div></div>
        </div>
        <div className="assoc-join-row">
          <div className="assoc-join-text">Rejoignez Al-Mubtakir — partagez vos compétences et construisez l'avenir numérique islamique</div>
          <button className="assoc-join-btn daara-taysiroul-hassir-vie-associative-inl-019">Rejoindre le club →</button>
        </div>
      </div>
    </div>

    {/*  ─── CLUB 2 : HALQAT TAYSIROUL HASSIR ───  */}
    <div className={`assoc-card ${openClubs['club-coran'] ? 'open' : ''}`} id="club-coran">
      <div className="assoc-header" onClick={() => toggleClub('club-coran')} style={{ cursor: 'pointer' }}>
        <div className="assoc-color-col daara-taysiroul-hassir-vie-associative-inl-020">
          <div className="assoc-color-ring daara-taysiroul-hassir-vie-associative-inl-021"></div>
          <span className="daara-taysiroul-hassir-vie-associative-inl-005">📖</span>
        </div>
        <div className="assoc-header-body">
          <div className="assoc-name-ar daara-taysiroul-hassir-vie-associative-inl-022">حَلقَةُ النُّور</div>
          <div className="assoc-name-fr">Cercle Coranique «&thinsp;Halqat Taysiroul Hassir&thinsp;»</div>
          <div className="assoc-tagline">Le cercle de lumière — mémoriser, réciter, transmettre</div>
          <div className="assoc-meta">
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-023">📖 Hifz &amp; Tajwid</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">👥 95 membres</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">📅 Fondé 2010</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-024">🥇 Concours national 2024</span>
          </div>
        </div>
        <div className="assoc-toggle-col">
          <div className="assoc-toggle-icon daara-taysiroul-hassir-vie-associative-inl-022">+</div>
        </div>
      </div>
      <div className="assoc-body">
        <div className="assoc-body-inner">
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-022">Mission &amp; activités</div>
            <p className="assoc-desc">Halqat Taysiroul Hassir est le cœur spirituel de la vie associative. Son rôle : entretenir la flamme de la mémorisation, organiser des sessions de révision collective, former les membres au Tajwid et partager la beauté du Coran avec la communauté extérieure.</p>
            <div className="project-list">
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-025">
                <div className="project-name">🌙 Sessions Laylat Al-Qadr</div>
                <div className="project-desc">Organisation de la grande nuit du Ramadan avec récitation intégrale, qunut et dîner communautaire. 800 participants en 2024.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-013">Annuel</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-025">
                <div className="project-name">🏆 Concours Tajwid inter-campus</div>
                <div className="project-desc">Compétition annuelle entre les 8 campus. 40 récitants, jury de cheikhs, retransmission en direct sur YouTube.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-013">En cours de préparation</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-025">
                <div className="project-name">📿 Révision quotidienne Fajr</div>
                <div className="project-desc">Sessions de révision collective après Fajr, 7j/7, supervisées par un cheikh diplômé. Format 45 minutes.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-026">Permanent</span>
              </div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-022">L'équipe dirigeante</div>
            <div className="team-grid">
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-027">📖</div><div className="tm-info"><div className="tm-name">Cheikh Alioune Traoré</div><div className="tm-role">Président · Hafiz complet</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-027">👩‍🎓</div><div className="tm-info"><div className="tm-name">Fatou Camara</div><div className="tm-role">VP · 20 juz mémorisés</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-027">📿</div><div className="tm-info"><div className="tm-name">Lamine Diallo</div><div className="tm-role">Responsable Tajwid</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-027">👨‍🏫</div><div className="tm-info"><div className="tm-name">Sh. Abdoul Ba</div><div className="tm-role">Cheikh encadrant</div></div></div>
            </div>
            <div className="daara-taysiroul-hassir-vie-associative-inl-028">
              <div className="daara-taysiroul-hassir-vie-associative-inl-029">Sessions régulières</div>
              <div className="daara-taysiroul-hassir-vie-associative-inl-017">Après chaque prière · Campus Plateau &amp; tous campus</div>
              <div className="daara-taysiroul-hassir-vie-associative-inl-018">Sessions spéciales jeudi soir &amp; vendredi après Jumu'ah</div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-022">Agenda 2025</div>
            <div className="assoc-agenda">
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">28</div><div className="agenda-mo">Mar</div></div>
                <div className="agenda-body"><div className="agenda-title">Laylat Al-Qadr 2025</div><div className="agenda-detail">Grande nuit du Ramadan · Campus Plateau · Public invité</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">15</div><div className="agenda-mo">Mai</div></div>
                <div className="agenda-body"><div className="agenda-title">Concours Tajwid inter-campus 2025</div><div className="agenda-detail">8 campus · 40 récitants · Diffusion YouTube</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">10</div><div className="agenda-mo">Juil</div></div>
                <div className="agenda-body"><div className="agenda-title">Retraite spirituelle d'été</div><div className="agenda-detail">3 jours de Hifz intensif et de renouvellement spirituel</div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="assoc-stats-row">
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-022">95</div><div className="as-label">Membres</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-022">800+</div><div className="as-label">Présents à Laylat Al-Qadr</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-022">40</div><div className="as-label">Récitants en concours</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-022">7j/7</div><div className="as-label">Sessions de révision</div></div>
        </div>
        <div className="assoc-join-row">
          <div className="assoc-join-text">Rejoignez Halqat Taysiroul Hassir — venez mémoriser, réviser et grandir dans la lumière du Coran</div>
          <button className="assoc-join-btn daara-taysiroul-hassir-vie-associative-inl-030">Rejoindre le cercle →</button>
        </div>
      </div>
    </div>

    {/*  ─── CLUB 3 : NAFÂA ───  */}
    <div className={`assoc-card ${openClubs['club-nafaa'] ? 'open' : ''}`} id="club-nafaa">
      <div className="assoc-header" onClick={() => toggleClub('club-nafaa')} style={{ cursor: 'pointer' }}>
        <div className="assoc-color-col daara-taysiroul-hassir-vie-associative-inl-031">
          <div className="assoc-color-ring daara-taysiroul-hassir-vie-associative-inl-032"></div>
          <span className="daara-taysiroul-hassir-vie-associative-inl-005">🌍</span>
        </div>
        <div className="assoc-header-body">
          <div className="assoc-name-ar daara-taysiroul-hassir-vie-associative-inl-033">نَفَاع</div>
          <div className="assoc-name-fr">Service Communautaire «&thinsp;Nafâa&thinsp;»</div>
          <div className="assoc-tagline">Être utile à la création — le bénévolat comme acte d'adoration</div>
          <div className="assoc-meta">
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-034">🤲 Bénévolat &amp; solidarité</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">👥 80 membres</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">📅 Fondé 2016</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-035">🏅 Prix Engagement 2024</span>
          </div>
        </div>
        <div className="assoc-toggle-col">
          <div className="assoc-toggle-icon daara-taysiroul-hassir-vie-associative-inl-033">+</div>
        </div>
      </div>
      <div className="assoc-body">
        <div className="assoc-body-inner">
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-033">Mission &amp; actions</div>
            <p className="assoc-desc">Nafâa — qui signifie «&thinsp;bénéfice, utilité&thinsp;» en arabe — est l'association de service communautaire. Inspirée par le hadith «&thinsp;Le meilleur des hommes est celui qui est le plus utile aux autres&thinsp;», elle mobilise les étudiants pour des actions concrètes dans les quartiers défavorisés de Dakar.</p>
            <div className="project-list">
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-036">
                <div className="project-name">💻 Cours d'informatique gratuits</div>
                <div className="project-desc">Formation numérique bénévole dans 4 quartiers populaires : Parcelles, Pikine, Guédiawaye, Thiaroye. 200 bénéficiaires par an.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-037">En cours · Samedi matin</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-036">
                <div className="project-name">🍱 Iftâr communautaire du Ramadan</div>
                <div className="project-desc">Organisation de l'iftâr collectif pour 600 personnes chaque soir du Ramadan en partenariat avec des mosquées de quartier.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-037">Saisonnier · Ramadan</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-036">
                <div className="project-name">📚 Bibliothèques de quartier</div>
                <div className="project-desc">Collecte et redistribution de livres scolaires et islamiques dans 6 écoles communautaires de Dakar et sa banlieue.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-013">En développement</span>
              </div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-033">L'équipe dirigeante</div>
            <div className="team-grid">
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-038">🌍</div><div className="tm-info"><div className="tm-name">Adja Sylla</div><div className="tm-role">Présidente · 3ème année</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-038">🤝</div><div className="tm-info"><div className="tm-name">Modou Fall</div><div className="tm-role">VP Terrain · 2ème année</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-038">📋</div><div className="tm-info"><div className="tm-name">Khadija Ndiaye</div><div className="tm-role">Coordinatrice projets</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-038">💰</div><div className="tm-info"><div className="tm-name">Youssouf Barry</div><div className="tm-role">Trésorier · Bénévoles</div></div></div>
            </div>
            <div className="daara-taysiroul-hassir-vie-associative-inl-039">
              <div className="daara-taysiroul-hassir-vie-associative-inl-040">Actions terrain</div>
              <div className="daara-taysiroul-hassir-vie-associative-inl-017">Chaque samedi matin dans les quartiers · Réunion mensuelle le 1er lundi</div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-033">Agenda 2025</div>
            <div className="assoc-agenda">
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">01</div><div className="agenda-mo">Mar</div></div>
                <div className="agenda-body"><div className="agenda-title">Début Ramadan — Programme iftâr</div><div className="agenda-detail">600 personnes chaque soir · 6 mosquées · Bénévoles urgents</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">12</div><div className="agenda-mo">Avr</div></div>
                <div className="agenda-body"><div className="agenda-title">Collecte livres scolaires 2025</div><div className="agenda-detail">Tous campus · Redistribution aux 6 écoles communautaires</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">07</div><div className="agenda-mo">Juin</div></div>
                <div className="agenda-body"><div className="agenda-title">Journée nationale Nafâa</div><div className="agenda-detail">Grande action solidarité inter-campus · Médias invités</div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="assoc-stats-row">
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-033">80</div><div className="as-label">Bénévoles actifs</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-033">800+</div><div className="as-label">Bénéficiaires/an</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-033">600</div><div className="as-label">Iftârs servis par soir</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-033">4</div><div className="as-label">Quartiers couverts</div></div>
        </div>
        <div className="assoc-join-row">
          <div className="assoc-join-text">Rejoignez Nafâa — chaque heure de bénévolat est une sadaqa jâriya qui vous survivra</div>
          <button className="assoc-join-btn daara-taysiroul-hassir-vie-associative-inl-041">Rejoindre Nafâa →</button>
        </div>
      </div>
    </div>

    {/*  ─── CLUB 4 : AL-FASAHA ───  */}
    <div className={`assoc-card ${openClubs['club-debat'] ? 'open' : ''}`} id="club-debat">
      <div className="assoc-header" onClick={() => toggleClub('club-debat')} style={{ cursor: 'pointer' }}>
        <div className="assoc-color-col daara-taysiroul-hassir-vie-associative-inl-042">
          <div className="assoc-color-ring daara-taysiroul-hassir-vie-associative-inl-043"></div>
          <span className="daara-taysiroul-hassir-vie-associative-inl-005">🎤</span>
        </div>
        <div className="assoc-header-body">
          <div className="assoc-name-ar daara-taysiroul-hassir-vie-associative-inl-044">نَادِي الفَصَاحَة</div>
          <div className="assoc-name-fr">Club Débat &amp; Éloquence «&thinsp;Al-Fasaha&thinsp;»</div>
          <div className="assoc-tagline">La parole est un don — l'articuler est un art</div>
          <div className="assoc-meta">
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-045">🎤 Débat &amp; Éloquence</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">👥 65 membres</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">📅 Fondé 2018</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-046">🥈 Tournoi national 2024</span>
          </div>
        </div>
        <div className="assoc-toggle-col">
          <div className="assoc-toggle-icon daara-taysiroul-hassir-vie-associative-inl-044">+</div>
        </div>
      </div>
      <div className="assoc-body">
        <div className="assoc-body-inner">
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-044">Mission &amp; activités</div>
            <p className="assoc-desc">Al-Fasaha forme des orateurs capables de défendre l'Islam avec intelligence, de débattre avec élégance en arabe et en français, et de représenter Daara Taysiroul Hassir dans les plus grands tournois d'Afrique de l'Ouest. La parole est notre code.</p>
            <div className="project-list">
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-047">
                <div className="project-name">🏆 Tournoi d'éloquence islamique 2025</div>
                <div className="project-desc">Organisation du tournoi inter-universités sénégalaises. 16 équipes, format Karl Popper, thèmes de jurisprudence islamique contemporaine.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-048">Juin 2025</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-047">
                <div className="project-name">📻 Podcast «&thinsp;Voix de la Daara&thinsp;»</div>
                <div className="project-desc">Podcast hebdomadaire sur Spotify & YouTube : interviews d'alumni, débats sur l'Islam et la modernité, lectures coraniques commentées.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-048">2 000 écoutes/mois</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-047">
                <div className="project-name">📝 Atelier d'expression arabe classique</div>
                <div className="project-desc">Sessions hebdomadaires de rhétorique arabe (balagha), composition et improvisation oratoire supervisées par un professeur d'arabe.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-026">Hebdomadaire</span>
              </div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-044">L'équipe</div>
            <div className="team-grid">
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-049">🎤</div><div className="tm-info"><div className="tm-name">Aminata Diop</div><div className="tm-role">Présidente · Finaliste nationale</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-049">📝</div><div className="tm-info"><div className="tm-name">Cheikh Tidiane</div><div className="tm-role">VP · Orateur en arabe</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-049">🎙️</div><div className="tm-info"><div className="tm-name">Marème Ba</div><div className="tm-role">Responsable podcast</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-049">📖</div><div className="tm-info"><div className="tm-name">Pr. Moustapha</div><div className="tm-role">Encadrant balagha</div></div></div>
            </div>
            <div className="daara-taysiroul-hassir-vie-associative-inl-050">
              <div className="daara-taysiroul-hassir-vie-associative-inl-051">Sessions</div>
              <div className="daara-taysiroul-hassir-vie-associative-inl-017">Mardi 18h (débat FR) · Jeudi 17h (éloquence AR)</div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-044">Agenda 2025</div>
            <div className="assoc-agenda">
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">20</div><div className="agenda-mo">Mar</div></div>
                <div className="agenda-body"><div className="agenda-title">Débat interne Saison 3</div><div className="agenda-detail">Thème : IA et décision islamique · Public bienvenu</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">14</div><div className="agenda-mo">Juin</div></div>
                <div className="agenda-body"><div className="agenda-title">Tournoi inter-universités 2025</div><div className="agenda-detail">16 équipes · Campus Plateau · Diffusion live</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">30</div><div className="agenda-mo">Août</div></div>
                <div className="agenda-body"><div className="agenda-title">Participation tournoi CEDEAO</div><div className="agenda-detail">Représentation Sénégal · Abidjan · Équipe de 4</div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="assoc-stats-row">
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-044">65</div><div className="as-label">Membres</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-044">2k</div><div className="as-label">Écoutes podcast/mois</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-044">🥈</div><div className="as-label">National 2024</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-044">52</div><div className="as-label">Épisodes publiés</div></div>
        </div>
        <div className="assoc-join-row">
          <div className="assoc-join-text">Rejoignez Al-Fasaha — votre voix est un outil pour défendre la vérité avec élégance</div>
          <button className="assoc-join-btn daara-taysiroul-hassir-vie-associative-inl-052">Rejoindre le club →</button>
        </div>
      </div>
    </div>

    {/*  ─── CLUB 5 : AL-QUWWA ───  */}
    <div className={`assoc-card ${openClubs['club-sport'] ? 'open' : ''}`} id="club-sport">
      <div className="assoc-header" onClick={() => toggleClub('club-sport')} style={{ cursor: 'pointer' }}>
        <div className="assoc-color-col daara-taysiroul-hassir-vie-associative-inl-053">
          <div className="assoc-color-ring daara-taysiroul-hassir-vie-associative-inl-054"></div>
          <span className="daara-taysiroul-hassir-vie-associative-inl-005">⚽</span>
        </div>
        <div className="assoc-header-body">
          <div className="assoc-name-ar daara-taysiroul-hassir-vie-associative-inl-055">نَادِي القُوَّة</div>
          <div className="assoc-name-fr">Sport &amp; Bien-être «&thinsp;Al-Quwwa&thinsp;»</div>
          <div className="assoc-tagline">Le corps fort est l'outil d'un esprit libre — sportons pour servir mieux</div>
          <div className="assoc-meta">
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-056">⚽ Sport &amp; Bien-être</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">👥 75 membres</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">📅 Fondé 2015</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-057">🏅 Champions inter-campus 2024</span>
          </div>
        </div>
        <div className="assoc-toggle-col">
          <div className="assoc-toggle-icon daara-taysiroul-hassir-vie-associative-inl-055">+</div>
        </div>
      </div>
      <div className="assoc-body">
        <div className="assoc-body-inner">
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-055">Mission &amp; sports</div>
            <p className="assoc-desc">Al-Quwwa incarne la vision islamique du corps comme amânah (dépôt divin). Le sport ici n'est pas une fin en soi — c'est un moyen de maintenir la clarté d'esprit, la fraternité entre étudiants et la discipline nécessaire au Hifz. «&thinsp;Le croyant fort est meilleur que le croyant faible&thinsp;».</p>
            <div className="project-list">
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-058">
                <div className="project-name">🏆 Tournoi inter-campus «&thinsp;Coupe Al-Quwwa&thinsp;»</div>
                <div className="project-desc">Compétition annuelle de football entre les 8 campus. 200 joueurs, arbitrage professionnel, journée de clôture en famille.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-059">Annuel · Mai</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-058">
                <div className="project-name">🏊 Programme natation &amp; arts martiaux</div>
                <div className="project-desc">Sessions hebdomadaires à la piscine municipale de Hann + cours de judo islamique halal supervisé par un entraîneur certifié.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-059">Mercredi &amp; vendredi</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-058">
                <div className="project-name">🌅 Running du Fajr</div>
                <div className="project-desc">Course matinale collective après Fajr, 3 fois par semaine, 5km dans les rues de Dakar. Ouverte à tous les niveaux.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-026">Lu-Je-Sa · 05h45</span>
              </div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-055">L'équipe</div>
            <div className="team-grid">
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-060">⚽</div><div className="tm-info"><div className="tm-name">Abdou Guèye</div><div className="tm-role">Président · Capitaine</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-060">🏃</div><div className="tm-info"><div className="tm-name">Pape Diallo</div><div className="tm-role">VP · Coach running</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-060">🏊</div><div className="tm-info"><div className="tm-name">Moussa Cissé</div><div className="tm-role">Resp. natation</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-060">🤸</div><div className="tm-info"><div className="tm-name">Ibou Thiam</div><div className="tm-role">Coach arts martiaux</div></div></div>
            </div>
            <div className="daara-taysiroul-hassir-vie-associative-inl-061">
              <div className="daara-taysiroul-hassir-vie-associative-inl-062">Entraînements</div>
              <div className="daara-taysiroul-hassir-vie-associative-inl-017">Football Lundi 16h · Natation Mercredi 15h · Running Lu-Je-Sa 05h45</div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-055">Agenda 2025</div>
            <div className="assoc-agenda">
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">08</div><div className="agenda-mo">Mar</div></div>
                <div className="agenda-body"><div className="agenda-title">Reprise entraînements post-Ramadan</div><div className="agenda-detail">Tous sports · Inscription ouverte aux nouveaux</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">20</div><div className="agenda-mo">Mai</div></div>
                <div className="agenda-body"><div className="agenda-title">Coupe Al-Quwwa 2025</div><div className="agenda-detail">Football inter-campus · 8 équipes · Stade municipal</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">15</div><div className="agenda-mo">Juil</div></div>
                <div className="agenda-body"><div className="agenda-title">Camp sportif d'été</div><div className="agenda-detail">3 jours de sport et spiritualité · Plage de Saly</div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="assoc-stats-row">
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-055">75</div><div className="as-label">Membres</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-055">3×/sem</div><div className="as-label">Running Fajr</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-055">200</div><div className="as-label">Joueurs Coupe Al-Quwwa</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-055">4</div><div className="as-label">Sports pratiqués</div></div>
        </div>
        <div className="assoc-join-row">
          <div className="assoc-join-text">Rejoignez Al-Quwwa — un corps sain pour un esprit libre et une mémoire vive</div>
          <button className="assoc-join-btn daara-taysiroul-hassir-vie-associative-inl-063">Rejoindre l'équipe →</button>
        </div>
      </div>
    </div>

    {/*  ─── CLUB 6 : ZAKHRAF ───  */}
    <div className={`assoc-card ${openClubs['club-arts'] ? 'open' : ''}`} id="club-arts">
      <div className="assoc-header" onClick={() => toggleClub('club-arts')} style={{ cursor: 'pointer' }}>
        <div className="assoc-color-col daara-taysiroul-hassir-vie-associative-inl-064">
          <div className="assoc-color-ring daara-taysiroul-hassir-vie-associative-inl-065"></div>
          <span className="daara-taysiroul-hassir-vie-associative-inl-005">🎨</span>
        </div>
        <div className="assoc-header-body">
          <div className="assoc-name-ar daara-taysiroul-hassir-vie-associative-inl-066">نَادِي الزَّخرَف</div>
          <div className="assoc-name-fr">Arts Islamiques «&thinsp;Zakhraf&thinsp;»</div>
          <div className="assoc-tagline">La beauté au service du Beau — créer pour glorifier</div>
          <div className="assoc-meta">
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-067">🎨 Calligraphie &amp; Design</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">👥 45 membres</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-008">📅 Fondé 2020</span>
            <span className="assoc-meta-pill daara-taysiroul-hassir-vie-associative-inl-068">🎖️ Expo Biennale Arts 2024</span>
          </div>
        </div>
        <div className="assoc-toggle-col">
          <div className="assoc-toggle-icon daara-taysiroul-hassir-vie-associative-inl-066">+</div>
        </div>
      </div>
      <div className="assoc-body">
        <div className="assoc-body-inner">
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-066">Mission &amp; créations</div>
            <p className="assoc-desc">Zakhraf — «&thinsp;ornement, art décoratif&thinsp;» en arabe — célèbre la beauté comme attribut divin. Calligraphie arabe, géométrie islamique, design graphique islamique contemporain, illustration coranique : les membres créent pour Allah et pour l'humanité.</p>
            <div className="project-list">
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-069">
                <div className="project-name">🖼️ Exposition annuelle «&thinsp;Basmala&thinsp;»</div>
                <div className="project-desc">Exposition de calligraphie, géométrie islamique et illustrations coraniques au campus Plateau. 300 visiteurs en 2024.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-070">Annuel · Décembre</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-069">
                <div className="project-name">🎨 Identité visuelle des clubs</div>
                <div className="project-desc">Zakhraf est le studio créatif de toute la daara : logos, affiches, supports visuels pour les événements de toutes les associations.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-070">Permanent</span>
              </div>
              <div className="project-item daara-taysiroul-hassir-vie-associative-inl-069">
                <div className="project-name">✒️ Ateliers calligraphie ouverts</div>
                <div className="project-desc">Cours de naskh, thuluth et kufique ouverts aux étudiants et au public extérieur chaque samedi après-midi.</div>
                <span className="project-tag daara-taysiroul-hassir-vie-associative-inl-026">Samedi 14h–17h</span>
              </div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-066">L'équipe</div>
            <div className="team-grid">
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-071">🎨</div><div className="tm-info"><div className="tm-name">Rokhaya Dème</div><div className="tm-role">Présidente · Calligraphe</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-071">🖌️</div><div className="tm-info"><div className="tm-name">Seydou Niane</div><div className="tm-role">Lead Design · UI</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-071">✒️</div><div className="tm-info"><div className="tm-name">Mme Touré</div><div className="tm-role">Maître calligraphe</div></div></div>
              <div className="team-member"><div className="tm-avatar daara-taysiroul-hassir-vie-associative-inl-071">📐</div><div className="tm-info"><div className="tm-name">Aliou Sarr</div><div className="tm-role">Géométrie islamique</div></div></div>
            </div>
            <div className="daara-taysiroul-hassir-vie-associative-inl-072">
              <div className="daara-taysiroul-hassir-vie-associative-inl-073">Ateliers</div>
              <div className="daara-taysiroul-hassir-vie-associative-inl-017">Lundi 17h (design) · Samedi 14h–17h (calligraphie, public)</div>
            </div>
          </div>
          <div className="assoc-col">
            <div className="assoc-col-title daara-taysiroul-hassir-vie-associative-inl-066">Agenda 2025</div>
            <div className="assoc-agenda">
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">22</div><div className="agenda-mo">Mar</div></div>
                <div className="agenda-body"><div className="agenda-title">Design identité conférence IA</div><div className="agenda-detail">Supports visuels pour la conférence Islam &amp; IA · Sprint créatif</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">10</div><div className="agenda-mo">Nov</div></div>
                <div className="agenda-body"><div className="agenda-title">Exposition «&thinsp;Basmala 2025&thinsp;»</div><div className="agenda-detail">Appel à contributions ouvert · Calligraphie, illustration, géométrie</div></div>
              </div>
              <div className="agenda-item">
                <div className="agenda-date"><div className="agenda-day">Jan</div><div className="agenda-mo">2026</div></div>
                <div className="agenda-body"><div className="agenda-title">Participation Biennale Dakar</div><div className="agenda-detail">Représentation officielle de la daara · Espace 40m²</div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="assoc-stats-row">
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-066">45</div><div className="as-label">Membres</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-066">300</div><div className="as-label">Visiteurs expo 2024</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-066">6</div><div className="as-label">Styles calligraphiques</div></div>
          <div className="assoc-stat"><div className="as-num daara-taysiroul-hassir-vie-associative-inl-066">52</div><div className="as-label">Ateliers par an</div></div>
        </div>
        <div className="assoc-join-row">
          <div className="assoc-join-text">Rejoignez Zakhraf — exprimez la beauté divine à travers votre art</div>
          <button className="assoc-join-btn daara-taysiroul-hassir-vie-associative-inl-074">Rejoindre le studio →</button>
        </div>
      </div>
    </div>

  </div>
</section>

<div className="divider"></div>

{/*  TIMELINE DES RÉALISATIONS  */}
<section className="section timeline-section">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-vie-associative-inl-075">
      <div className="eyelet daara-taysiroul-hassir-vie-associative-inl-076"><div className="el-line"></div><span className="el-txt">Notre histoire commune</span><div className="el-line r"></div></div>
      <h2 className="s-title daara-taysiroul-hassir-vie-associative-inl-077">Chronologie des <em>grandes réalisations</em></h2>
      <p className="daara-taysiroul-hassir-vie-associative-inl-078">Dix ans de projets, de victoires et de solidarité — une communauté qui grandit avec chaque promotion.</p>
    </div>

    <div className="timeline-wrap">
      {/*  Colonne gauche  */}
      <div className="timeline-col">
        <div className="tl-item">
          <div className="tl-year">2014</div>
          <div className="tl-date">Fondation · Al-Mubtakir</div>
          <div className="tl-title">Création du Club Informatique</div>
          <div className="tl-desc">Trois étudiants passionnés fondent Al-Mubtakir avec 8 membres et un seul ordinateur. L'idée : coder pour servir l'Islam.</div>
          <span className="tl-badge daara-taysiroul-hassir-vie-associative-inl-007">💻 Naissance</span>
        </div>
        <div className="tl-item">
          <div className="tl-year">2017</div>
          <div className="tl-date">Janvier · Nafâa</div>
          <div className="tl-title">Premier iftâr communautaire — 120 personnes</div>
          <div className="tl-desc">Nafâa organise son premier iftâr du Ramadan dans un quartier populaire. Le début d'une tradition qui accueille aujourd'hui 600 personnes chaque soir.</div>
          <span className="tl-badge daara-taysiroul-hassir-vie-associative-inl-034">🌍 Solidarité</span>
        </div>
        <div className="tl-item">
          <div className="tl-year">2020</div>
          <div className="tl-date">Décembre · Zakhraf</div>
          <div className="tl-title">Première exposition «&thinsp;Basmala&thinsp;» — 80 visiteurs</div>
          <div className="tl-desc">Le nouveau-né Zakhraf organise sa première expo avec 12 artistes. Trois ans plus tard, ce sont 300 visiteurs chaque décembre.</div>
          <span className="tl-badge daara-taysiroul-hassir-vie-associative-inl-067">🎨 Art</span>
        </div>
        <div className="tl-item">
          <div className="tl-year">2023</div>
          <div className="tl-date">Juin · Al-Fasaha</div>
          <div className="tl-title">Lancement du podcast «&thinsp;Voix de la Daara&thinsp;»</div>
          <div className="tl-desc">Le club de débat lance son podcast hebdomadaire. En 18 mois : 52 épisodes, 2 000 écoutes/mois, interviews d'alumni et de cheikhs internationaux.</div>
          <span className="tl-badge daara-taysiroul-hassir-vie-associative-inl-045">🎤 Parole</span>
        </div>
      </div>

      {/*  Ligne centrale  */}
      <div className="timeline-spine">
        <div className="timeline-spine-line"></div>
        <div className="timeline-dot"></div>
        <div className="timeline-dot daara-taysiroul-hassir-vie-associative-inl-079"></div>
        <div className="timeline-dot daara-taysiroul-hassir-vie-associative-inl-079"></div>
        <div className="timeline-dot daara-taysiroul-hassir-vie-associative-inl-079"></div>
        <div className="timeline-dot daara-taysiroul-hassir-vie-associative-inl-079"></div>
        <div className="timeline-dot daara-taysiroul-hassir-vie-associative-inl-079"></div>
        <div className="timeline-dot"></div>
        <div className="timeline-spine-line"></div>
      </div>

      {/*  Colonne droite  */}
      <div className="timeline-col right">
        <div className="tl-item right">
          <div className="tl-year">2015</div>
          <div className="tl-date">Ramadan · Halqat Taysiroul Hassir</div>
          <div className="tl-title">Première Laylat Al-Qadr publique — 200 présents</div>
          <div className="tl-desc">La grande nuit ouvre ses portes à la communauté externe pour la première fois. Le début d'un événement qui rassemble aujourd'hui 800 personnes.</div>
          <span className="tl-badge daara-taysiroul-hassir-vie-associative-inl-023">📖 Spiritualité</span>
        </div>
        <div className="tl-item right">
          <div className="tl-year">2018</div>
          <div className="tl-date">Mai · Al-Quwwa</div>
          <div className="tl-title">Première Coupe inter-campus — 8 équipes</div>
          <div className="tl-desc">Al-Quwwa organise le 1er tournoi de football officiel entre tous les campus. Une tradition sportive née dans l'esprit du fair-play islamique.</div>
          <span className="tl-badge daara-taysiroul-hassir-vie-associative-inl-056">⚽ Sport</span>
        </div>
        <div className="tl-item right">
          <div className="tl-year">2022</div>
          <div className="tl-date">Novembre · Al-Mubtakir</div>
          <div className="tl-title">MosqueConnect atteint 20 mosquées partenaires</div>
          <div className="tl-desc">La plateforme de gestion pour mosquées dépasse les 20 partenaires sénégalais. Un projet né dans un labo de daara qui transforme des communautés entières.</div>
          <span className="tl-badge daara-taysiroul-hassir-vie-associative-inl-007">💻 Tradition</span>
        </div>
        <div className="tl-item right">
          <div className="tl-year">2025</div>
          <div className="tl-date">Février · Al-Mubtakir</div>
          <div className="tl-title">QuranCode — 1er prix GOV'ATHON national</div>
          <div className="tl-desc">L'apogée : 4 étudiants de la Licence Hifz &amp; Informatique remportent le hackathon national face à 87 équipes avec une app IA de mémorisation coranique.</div>
          <span className="tl-badge daara-taysiroul-hassir-vie-associative-inl-080">🏆 Victoire historique</span>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/*  TÉMOIGNAGES MEMBRES  */}
<section className="section temoignages-section">
  <div className="s-inner">
    <div className="temoignages-header">
      <div className="eyelet daara-taysiroul-hassir-vie-associative-inl-076"><div className="el-line"></div><span className="el-txt">Ils témoignent</span><div className="el-line r"></div></div>
      <h2 className="s-title daara-taysiroul-hassir-vie-associative-inl-077">Ce que disent nos <em>membres</em></h2>
      <p className="daara-taysiroul-hassir-vie-associative-inl-081">La vie associative, c'est d'abord des histoires humaines. Voici celles de nos membres.</p>
    </div>

    <div className="temoignages-grid">

      <div className="temoignage-card">
        <span className="temoignage-assoc-badge daara-taysiroul-hassir-vie-associative-inl-082">Al-Mubtakir</span>
        <blockquote className="temoignage-quote daara-taysiroul-hassir-vie-associative-inl-004">« Je suis arrivée à Daara Taysiroul Hassir sans savoir programmer. Deux ans plus tard, j'ai co-conçu QuranCode qui aide 5 000 personnes à mémoriser le Coran. Al-Mubtakir m'a donné les outils — l'Islam m'a donné la direction. »</blockquote>
        <div className="temoignage-author">
          <Image src="https://randomuser.me/api/portraits/women/44.jpg" alt="Mariama Keïta" className="temoignage-avatar daara-taysiroul-hassir-vie-associative-inl-083" width={100} height={100} style={{ objectFit: 'cover', padding: 0 }} />
          <div>
            <div className="temoignage-name">Mariama Keïta</div>
            <div className="temoignage-role">VP Projets Al-Mubtakir · 3ème année Licence</div>
          </div>
        </div>
        <div className="temoignage-deco">"</div>
      </div>

      <div className="temoignage-card">
        <span className="temoignage-assoc-badge daara-taysiroul-hassir-vie-associative-inl-024">Halqat Taysiroul Hassir</span>
        <blockquote className="temoignage-quote daara-taysiroul-hassir-vie-associative-inl-021">« Les sessions Fajr du cercle ont structuré toute ma vie d'étudiant. Se lever à l'aube pour réciter ensemble, c'est la discipline la plus douce qui soit. »</blockquote>
        <div className="temoignage-author">
          <Image src="https://randomuser.me/api/portraits/men/32.jpg" alt="Cheikh Alioune Traoré" className="temoignage-avatar daara-taysiroul-hassir-vie-associative-inl-084" width={100} height={100} style={{ objectFit: 'cover', padding: 0 }} />
          <div>
            <div className="temoignage-name">Cheikh Alioune Traoré</div>
            <div className="temoignage-role">Président Halqat Taysiroul Hassir · Hafiz complet</div>
          </div>
        </div>
        <div className="temoignage-deco">"</div>
      </div>

      <div className="temoignage-card">
        <span className="temoignage-assoc-badge daara-taysiroul-hassir-vie-associative-inl-035">Nafâa</span>
        <blockquote className="temoignage-quote daara-taysiroul-hassir-vie-associative-inl-032">« Servir 600 personnes chaque soir du Ramadan — voir leurs sourires en rompant le jeûne — aucun diplôme ne m'a autant appris sur le sens de la vie. »</blockquote>
        <div className="temoignage-author">
          <Image src="https://randomuser.me/api/portraits/women/65.jpg" alt="Adja Sylla" className="temoignage-avatar daara-taysiroul-hassir-vie-associative-inl-085" width={100} height={100} style={{ objectFit: 'cover', padding: 0 }} />
          <div>
            <div className="temoignage-name">Adja Sylla</div>
            <div className="temoignage-role">Présidente Nafâa · 3ème année</div>
          </div>
        </div>
        <div className="temoignage-deco">"</div>
      </div>

      <div className="temoignage-card">
        <span className="temoignage-assoc-badge daara-taysiroul-hassir-vie-associative-inl-068">Zakhraf</span>
        <blockquote className="temoignage-quote daara-taysiroul-hassir-vie-associative-inl-065">« On m'a toujours dit que la calligraphie et l'informatique n'avaient rien à voir. À Daara Taysiroul Hassir, je conçois des interfaces en m'inspirant de la géométrie islamique. La beauté n'a pas de frontières — et Allah est Al-Jamîl, le Beau. »</blockquote>
        <div className="temoignage-author">
          <Image src="https://randomuser.me/api/portraits/women/68.jpg" alt="Rokhaya Dème" className="temoignage-avatar daara-taysiroul-hassir-vie-associative-inl-086" width={100} height={100} style={{ objectFit: 'cover', padding: 0 }} />
          <div>
            <div className="temoignage-name">Rokhaya Dème</div>
            <div className="temoignage-role">Présidente Zakhraf · Designer UI islamique</div>
          </div>
        </div>
        <div className="temoignage-deco">"</div>
      </div>

      <div className="temoignage-card">
        <span className="temoignage-assoc-badge daara-taysiroul-hassir-vie-associative-inl-046">Al-Fasaha</span>
        <blockquote className="temoignage-quote daara-taysiroul-hassir-vie-associative-inl-043">« Débattre en arabe classique sur des questions de bioéthique islamique contemporaine — Al-Fasaha m'a donné un niveau d'expression que je n'aurais jamais imaginé. »</blockquote>
        <div className="temoignage-author">
          <Image src="https://randomuser.me/api/portraits/women/8.jpg" alt="Aminata Diop" className="temoignage-avatar daara-taysiroul-hassir-vie-associative-inl-087" width={100} height={100} style={{ objectFit: 'cover', padding: 0 }} />
          <div>
            <div className="temoignage-name">Aminata Diop</div>
            <div className="temoignage-role">Présidente Al-Fasaha · Finaliste tournoi national</div>
          </div>
        </div>
        <div className="temoignage-deco">"</div>
      </div>

      <div className="temoignage-card">
        <span className="temoignage-assoc-badge daara-taysiroul-hassir-vie-associative-inl-057">Al-Quwwa</span>
        <blockquote className="temoignage-quote daara-taysiroul-hassir-vie-associative-inl-054">« Courir 5km après Fajr avec 20 frères, c'est une expérience spirituelle autant que sportive. Le sport halal dans un cadre islamique, c'est possible et c'est magnifique. »</blockquote>
        <div className="temoignage-author">
          <Image src="https://randomuser.me/api/portraits/men/46.jpg" alt="Abdou Guèye" className="temoignage-avatar daara-taysiroul-hassir-vie-associative-inl-088" width={100} height={100} style={{ objectFit: 'cover', padding: 0 }} />
          <div>
            <div className="temoignage-name">Abdou Guèye</div>
            <div className="temoignage-role">Président Al-Quwwa · Capitaine de l'équipe</div>
          </div>
        </div>
        <div className="temoignage-deco">"</div>
      </div>

    </div>
  </div>
</section>

<div className="divider"></div>

{/*  IMPACT & SOLIDARITÉ — NAFÂA ZOOM  */}
<section className="section impact-section">
  <div className="s-inner">
    <div className="impact-layout">
      <div className="impact-left">
        <div className="eyelet"><div className="el-line"></div><span className="el-txt">Impact mesurable</span></div>
        <h2 className="s-title daara-taysiroul-hassir-vie-associative-inl-089">Nos associations changent <em>des vies</em></h2>
        <p>Au-delà des activités académiques et spirituelles, Daara Taysiroul Hassir s'engage dans sa communauté à travers ses associations. Chaque club a un impact concret sur la société sénégalaise.</p>
        <div className="impact-numbers">
          <div className="impact-num-card"><div className="impact-big">800+</div><div className="impact-label">Bénéficiaires annuels des actions Nafâa</div></div>
          <div className="impact-num-card"><div className="impact-big">5 000</div><div className="impact-label">Utilisateurs de QuranCode dans 12 pays</div></div>
          <div className="impact-num-card"><div className="impact-big">28</div><div className="impact-label">Mosquées équipées par MosqueConnect</div></div>
          <div className="impact-num-card"><div className="impact-big">600</div><div className="impact-label">Iftârs servis chaque soir du Ramadan</div></div>
        </div>
        <a href="#join" className="btn-gold">Rejoindre une association</a>
      </div>

      <div className="impact-right">
        <div className="impact-right-header">
          <h3>Nafâa en action — nos chantiers 2025</h3>
          <p>Association de service communautaire · 80 bénévoles · 4 quartiers</p>
        </div>
        <div className="nafaa-actions">
          <div className="nafaa-action">
            <div className="nafaa-action-icon">💻</div>
            <div className="nafaa-action-body">
              <div className="nafaa-action-title">Cours informatique gratuits</div>
              <div className="nafaa-action-desc">4 quartiers populaires · Samedi matin · Initiation au numérique pour adultes et jeunes</div>
            </div>
            <div className="nafaa-action-stats">200</div>
          </div>
          <div className="nafaa-action">
            <div className="nafaa-action-icon">🍱</div>
            <div className="nafaa-action-body">
              <div className="nafaa-action-title">Iftâr du Ramadan</div>
              <div className="nafaa-action-desc">En partenariat avec 6 mosquées · Chaque soir pendant 29/30 jours</div>
            </div>
            <div className="nafaa-action-stats">600</div>
          </div>
          <div className="nafaa-action">
            <div className="nafaa-action-icon">📚</div>
            <div className="nafaa-action-body">
              <div className="nafaa-action-title">Redistribution livres</div>
              <div className="nafaa-action-desc">Livres scolaires et islamiques pour 6 écoles communautaires de la banlieue</div>
            </div>
            <div className="nafaa-action-stats">340</div>
          </div>
          <div className="nafaa-action">
            <div className="nafaa-action-icon">🏥</div>
            <div className="nafaa-action-body">
              <div className="nafaa-action-title">Visites en milieu hospitalier</div>
              <div className="nafaa-action-desc">Lectures coraniques et visites de soutien à l'hôpital Aristide Le Dantec · Mensuel</div>
            </div>
            <div className="nafaa-action-stats">48</div>
          </div>
          <div className="nafaa-action">
            <div className="nafaa-action-icon">🌱</div>
            <div className="nafaa-action-body">
              <div className="nafaa-action-title">Plantation d'arbres «&thinsp;Khalife Environnement&thinsp;»</div>
              <div className="nafaa-action-desc">Action écologique islamique : planter c'est une sadaqa · 500 arbres en 2024</div>
            </div>
            <div className="nafaa-action-stats">500</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/*  FORMULAIRE D'ADHÉSION  */}
<section className="section join-section" id="join">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-vie-associative-inl-001">
      <div className="eyelet"><div className="el-line"></div><span className="el-txt">Rejoindre la communauté</span></div>
      <h2 className="s-title">Trouvez votre <em>famille</em></h2>
      <p className="daara-taysiroul-hassir-vie-associative-inl-002">Chaque étudiant de Daara Taysiroul Hassir peut rejoindre jusqu'à deux associations. Les clubs sont ouverts à tous les niveaux — venez comme vous êtes, repartez plus grand.</p>
    </div>

    <div className="join-layout">
      {/*  Sélecteur d'association  */}
      <div className="join-selector">
        <div className="join-selector-top">
          <span className="join-selector-ar">اِختَر جَمعِيَّتَك</span>
          <span className="join-selector-fr">Choisissez votre association</span>
        </div>
        <div className={`club-choice ${selectedClub === 'Al-Mubtakir' ? 'selected' : ''}`} onClick={() => setSelectedClub('Al-Mubtakir')} style={{cursor: 'pointer'}}>
          <div className="cc-radio"><div className="cc-radio-inner"></div></div>
          <div className="cc-icon">💻</div>
          <div className="cc-body"><div className="cc-name">Al-Mubtakir</div><div className="cc-info">Club Informatique &amp; Innovation</div></div>
          <div className="cc-members">120 membres</div>
        </div>
        <div className={`club-choice ${selectedClub === 'Halqat Taysiroul Hassir' ? 'selected' : ''}`} onClick={() => setSelectedClub('Halqat Taysiroul Hassir')} style={{cursor: 'pointer'}}>
          <div className="cc-radio"><div className="cc-radio-inner"></div></div>
          <div className="cc-icon">📖</div>
          <div className="cc-body"><div className="cc-name">Halqat Taysiroul Hassir</div><div className="cc-info">Cercle Coranique &amp; Tajwid</div></div>
          <div className="cc-members">95 membres</div>
        </div>
        <div className={`club-choice ${selectedClub === 'Nafâa' ? 'selected' : ''}`} onClick={() => setSelectedClub('Nafâa')} style={{cursor: 'pointer'}}>
          <div className="cc-radio"><div className="cc-radio-inner"></div></div>
          <div className="cc-icon">🌍</div>
          <div className="cc-body"><div className="cc-name">Nafâa</div><div className="cc-info">Service Communautaire</div></div>
          <div className="cc-members">80 membres</div>
        </div>
        <div className={`club-choice ${selectedClub === 'Al-Fasaha' ? 'selected' : ''}`} onClick={() => setSelectedClub('Al-Fasaha')} style={{cursor: 'pointer'}}>
          <div className="cc-radio"><div className="cc-radio-inner"></div></div>
          <div className="cc-icon">🎤</div>
          <div className="cc-body"><div className="cc-name">Al-Fasaha</div><div className="cc-info">Débat &amp; Éloquence</div></div>
          <div className="cc-members">65 membres</div>
        </div>
        <div className={`club-choice ${selectedClub === 'Al-Quwwa' ? 'selected' : ''}`} onClick={() => setSelectedClub('Al-Quwwa')} style={{cursor: 'pointer'}}>
          <div className="cc-radio"><div className="cc-radio-inner"></div></div>
          <div className="cc-icon">⚽</div>
          <div className="cc-body"><div className="cc-name">Al-Quwwa</div><div className="cc-info">Sport &amp; Bien-être</div></div>
          <div className="cc-members">75 membres</div>
        </div>
        <div className={`club-choice ${selectedClub === 'Zakhraf' ? 'selected' : ''}`} onClick={() => setSelectedClub('Zakhraf')} style={{cursor: 'pointer'}}>
          <div className="cc-radio"><div className="cc-radio-inner"></div></div>
          <div className="cc-icon">🎨</div>
          <div className="cc-body"><div className="cc-name">Zakhraf</div><div className="cc-info">Arts Islamiques &amp; Design</div></div>
          <div className="cc-members">45 membres</div>
        </div>
      </div>

      {/*  Formulaire  */}
      <div className="join-form-panel">
        <div className="join-form-header">
          <div className="join-form-title">Rejoindre <span id="selected-club-name">{selectedClub}</span></div>
          <div className="join-form-sub">Formulaire d'adhésion · Réponse sous 48h · Inscription gratuite pour les étudiants de la daara</div>
        </div>

        {fieldErrors.club && <p className="join-field-error" role="alert">{fieldErrors.club}</p>}

        {isSuccess ? (
          <div className="join-success" id="join-success">
            <div className="join-success-icon">✦</div>
            <span className="join-success-ar">أَهلًا وَسَهلًا</span>
            <h3 className="join-success-title">Bienvenue dans la famille !</h3>
            <p className="join-success-desc">Votre demande d'adhésion a été reçue. Le bureau de l'association vous contactera sur WhatsApp dans les <strong>48 heures</strong> pour vous accueillir. بارك الله فيكم</p>
          </div>
        ) : (
          <>
          <form className="join-form-body" id="club-join-form" onSubmit={submitClubJoin}>
          <div className="jrow cols-2">
            <div className="jg">
              <label htmlFor="join-firstname">Prénom *</label>
              <input type="text" id="join-firstname" placeholder="Ibrahima" maxLength={50} required value={formValues.prenom} aria-invalid={Boolean(fieldErrors.prenom)} aria-describedby={fieldErrors.prenom ? 'join-firstname-error' : undefined} onChange={event => updateField('prenom', event.target.value)} />
              {fieldErrors.prenom && <span className="join-field-error" id="join-firstname-error" role="alert">{fieldErrors.prenom}</span>}
            </div>
            <div className="jg">
              <label htmlFor="join-lastname">Nom *</label>
              <input type="text" id="join-lastname" placeholder="Sow" maxLength={50} required value={formValues.nom} aria-invalid={Boolean(fieldErrors.nom)} aria-describedby={fieldErrors.nom ? 'join-lastname-error' : undefined} onChange={event => updateField('nom', event.target.value)} />
              {fieldErrors.nom && <span className="join-field-error" id="join-lastname-error" role="alert">{fieldErrors.nom}</span>}
            </div>
          </div>
          <div className="jrow cols-2">
            <div className="jg">
              <label htmlFor="join-email">Email *</label>
              <input type="email" id="join-email" placeholder="ibrahima@example.com" maxLength={191} required value={formValues.email} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'join-email-error' : undefined} onChange={event => updateField('email', event.target.value)} />
              {fieldErrors.email && <span className="join-field-error" id="join-email-error" role="alert">{fieldErrors.email}</span>}
            </div>
            <div className="jg">
              <label htmlFor="join-whatsapp">WhatsApp</label>
              <input type="tel" id="join-whatsapp" placeholder="+221 77 000 00 00" maxLength={20} value={formValues.whatsapp} aria-invalid={Boolean(fieldErrors.whatsapp)} aria-describedby={fieldErrors.whatsapp ? 'join-whatsapp-error' : undefined} onChange={event => updateField('whatsapp', event.target.value)} />
              {fieldErrors.whatsapp && <span className="join-field-error" id="join-whatsapp-error" role="alert">{fieldErrors.whatsapp}</span>}
            </div>
          </div>
          <div className="jrow cols-2">
            <div className="jg">
              <label htmlFor="join-year">Année d'études *</label>
              <select id="join-year" required value={formValues.anneeEtudes} aria-invalid={Boolean(fieldErrors.anneeEtudes)} aria-describedby={fieldErrors.anneeEtudes ? 'join-year-error' : undefined} onChange={event => updateField('anneeEtudes', event.target.value)}>
                <option value="">— Sélectionner —</option>
                <option>1ère année</option>
                <option>2ème année</option>
                <option>3ème année</option>
                <option>4ème année</option>
                <option>5ème année (Master)</option>
              </select>
              {fieldErrors.anneeEtudes && <span className="join-field-error" id="join-year-error" role="alert">{fieldErrors.anneeEtudes}</span>}
            </div>
            <div className="jg">
              <label htmlFor="join-campus">Campus</label>
              <select id="join-campus" value={formValues.campus} aria-invalid={Boolean(fieldErrors.campus)} aria-describedby={fieldErrors.campus ? 'join-campus-error' : undefined} onChange={event => updateField('campus', event.target.value)}>
                <option>Plateau — Principal</option>
                <option>Ouakam</option>
                <option>Almadies</option>
                <option>Hann</option>
                <option>Parcelles Assainies</option>
                <option>Pikine</option>
                <option>Guédiawaye</option>
                <option>Rufisque</option>
              </select>
              {fieldErrors.campus && <span className="join-field-error" id="join-campus-error" role="alert">{fieldErrors.campus}</span>}
            </div>
          </div>

          <div className="daara-taysiroul-hassir-vie-associative-inl-090">Pourquoi voulez-vous rejoindre ? (choisissez tout ce qui s'applique)</div>
          <div className="motivation-choices" id="join-motivations" aria-invalid={Boolean(fieldErrors.motivations)} aria-describedby={fieldErrors.motivations ? 'join-motivations-error' : undefined}>
            <div className={`mc-item ${formValues.motivations.includes('Apprendre & grandir') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Apprendre & grandir')} tabIndex={0} onClick={() => toggleMotivation('Apprendre & grandir')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Apprendre & grandir'); } }}><span className="mc-icon">🌱</span>Apprendre &amp; grandir</div>
            <div className={`mc-item ${formValues.motivations.includes('Rencontrer des frères/sœurs') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Rencontrer des frères/sœurs')} tabIndex={0} onClick={() => toggleMotivation('Rencontrer des frères/sœurs')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Rencontrer des frères/sœurs'); } }}><span className="mc-icon">🤝</span>Rencontrer des frères/sœurs</div>
            <div className={`mc-item ${formValues.motivations.includes('Travailler sur des projets') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Travailler sur des projets')} tabIndex={0} onClick={() => toggleMotivation('Travailler sur des projets')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Travailler sur des projets'); } }}><span className="mc-icon">🚀</span>Travailler sur des projets</div>
            <div className={`mc-item ${formValues.motivations.includes('Participer à des compétitions') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Participer à des compétitions')} tabIndex={0} onClick={() => toggleMotivation('Participer à des compétitions')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Participer à des compétitions'); } }}><span className="mc-icon">🏆</span>Participer à des compétitions</div>
            <div className={`mc-item ${formValues.motivations.includes('Servir la communauté') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Servir la communauté')} tabIndex={0} onClick={() => toggleMotivation('Servir la communauté')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Servir la communauté'); } }}><span className="mc-icon">🤲</span>Servir la communauté</div>
            <div className={`mc-item ${formValues.motivations.includes('Développer mes compétences') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Développer mes compétences')} tabIndex={0} onClick={() => toggleMotivation('Développer mes compétences')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Développer mes compétences'); } }}><span className="mc-icon">💡</span>Développer mes compétences</div>
          </div>
          {fieldErrors.motivations && <span className="join-field-error" id="join-motivations-error" role="alert">{fieldErrors.motivations}</span>}

          <div className="jrow">
            <div className="jg">
              <label htmlFor="join-skills">Compétences / expériences que vous apportez</label>
              <textarea id="join-skills" placeholder="Ex: Je programme en Python depuis 2 ans, j'ai mémorisé 10 juz, je joue au football en ligue amateur…" maxLength={500} value={formValues.competences} aria-invalid={Boolean(fieldErrors.competences)} aria-describedby={fieldErrors.competences ? 'join-skills-error' : undefined} onChange={event => updateField('competences', event.target.value)}></textarea>
              {fieldErrors.competences && <span className="join-field-error" id="join-skills-error" role="alert">{fieldErrors.competences}</span>}
            </div>
          </div>

          <div className="jrow">
            <div className="jg">
              <label htmlFor="join-consent">
                <input type="checkbox" id="join-consent" required checked={consentAccepted} aria-invalid={Boolean(fieldErrors.consent)} aria-describedby={fieldErrors.consent ? 'join-consent-error' : undefined} onChange={event => {
                  setConsentAccepted(event.target.checked);
                  setFieldErrors(previous => ({ ...previous, consent: undefined }));
                }} />
                {' '}J'accepte que les informations saisies soient utilisées pour traiter ma demande d'adhésion. Elles sont conservées jusqu’à leur suppression par l’équipe. Les notifications internes passent par notre prestataire d'envoi de courriels (Brevo). Mes données ne sont pas partagées avec d'autres tiers sans mon consentement explicite.
              </label>
              {fieldErrors.consent && <span className="join-field-error" id="join-consent-error" role="alert">{fieldErrors.consent}</span>}
            </div>
          </div>

          {formError && <p className="join-form-error" role="alert">{formError}</p>}
          </form>

        <div className="join-form-footer" id="join-form-footer">
          <div className="join-form-note" id="join-form-note">Adhésion gratuite pour tous les étudiants de Daara Taysiroul Hassir. Aucune expérience préalable requise.</div>
          <button className="join-submit" id="join-submit-btn" type="submit" form="club-join-form" disabled={isSubmitting}>{isSubmitting ? 'Envoi en cours…' : 'Envoyer ma demande →'}</button>
        </div>
          </>
        )}
      </div>
    </div>
  </div>
</section>

<div className="divider"></div>

{/*  GALERIE ASSOCIATIVE  */}
<section className="section galerie-section">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-vie-associative-inl-091">
      <div>
        <div className="eyelet"><div className="el-line"></div><span className="el-txt">Galerie photographique</span></div>
        <h2 className="s-title">La vie des clubs <em>en images</em></h2>
        <p className="daara-taysiroul-hassir-vie-associative-inl-092">Six clubs, six couleurs, une seule famille.</p>
      </div>
      <a href="#" className="btn-outline">Voir toutes les photos</a>
    </div>

    <div className="galerie-mosaic">
      <div className="gal-item gb-1">
        <Image src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800" alt="Tech" className="gal-bg" fill style={{ objectFit: 'cover' }} />
        <div className="gal-corner"></div>
        <div className="gal-overlay"></div>
        <div className="gal-label">GOV'ATHON 2025 — La victoire Al-Mubtakir</div>
      </div>
      <div className="gal-item gb-2">
        <Image src="https://images.unsplash.com/photo-1603349136288-95d87bd0a268?auto=format&fit=crop&q=80&w=800" alt="Quran" className="gal-bg" fill style={{ objectFit: 'cover' }} />
        <div className="gal-corner"></div>
        <div className="gal-overlay"></div>
        <div className="gal-label">Session Fajr — Halqat Taysiroul Hassir</div>
      </div>
      <div className="gal-item gb-3">
        <Image src="https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=800" alt="Mosque" className="gal-bg" fill style={{ objectFit: 'cover' }} />
        <div className="gal-corner"></div>
        <div className="gal-overlay"></div>
        <div className="gal-label">Laylat Al-Qadr 2024 — 800 présents</div>
      </div>
      <div className="gal-item gb-4">
        <Image src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" alt="Food" className="gal-bg" fill style={{ objectFit: 'cover' }} />
        <div className="gal-corner"></div>
        <div className="gal-overlay"></div>
        <div className="gal-label">Iftâr Nafâa — 600 sourires</div>
      </div>
      <div className="gal-item gb-5">
        <Image src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80&w=800" alt="Soccer" className="gal-bg" fill style={{ objectFit: 'cover' }} />
        <div className="gal-corner"></div>
        <div className="gal-overlay"></div>
        <div className="gal-label">Coupe Al-Quwwa 2024</div>
      </div>
      <div className="gal-item gb-6">
        <Image src="https://images.unsplash.com/photo-1475721028314-3905c1926639?auto=format&fit=crop&q=80&w=800" alt="Speaking" className="gal-bg" fill style={{ objectFit: 'cover' }} />
        <div className="gal-corner"></div>
        <div className="gal-overlay"></div>
        <div className="gal-label">Tournoi éloquence — Al-Fasaha</div>
      </div>
      <div className="gal-item gb-7">
        <Image src="https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&q=80&w=800" alt="Art" className="gal-bg" fill style={{ objectFit: 'cover' }} />
        <div className="gal-corner"></div>
        <div className="gal-overlay"></div>
        <div className="gal-label">Expo Basmala 2024 — Zakhraf</div>
      </div>
      <div className="gal-item gb-8">
        <Image src="https://images.unsplash.com/photo-1530549387722-4c2813583594?auto=format&fit=crop&q=80&w=800" alt="Running" className="gal-bg" fill style={{ objectFit: 'cover' }} />
        <div className="gal-corner"></div>
        <div className="gal-overlay"></div>
        <div className="gal-label">Running du Fajr — Campus Plateau</div>
      </div>
    </div>
  </div>
</section>

{/*  CTA FINAL  */}
<section className="cta-section">
  <div className="cta-glow"></div>
  <div className="cta-rings"><div className="cta-ring"></div><div className="cta-ring"></div><div className="cta-ring"></div></div>
  <div className="cta-inner">
    <span className="cta-ar">وَاعتَصِمُوا بِحَبلِ اللَّهِ جَمِيعًا</span>
    <span className="cta-ar-fr">« Attachez-vous tous ensemble au câble d'Allah » — Al-Imrân, 3:103</span>
    <div className="cta-line"></div>
    <h2>Ensemble, nous sommes <em>plus forts</em></h2>
    <p>La vie associative de Daara Taysiroul Hassir est une invitation : venez apporter votre énergie, vos compétences et votre foi. Chaque club a une place pour vous — et vous avez une place dans chaque club.</p>
    <div className="cta-btns">
      <a href="#join" className="btn-gold">Rejoindre une association</a>
      <Link href="/inscription" className="btn-outline">S'inscrire à la daara</Link>
    </div>
  </div>
</section>



    </main>
  );
}
