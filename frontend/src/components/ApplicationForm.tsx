'use client';

import { useRef, useState } from 'react';
import { createIdempotencyKey } from '@/lib/idempotency';
import styles from './ApplicationForm.module.css';

interface ApplicationFields {
  parcours: string;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  motivation: string;
  dateNaissance: string;
  nationalite: string;
  paysResidence: string;
  diplome: string;
  anneeDiplome: string;
}

type ApplicationField = keyof ApplicationFields;
type FieldErrors = Partial<Record<ApplicationField, string>>;

const INITIAL_FIELDS: ApplicationFields = {
  parcours: '',
  prenom: '',
  nom: '',
  email: '',
  telephone: '',
  motivation: '',
  dateNaissance: '',
  nationalite: '',
  paysResidence: '',
  diplome: '',
  anneeDiplome: '',
};

function fieldErrorKey(field: string): ApplicationField | null {
  const aliases: Record<string, ApplicationField> = {
    parcours: 'parcours',
    prenom: 'prenom',
    nom: 'nom',
    email: 'email',
    telephone: 'telephone',
    motivation: 'motivation',
    dateNaissance: 'dateNaissance',
    nationalite: 'nationalite',
    paysResidence: 'paysResidence',
    diplome: 'diplome',
    anneeDiplome: 'anneeDiplome',
  };

  return aliases[field] ?? null;
}

function retryDelay(response: Response): number {
  const retryAfter = response.headers.get('Retry-After');
  if (!retryAfter) {
    return 60;
  }

  if (/^\d+$/.test(retryAfter)) {
    return Math.max(1, Number(retryAfter));
  }

  const retryAt = Date.parse(retryAfter);
  return Number.isNaN(retryAt) ? 60 : Math.max(1, Math.ceil((retryAt - Date.now()) / 1000));
}

