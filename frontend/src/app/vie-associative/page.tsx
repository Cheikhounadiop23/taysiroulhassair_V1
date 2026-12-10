// Page des clubs et demandes d’adhésion. Le descriptif et la navigation sont locaux. Le formulaire envoie la demande validée à la route publique club-joins.

'use client';
import SiteIcon from '@/components/SiteIcon';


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
  campus: { field: 'campus', message: 'Vérifiez le lieu d’études indiqué.' },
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

  const [selectedClub, setSelectedClub] = useState('');
  const [formValues, setFormValues] = useState({
    prenom: '',
    nom: '',
    email: '',
    whatsapp: '',
    anneeEtudes: '',
    campus: '',
    motivations: ['Développer mes compétences'],
    competences: '',
  });
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<ClubJoinErrors>({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  // Retient l’UUID de la tentative logique entre les rendus et les reprises décidées par le formulaire.
  const submissionKey = useRef<string | null>(null);
  const submissionInProgress = useRef(false);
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

  // Sérialise la demande associative, conserve sa clé au cours d’une reprise et interprète les erreurs ou la confirmation de l’API.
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
      // Adresse d’API fournie au build. Cette valeur publique est visible dans le client.
      const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');
      if (!apiUrl) {
        setFormError('Impossible de joindre le service. Réessayez plus tard.');
        return;
      }

      const idempotencyKey = submissionKey.current ?? createIdempotencyKey();
      submissionKey.current = idempotencyKey;
      // Envoie les données HTTP préparées ci-dessus. Le statut distingue le succès de transport des erreurs métier et des refus.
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

  return (<main className="page-vie" style={{paddingTop:'9rem'}}><section className="section join-section" id="join">
  <div className="s-inner">
    <div className="daara-taysiroul-hassir-vie-associative-inl-001">
      <div className="eyelet"><div className="el-line"></div><span className="el-txt">Rejoindre la communauté</span></div>
      <h1 className="s-title">Vie <em>associative</em></h1>
      <p className="daara-taysiroul-hassir-vie-associative-inl-002">Exprimez votre intérêt pour une activité. Cette demande ne constitue pas une adhésion confirmée.</p>
    </div>

    <div className="join-layout">
      {/*  Sélecteur d'association  */}
      <div className="join-selector" style={{padding:'1.5rem'}}>
    <h3>Votre activité associative</h3>
    <p style={{lineHeight:1.8,marginTop:'1rem'}}>La liste des associations et les modalités d’adhésion restent à confirmer. Indiquez l’activité qui vous intéresse pour demander des renseignements.</p>
  </div>

      {/*  Formulaire  */}
      <div className="join-form-panel">
        <div className="join-form-header">
          <div className="join-form-title">Votre demande</div>
          <div className="join-form-sub">Renseignements sur la vie associative</div>
        </div>

        {fieldErrors.club && <p className="join-field-error" role="alert">{fieldErrors.club}</p>}

        {isSuccess ? (
          <div className="join-success" id="join-success">
            <div className="join-success-icon">✦</div>
            <span className="join-success-ar">أَهلًا وَسَهلًا</span>
            <h3 className="join-success-title">Demande reçue</h3>
            <p className="join-success-desc">Votre demande d'adhésion a été reçue. Le Daara pourra vous préciser les activités et leurs modalités. Aucun délai de réponse fixe n’est annoncé. بارك الله فيكم</p>
          </div>
        ) : (
          <>
          {/* Délimite les champs envoyés ensemble. Le gestionnaire de soumission prend en charge l’appel et le retour utilisateur. */}
          <form className="join-form-body" id="club-join-form" onSubmit={submitClubJoin}>
    <div className="jg"><label htmlFor="join-activity">Activité ou association souhaitée *</label>
    <input id="join-activity" required maxLength={80} value={selectedClub} onChange={event => setSelectedClub(event.target.value)} placeholder="Indiquez votre centre d’intérêt" /></div>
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
                <option>5ème année</option><option>6ème année</option><option>Autre</option>
              </select>
              {fieldErrors.anneeEtudes && <span className="join-field-error" id="join-year-error" role="alert">{fieldErrors.anneeEtudes}</span>}
            </div>
            <div className="jg">
              <label htmlFor="join-campus">Lieu d’études</label>
              <input id="join-campus" value={formValues.campus} maxLength={80} placeholder="Votre lieu d’études, si applicable" onChange={event => updateField('campus', event.target.value)} />
              {fieldErrors.campus && <span className="join-field-error" id="join-campus-error" role="alert">{fieldErrors.campus}</span>}
            </div>
          </div>

          <div className="daara-taysiroul-hassir-vie-associative-inl-090">Pourquoi voulez-vous rejoindre ? (choisissez tout ce qui s'applique)</div>
          <div className="motivation-choices" id="join-motivations" aria-invalid={Boolean(fieldErrors.motivations)} aria-describedby={fieldErrors.motivations ? 'join-motivations-error' : undefined}>
            <div className={`mc-item ${formValues.motivations.includes('Apprendre & grandir') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Apprendre & grandir')} tabIndex={0} onClick={() => toggleMotivation('Apprendre & grandir')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Apprendre & grandir'); } }}><span className="mc-icon"><SiteIcon symbol="🌱" /></span>Apprendre &amp; grandir</div>
            <div className={`mc-item ${formValues.motivations.includes('Rencontrer des frères/sœurs') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Rencontrer des frères/sœurs')} tabIndex={0} onClick={() => toggleMotivation('Rencontrer des frères/sœurs')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Rencontrer des frères/sœurs'); } }}><span className="mc-icon"><SiteIcon symbol="🤝" /></span>Rencontrer des frères/sœurs</div>
            <div className={`mc-item ${formValues.motivations.includes('Travailler sur des projets') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Travailler sur des projets')} tabIndex={0} onClick={() => toggleMotivation('Travailler sur des projets')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Travailler sur des projets'); } }}><span className="mc-icon"><SiteIcon symbol="🚀" /></span>Travailler sur des projets</div>
            <div className={`mc-item ${formValues.motivations.includes('Participer à des compétitions') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Participer à des compétitions')} tabIndex={0} onClick={() => toggleMotivation('Participer à des compétitions')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Participer à des compétitions'); } }}><span className="mc-icon"><SiteIcon symbol="🏆" /></span>Participer à des compétitions</div>
            <div className={`mc-item ${formValues.motivations.includes('Servir la communauté') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Servir la communauté')} tabIndex={0} onClick={() => toggleMotivation('Servir la communauté')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Servir la communauté'); } }}><span className="mc-icon"><SiteIcon symbol="🤲" /></span>Servir la communauté</div>
            <div className={`mc-item ${formValues.motivations.includes('Développer mes compétences') ? 'sel' : ''}`} role="checkbox" aria-checked={formValues.motivations.includes('Développer mes compétences')} tabIndex={0} onClick={() => toggleMotivation('Développer mes compétences')} onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggleMotivation('Développer mes compétences'); } }}><span className="mc-icon"><SiteIcon symbol="💡" /></span>Développer mes compétences</div>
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
          <div className="join-form-note" id="join-form-note">Les conditions et les éventuels frais d’adhésion seront précisés par le Daara.</div>
          <button className="join-submit" id="join-submit-btn" type="submit" form="club-join-form" disabled={isSubmitting}>{isSubmitting ? 'Envoi en cours…' : 'Envoyer ma demande →'}</button>
        </div>
          </>
        )}
      </div>
    </div>
  </div>
</section></main>);
}
