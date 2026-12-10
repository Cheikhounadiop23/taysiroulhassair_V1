// Formulaire de préinscription. Les composants de champs réutilisent la mise en page, puis le gestionnaire traduit les valeurs React vers le contrat JSON Laravel.

'use client';

import SiteIcon from '@/components/SiteIcon';
import { useId, useRef, useState, type CSSProperties } from 'react';
import { createIdempotencyKey } from '@/lib/idempotency';
import styles from '../app/inscription/inscription.module.css';

const PROJECT_TYPES = [
  {
    id: 'coranique',
    icon: 'Moon',
    title: 'Section Coranique',
    desc: 'Choisissez cette section pour demander des renseignements ou une préinscription.',
    tags: ['SECTION'],
    color: '#c8a94b'
  },
  {
    id: 'majaliss',
    icon: 'BookOpen',
    title: 'Section Majaliss',
    desc: 'Choisissez cette section pour demander des renseignements ou une préinscription.',
    tags: ['SECTION'],
    color: '#4ade80'
  },
  {
    id: 'primaire_accelere',
    icon: 'GraduationCap',
    title: 'Primaire Accéléré',
    desc: 'Section de trois ans, avec un programme distinct du Primaire normal.',
    tags: ['SECTION', '3 ANS'],
    color: '#60a5fa'
  },
  {
    id: 'primaire_classique',
    icon: 'GraduationCap',
    title: 'Primaire normal',
    desc: 'Section de six ans, avec un programme distinct du Primaire accéléré.',
    tags: ['SECTION', '6 ANS'],
    color: '#a78bfa'
  }
];

const SOURCES_OPTIONS = [
  'Site internet', 'Téléphone', 'WhatsApp', 'Recommandation', 'Autre'
];

type InscriptionFormData = {
  type_projet: string;
  nom_complet: string;
  date_naissance: string;
  nationalite: string;
  pays_residence: string;
  email: string;
  telephone: string;
  dernier_diplome: string;
  motivation: string;
  sources: string[];
  consent: boolean;
};

type TextFieldName = Exclude<keyof InscriptionFormData, 'type_projet' | 'sources' | 'consent'>;

// Interprète le statut et le corps d’erreur pour présenter un message adapté au parcours.
function getSubmissionErrorMessage(responseText: string, status: number): string {
  let body: unknown;
  try {
    body = JSON.parse(responseText);
  } catch {
    return `L’inscription n’a pas pu être envoyée (erreur ${status}). Réessayez dans quelques instants.`;
  }

  if (typeof body === 'object' && body !== null) {
    const payload = body as Record<string, unknown>;
    const details = payload.details;
    if (typeof details === 'object' && details !== null) {
      const errors = (details as Record<string, unknown>).errors;
      if (typeof errors === 'object' && errors !== null) {
        const firstError = Object.values(errors as Record<string, unknown>)
          .flatMap(value => Array.isArray(value) ? value : [value])
          .find((value): value is string => typeof value === 'string');
        if (firstError) return firstError;
      }
    }

    for (const key of ['error', 'message', 'detail']) {
      const message = payload[key];
      if (typeof message === 'string') return message;
    }
  }

  return `L’inscription n’a pas pu être envoyée (erreur ${status}). Réessayez dans quelques instants.`;
}

function InputField({
  label,
  id,
  type = 'text',
  placeholder = '',
  value,
  onChange,
}: {
  label: string;
  id: TextFieldName;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className={styles.field}>
      <label className={styles.fieldLabel} htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={event => onChange(event.target.value)}
        className={styles.textInput}
      />
    </div>
  );
}