export default function ApplicationForm() {
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [consent, setConsent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState('');
  const [reference, setReference] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const idempotencyKey = useRef<string | null>(null);
  const submitLock = useRef(false);

  function updateField(field: ApplicationField, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setFormError('');
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current) {
      return;
    }

    submitLock.current = true;
    setIsSubmitting(true);
    setFieldErrors({});
    setFormError('');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');
      if (!apiUrl) {
        setFormError('Le service de candidature est indisponible. Réessayez plus tard.');
        return;
      }

      idempotencyKey.current ??= createIdempotencyKey();
      const response = await fetch(`${apiUrl}/applications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey.current,
        },
        body: JSON.stringify({
          ...fields,
          rgpdChecked: consent,
        }),
      });

      if (response.ok) {
        const result: { reference?: string } = await response.json();
        idempotencyKey.current = null;
        setReference(result.reference ?? '');
        return;
      }

      if (response.status === 422) {
        idempotencyKey.current = null;
        const body = await response.json() as {
          details?: { errors?: Record<string, string[]> };
        };
        const nextErrors: FieldErrors = {};
        for (const [key, messages] of Object.entries(body.details?.errors ?? {})) {
          const field = fieldErrorKey(key);
          if (field && messages[0]) {
            nextErrors[field] = messages[0];
          }
        }
        setFieldErrors(nextErrors);
        setFormError(Object.keys(nextErrors).length
          ? 'Vérifiez les champs signalés.'
          : 'Certaines informations ne sont pas valides. Vérifiez le formulaire.');
        return;
      }

      if (response.status === 409) {
        idempotencyKey.current = null;
        setFormError('Cette tentative a été modifiée. Vérifiez les informations et envoyez à nouveau.');
        return;
      }

      if (response.status === 429) {
        setFormError(`Trop de tentatives. Réessayez dans ${retryDelay(response)} secondes.`);
        return;
      }

      if (response.status >= 500) {
        setFormError('Le service est temporairement indisponible. Votre tentative pourra être reprise.');
        return;
      }

      idempotencyKey.current = null;
      setFormError('La candidature n’a pas pu être envoyée. Vérifiez les informations et réessayez.');
    } catch {
      setFormError('Impossible de joindre le service. Vérifiez votre connexion puis réessayez.');
    } finally {
      setIsSubmitting(false);
      submitLock.current = false;
    }
  }

  if (reference) {
    return (
      <section className={styles.success} role="status">
        <span className={styles.successMark} aria-hidden="true">✓</span>
        <h2>Candidature envoyée</h2>
        <p>Votre dossier a bien été transmis à l’équipe.</p>
        <p className={styles.reference}>Référence : <strong>{reference}</strong></p>
      </section>
    );
  }

  const textField = (
    field: ApplicationField,
    label: string,
    options: { required?: boolean; minLength?: number; maxLength?: number; type?: string; hint?: string } = {},
  ) => (
    <div className={styles.field}>
      <label htmlFor={field}>{label}{options.required ? ' *' : ''}</label>
      <input
        id={field}
        name={field}
        type={options.type ?? 'text'}
        value={fields[field]}
        required={options.required}
        minLength={options.minLength}
        maxLength={options.maxLength}
        aria-invalid={Boolean(fieldErrors[field])}
        aria-describedby={fieldErrors[field] ? `${field}-error` : options.hint ? `${field}-hint` : undefined}
        onChange={(event) => updateField(field, event.target.value)}
      />
      {options.hint && <small id={`${field}-hint`}>{options.hint}</small>}
      {fieldErrors[field] && <small id={`${field}-error`} className={styles.fieldError}>{fieldErrors[field]}</small>}
    </div>
  );

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formHeading}>
        <h2>Informations du candidat</h2>
        <p>Les champs marqués d’un astérisque sont obligatoires.</p>
      </div>

      <div className={styles.grid}>
        {textField('prenom', 'Prénom', { required: true, minLength: 2, maxLength: 50 })}
        {textField('nom', 'Nom', { required: true, minLength: 2, maxLength: 50 })}
        {textField('email', 'Adresse e-mail', { required: true, maxLength: 191, type: 'email' })}
        {textField('telephone', 'Téléphone / WhatsApp', { required: true, minLength: 5, maxLength: 20, type: 'tel' })}
        {textField('dateNaissance', 'Date de naissance', { maxLength: 20, type: 'date', hint: 'Facultatif' })}
        {textField('nationalite', 'Nationalité', { maxLength: 50, hint: 'Facultatif' })}
        {textField('paysResidence', 'Pays de résidence', { maxLength: 50, hint: 'Facultatif' })}
        {textField('diplome', 'Dernier diplôme obtenu', { maxLength: 100, hint: 'Facultatif' })}
        {textField('anneeDiplome', 'Année du diplôme', { maxLength: 20, hint: 'Facultatif' })}
        {textField('parcours', 'Programme ou parcours demandé', { required: true, minLength: 2, maxLength: 100 })}
      </div>

      <div className={styles.field}>
        <label htmlFor="motivation">Motivation *</label>
        <textarea
          id="motivation"
          name="motivation"
          rows={6}
          minLength={20}
          maxLength={2000}
          required
          value={fields.motivation}
          aria-invalid={Boolean(fieldErrors.motivation)}
          aria-describedby={fieldErrors.motivation ? 'motivation-error' : 'motivation-hint'}
          onChange={(event) => updateField('motivation', event.target.value)}
        />
        <small id="motivation-hint">Décrivez brièvement votre projet (20 à 2 000 caractères).</small>
        {fieldErrors.motivation && <small id="motivation-error" className={styles.fieldError}>{fieldErrors.motivation}</small>}
      </div>

      <label className={styles.consent}>
        <input
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          required
        />
        <span>
          J’accepte que Daara Taysiroul Hassir traite mes données personnelles pour étudier ma candidature,
          conformément à sa politique de confidentialité.
        </span>
      </label>

      {formError && <p className={styles.formError} role="alert">{formError}</p>}

      <button className={styles.submit} type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Envoi en cours…' : 'Envoyer ma candidature'}
      </button>
      <p className={styles.privacyNote}>Les pièces justificatives pourront être transmises séparément si elles sont demandées.</p>
    </form>
  );
}