function CheckboxGroup({
  label,
  options,
  selectedValues,
  onToggle,
}: {
  label: string;
  options: string[];
  selectedValues: string[];
  onToggle: (value: string) => void;
}) {
  const groupId = useId();
  return (
    <fieldset className={styles.choiceGroup}>
      <legend className={styles.choiceLegend}>{label}</legend>
      <div className={styles.choiceGrid}>
        {options.map((option, index) => {
          const checked = selectedValues.includes(option);
          const id = `${groupId}-${index}`;
          return (
            <label
              key={option}
              htmlFor={id}
              className={`${styles.choiceCard} ${checked ? styles.choiceCardSelected : ''}`}
            >
              <input
                id={id}
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(option)}
                className={styles.choiceInput}
              />
              <span className={styles.choiceMark} aria-hidden="true">{checked ? '✓' : ''}</span>
              <span className={styles.choiceText}>{option}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function InscriptionForm() {
  const [step, setStep] = useState(0); // 0 (projet) to 5 (recap)
  const [formData, setFormData] = useState<InscriptionFormData>({
    type_projet: '',
    nom_complet: '', date_naissance: '', nationalite: '', pays_residence: '', email: '', telephone: '',
    dernier_diplome: '', motivation: '',
    sources: [] as string[],
    consent: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Retient l’UUID de la tentative logique entre les rendus et les reprises décidées par le formulaire.
  const submissionKey = useRef<string | null>(null);
  const submissionInProgress = useRef(false);

  const updateForm = <K extends keyof InscriptionFormData>(key: K, value: InscriptionFormData[K]) => {
    setSubmitError(null);
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const toggleArray = (key: 'sources', value: string) => {
    setFormData(prev => {
      const arr = prev[key];
      return { ...prev, [key]: arr.includes(value) ? arr.filter(i => i !== value) : [...arr, value] };
    });
  };

  const handleProjectSelect = (id: string) => {
    updateForm('type_projet', id);
    setStep(1); // Auto-advance
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (submissionInProgress.current) return;
    if (!formData.consent) {
      alert("Veuillez accepter la politique de confidentialité.");
      return;
    }
    submissionInProgress.current = true;
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const idempotencyKey = submissionKey.current ?? createIdempotencyKey();
      submissionKey.current = idempotencyKey;
      // Adresse d’API fournie au build. Cette valeur publique est visible dans le client.
      const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');
      if (!API_URL) throw new Error('API URL not configured');
      // Envoie les données HTTP préparées ci-dessus. Le statut distingue le succès de transport des erreurs métier et des refus.
      const res = await fetch(`${API_URL}/pre-registrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey },
        body: JSON.stringify({
          sourcePage: "inscription_v2",
          fullName: formData.nom_complet,
          email: formData.email,
          telephone: formData.telephone,
          programme: selectedProject?.title ?? '',
          niveauEtudes: formData.dernier_diplome,
          nationalite: formData.nationalite,
          pays: formData.pays_residence,
          dateNaissance: formData.date_naissance,
          motivation: formData.motivation,
          sources: formData.sources.join(', '),
          consent: formData.consent
        })
      });
      if (res.ok) {
        submissionKey.current = null;
        setIsSuccess(true);
      } else {
        if (res.status === 409 || res.status === 422) submissionKey.current = null;
        setSubmitError(getSubmissionErrorMessage(await res.text(), res.status));
      }
    } catch {
      setSubmitError("Impossible de joindre l’API Laravel. Vérifiez que le serveur est démarré, puis réessayez.");
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  };

  const selectedProject = PROJECT_TYPES.find(project => project.id === formData.type_projet);

  if (isSuccess) return (
    <div className={styles.success}>
      <span className={styles.successIcon} aria-hidden="true">✓</span>
      <h2 className={styles.successTitle}>Préinscription reçue !</h2>
      <p className={styles.successCopy}>Votre préinscription a été transmise à la Daara. L’équipe vous appellera pour vous expliquer les étapes suivantes. Aucun délai précis de rappel n’est annoncé.</p>
    </div>
  );

  return (
    <div className={`${styles.formRoot} text-white`}>
      
      {/* ─── ETAPE 0 : SÉLECTION DU PROJET ─── */}
      {step === 0 && (
        <div className="animate-fade-up">
          <div className={styles.projectIntro}>
            <p className={styles.eyebrow}>Votre prochaine étape commence ici</p>
            <h1 className={styles.projectTitle}>
              Quelle <em>section</em> souhaitez-vous rejoindre ?
            </h1>
            <p className={styles.projectDescription}>
              Choisissez l’une de nos quatre sections. Le Primaire accéléré dure trois ans et le Primaire normal six ans. Cette préinscription est un premier contact, sans dépôt de pièces. Elle ne vaut pas admission définitive.
            </p>
          </div>

          <div className={styles.projectGrid}>
            {PROJECT_TYPES.map(p => {
              const isSelected = formData.type_projet === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`Choisir ${p.title}`}
                  aria-pressed={isSelected}
                  onClick={() => handleProjectSelect(p.id)}
                  className={styles.projectCard}
                  style={{ '--project-accent': p.color } as CSSProperties}
                >
                  <span className={styles.projectCardTop}>
                    <span className={styles.projectIcon} aria-hidden="true"><SiteIcon name={p.icon} /></span>
                    <span className={styles.projectArrow} aria-hidden="true"><SiteIcon symbol="↗" /></span>
                  </span>
                  <span className={styles.projectTitleText}>{p.title}</span>
                  <span className={styles.projectCopy}>{p.desc}</span>
                  
                  <span className={styles.projectTags}>
                    {p.tags.map(tag => (
                      <span key={tag} className={styles.projectTag}>
                        {tag}
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
          <p className={styles.secureNote}>
            <span className={styles.secureIcon} aria-hidden="true">✦</span>
            Votre demande de préinscription est traitée avec soin et confidentialité.
          </p>
        </div>
      )}

      {/* ─── ÉTAPES 1 À 5 : LE FORMULAIRE ─── */}
      {step > 0 && (
        <div className={`${styles.stepContent} animate-fade-up`}>
          {/* Header des étapes */}
          <div className={styles.stepHeading}>
            <p className={styles.stepEyebrow}>
              <span className={styles.stepRule} aria-hidden="true" />
              Étape {step} sur 5
            </p>
            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-label="Progression de la préinscription"
              aria-valuemin={1}
              aria-valuemax={5}
              aria-valuenow={step}
            >
              {Array.from({ length: 5 }, (_, index) => (
                <span
                  key={index}
                  className={`${styles.progressSegment} ${index < step ? styles.progressSegmentActive : ''}`}
                />
              ))}
            </div>
            <h2 className={styles.stepTitle}>
              {step === 1 && <>Votre <em>identité</em></>}
              {step === 2 && <>Votre <em>projet</em></>}
              {step === 3 && <>Comment nous avez-vous <em>connus ?</em></>}
              {step === 4 && <>Vos <em>documents</em></>}
              {step === 5 && <>Vérifiez votre <em>dossier</em></>}
            </h2>
            <p className={styles.stepDescription}>
              {step === 4 && "Aucune pièce n’est demandée à cette étape. La Daara précisera si des documents sont nécessaires."}
              {step === 5 && "Relisez les informations avant d’envoyer votre demande de préinscription. Cliquez sur « Retour » pour corriger une section."}
            </p>
          </div>

          <div className={styles.stepBody}>
            {step === 1 && (
              <div className={styles.identityGrid}>
                <div className={styles.fieldWide}>
                  <InputField label="Nom complet" id="nom_complet" placeholder="Ex. Bamba Diop" value={formData.nom_complet} onChange={value => updateForm('nom_complet', value)} />
                </div>
                <InputField label="Date de naissance" id="date_naissance" type="date" value={formData.date_naissance} onChange={value => updateForm('date_naissance', value)} />
                <InputField label="Nationalité" id="nationalite" placeholder="Ex. Sénégalaise" value={formData.nationalite} onChange={value => updateForm('nationalite', value)} />
                <InputField label="Pays de résidence" id="pays_residence" placeholder="Ex. Sénégal" value={formData.pays_residence} onChange={value => updateForm('pays_residence', value)} />
                <InputField label="Email" id="email" type="email" placeholder="vous@exemple.com" value={formData.email} onChange={value => updateForm('email', value)} />
                <InputField label="Numéro de téléphone" id="telephone" type="tel" placeholder="+221 77 000 00 00" value={formData.telephone} onChange={value => updateForm('telephone', value)} />
              </div>
            )}

            {step === 2 && (
              <div className={styles.projectFields}>
                <InputField label="Dernier diplôme ou niveau d'étude" id="dernier_diplome" placeholder="Ex. Baccalauréat scientifique" value={formData.dernier_diplome} onChange={value => updateForm('dernier_diplome', value)} />
                
                <div className={styles.motivationField}>
                  <label className={styles.motivationLabel} htmlFor="motivation">Votre message ou votre démarche</label>
                  <textarea 
                    id="motivation"
                    name="motivation"
                    value={formData.motivation} onChange={e => updateForm('motivation', e.target.value)}
                    placeholder="Présentez brièvement votre demande ou posez vos questions sur la section ou le parcours choisi."
                    className={styles.motivationInput}
                  />
                  <p className={styles.fieldHint}>Décrivez brièvement votre demande ou les renseignements que vous souhaitez obtenir.</p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className={styles.choices}>
                <CheckboxGroup label="Comment avez-vous connu la Daara ? (facultatif)" options={SOURCES_OPTIONS} selectedValues={formData.sources} onToggle={value => toggleArray('sources', value)} />
              </div>
            )}

            {step === 4 && (
              <div className={styles.documents}>
                <div className={styles.documentNote}>
                  <span className={styles.documentNoteIcon} aria-hidden="true">i</span>
                  <p>
                    <strong>Aucune pièce n’est demandée dans cette préinscription.</strong> Si des documents sont nécessaires, la Daara vous précisera lesquels et comment les transmettre.
                  </p>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className={styles.review}>
                {/* Récapitule l’identité et les coordonnées renseignées avant l’envoi. */}
                <section className={styles.reviewSection} aria-labelledby="review-identity">
                  <header className={styles.reviewHeader}>
                    <h3 id="review-identity" className={styles.reviewHeading}>Identité & coordonnées</h3>
                    <button type="button" onClick={() => setStep(1)} className={styles.editButton}>Modifier <span aria-hidden="true"><SiteIcon symbol="↗" /></span></button>
                  </header>
                  <dl className={styles.reviewGrid}>
                    <div className={styles.reviewRow}><dt>Nom complet</dt><dd>{formData.nom_complet || 'Non renseigné'}</dd></div>
                    <div className={styles.reviewRow}><dt>Date de naissance</dt><dd>{formData.date_naissance || 'Non renseignée'}</dd></div>
                    <div className={styles.reviewRow}><dt>Nationalité</dt><dd>{formData.nationalite || 'Non renseignée'}</dd></div>
                    <div className={styles.reviewRow}><dt>Pays de résidence</dt><dd>{formData.pays_residence || 'Non renseigné'}</dd></div>
                    <div className={styles.reviewRow}><dt>Email</dt><dd>{formData.email || 'Non renseigné'}</dd></div>
                    <div className={styles.reviewRow}><dt>Téléphone</dt><dd>{formData.telephone || 'Non renseigné'}</dd></div>
                  </dl>
                </section>

                {/* Récapitule les informations de projet et les motivations choisies. */}
                <section className={styles.reviewSection} aria-labelledby="review-project">
                  <header className={styles.reviewHeader}>
                    <h3 id="review-project" className={styles.reviewHeading}>Projet & motivations</h3>
                    <button type="button" onClick={() => setStep(2)} className={styles.editButton}>Modifier <span aria-hidden="true"><SiteIcon symbol="↗" /></span></button>
                  </header>
                  <dl className={styles.reviewGrid}>
                    <div className={styles.reviewRow}><dt>Dernier diplôme</dt><dd>{formData.dernier_diplome || 'Non renseigné'}</dd></div>
                    <div className={`${styles.reviewRow} ${styles.reviewRowFull}`}><dt>Votre message ou votre démarche</dt><dd className={styles.reviewMessage}>{formData.motivation || 'Non renseigné'}</dd></div>
                  </dl>
                </section>

                {/* Rappelle le parcours sélectionné dans l’étape de relecture. */}
                <section className={styles.reviewSection} aria-labelledby="review-path">
                  <header className={styles.reviewHeader}>
                    <h3 id="review-path" className={styles.reviewHeading}>Parcours choisi</h3>
                    <button type="button" onClick={() => setStep(3)} className={styles.editButton}>Modifier <span aria-hidden="true"><SiteIcon symbol="↗" /></span></button>
                  </header>
                  <dl className={styles.reviewGrid}>
                    <div className={styles.reviewRow}><dt>Section ou parcours</dt><dd>{selectedProject?.title ?? 'Non renseigné'}</dd></div>
                    <div className={styles.reviewRow}><dt>Comment nous avez-vous connus ?</dt><dd>{formData.sources.join(', ') || 'Non renseigné'}</dd></div>
                  </dl>
                </section>

                {/* Liste les documents annoncés à cette étape de la préinscription. */}
                <section className={styles.reviewSection} aria-labelledby="review-documents">
                  <header className={styles.reviewHeader}>
                    <h3 id="review-documents" className={styles.reviewHeading}>Documents à transmettre</h3>
                    <button type="button" onClick={() => setStep(4)} className={styles.editButton}>Voir les consignes <span aria-hidden="true"><SiteIcon symbol="↗" /></span></button>
                  </header>
                  <p className={styles.reviewNote}>Aucune pièce n’est jointe à cette préinscription. La Daara précisera le cas échéant les documents à fournir et leurs modalités de transmission.</p>
                </section>

                <label className={styles.consentCard}>
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={e => updateForm('consent', e.target.checked)}
                    className={styles.consentInput}
                  />
                  <span className={styles.consentMark} aria-hidden="true">{formData.consent ? '✓' : ''}</span>
                  <span className={styles.consentText}>
                    J’accepte que Daara Taysiroul Hassir traite mes données personnelles pour ma demande de préinscription, conformément à sa politique de confidentialité. Mes données ne seront jamais partagées avec des tiers sans mon consentement explicite.
                  </span>
                </label>

                <aside className={styles.nextSteps}>
                  <span className={styles.nextStepsIcon} aria-hidden="true">✦</span>
                  <p>
                    <strong>Et ensuite ?</strong> Après l’envoi, la Daara vous appellera pour vous expliquer les étapes suivantes. Aucun délai précis de rappel n’est annoncé.
                    <span className={styles.blessing} lang="ar" dir="rtl">بارك الله فيكم</span>
                  </p>
                </aside>
              </div>
            )}
          </div>

          {submitError && (
            <p className={styles.submitError} role="alert">
              <span aria-hidden="true">!</span>
              {submitError}
            </p>
          )}

          {/* Navigation Footer */}
          <div className={styles.navigation}>
            <button type="button" onClick={() => setStep(s => s - 1)} disabled={isSubmitting} className={styles.backButton}>
              ← Retour
            </button>

            {step < 5 ? (
              <button type="button" onClick={() => setStep(s => s + 1)} className={styles.nextButton}>
                {step === 4 ? 'VÉRIFIER MON DOSSIER →' : 'ÉTAPE SUIVANTE →'}
              </button>
            ) : (
              <button type="button" onClick={handleSubmit} disabled={!formData.consent || isSubmitting} className={styles.nextButton}>
                {isSubmitting ? 'ENVOI...' : 'ENVOYER MA PRÉINSCRIPTION ✦'}
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
