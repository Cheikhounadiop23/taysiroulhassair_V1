// Formulaire de candidature et sélection des pièces avant transfert. Les contrôles navigateur fournissent un retour rapide et l’API réapplique les limites et règles faisant autorité.

'use client';

import { useRef, useState } from 'react';
import { createIdempotencyKey } from '@/lib/idempotency';
import styles from './ApplicationForm.module.css';

// Mirrors backend/config/daara.php. The server stays authoritative and
// re-checks every file's real content with finfo.
const MAX_FILES = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_TOTAL_BYTES = 20 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png'];

// Extrait et normalise le suffixe qui sera comparé aux extensions prévues par le formulaire.
function extensionOf(name: string): string {
  const dot = name.lastIndexOf('.');
  return dot < 0 ? '' : name.slice(dot + 1).toLowerCase();
}

// Transforme les octets en unité lisible pour les informations affichées au candidat.
function formatSize(bytes: number): string {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} Ko`
    : `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} Mo`;
}

// Compare la pièce aux formats et limites restants. Le message retourné explique au candidat pourquoi elle ne rejoint pas la sélection.
function rejectReason(file: File, accepted: File[]): string | null {
  if (!ALLOWED_EXTENSIONS.includes(extensionOf(file.name))) {
    return `« ${file.name} » : seuls les fichiers PDF, JPG et PNG sont acceptés.`;
  }
  if (file.size < 1) {
    return `« ${file.name} » est vide.`;
  }
  if (file.size > MAX_FILE_BYTES) {
    return `« ${file.name} » dépasse 5 Mo.`;
  }
  if (accepted.length >= MAX_FILES) {
    return `Le dossier ne peut pas contenir plus de ${MAX_FILES} fichiers.`;
  }
  if (accepted.reduce((sum, item) => sum + item.size, 0) + file.size > MAX_TOTAL_BYTES) {
    return 'La taille totale des pièces jointes dépasse 20 Mo.';
  }
  return null;
}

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

// Rapproche le nom reçu dans les erreurs API d’un champ affiché afin de placer le message près de sa saisie.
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

// Interprète Retry-After pour afficher une indication compatible avec les formats de réponse du serveur.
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
  // Les champs et les erreurs influencent le rendu. Les références mutables pilotent la
  // requête entre deux rendus, y compris si deux événements arrivent avant le rafraîchissement.
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [consent, setConsent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState('');
  const [reference, setReference] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const idempotencyKey = useRef<string | null>(null);
  const submitLock = useRef(false);
  const [files, setFiles] = useState<File[]>([]);
  const [filesError, setFilesError] = useState('');
  const [uploadedCount, setUploadedCount] = useState(0);

  function updateField(field: ApplicationField, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setFormError('');
  }

  function addFiles(selected: FileList | null) {
    if (!selected || selected.length === 0) {
      return;
    }

    // Repart de la sélection courante pour appliquer les plafonds cumulés. Une pièce
    // rejetée laisse les autres pièces sélectionnées être évaluées individuellement.
    const accepted = [...files];
    let firstError = '';
    for (const file of Array.from(selected)) {
      if (accepted.some((item) => item.name === file.name && item.size === file.size)) {
        continue;
      }

      const reason = rejectReason(file, accepted);
      if (reason) {
        firstError ||= reason;
        continue;
      }

      accepted.push(file);
    }

    setFiles(accepted);
    setFilesError(firstError);
    setFormError('');
  }

  function removeFile(index: number) {
    setFiles((current) => current.filter((_, position) => position !== index));
    setFilesError('');
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current) {
      return;
    }

    submitLock.current = true;
    setIsSubmitting(true);
    setFieldErrors({});
    setFilesError('');
    setFormError('');

    try {
      // Adresse d’API fournie au build. Cette valeur publique est visible dans le client.
      const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');
      if (!apiUrl) {
        setFormError('Le service de candidature est indisponible. Réessayez plus tard.');
        return;
      }

      // Sent as multipart so one request carries the fields and the
      // attachments; the browser sets the Content-Type and its boundary.
      const payload = new FormData();
      for (const [field, value] of Object.entries(fields)) {
        if (value !== '') {
          payload.append(field, value);
        }
      }
      payload.append('rgpdChecked', consent ? 'true' : 'false');
      for (const file of files) {
        // The bracket suffix is what makes PHP build an array: several parts
        // named "files" would collapse to the last one.
        payload.append('files[]', file);
      }

      // Une réponse perdue peut masquer un dossier déjà créé. Réutiliser la clé permet
      // au serveur de retrouver sa référence si le contenu de la tentative est identique.
      idempotencyKey.current ??= createIdempotencyKey();
      const response = await fetch(`${apiUrl}/applications`, {
        method: 'POST',
        headers: { 'Idempotency-Key': idempotencyKey.current },
        body: payload,
      });

      if (response.ok) {
        const result: { reference?: string; files?: unknown[] } = await response.json();
        idempotencyKey.current = null;
        setUploadedCount(Array.isArray(result.files) ? result.files.length : 0);
        setReference(result.reference ?? '');
        return;
      }

      if (response.status === 413) {
        setFilesError('Les pièces jointes dépassent la taille autorisée. Réduisez-les puis réessayez.');
        return;
      }

      // Le détail du validateur Laravel est indexé par nom d’entrée. La table de
      // correspondance l’associe aux contrôles visibles, en traitant les pièces à part.
      if (response.status === 422) {
        idempotencyKey.current = null;
        const body = await response.json() as {
          details?: { errors?: Record<string, string[]> };
        };
        const errors = body.details?.errors ?? {};
        const nextErrors: FieldErrors = {};
        for (const [key, messages] of Object.entries(errors)) {
          const field = fieldErrorKey(key);
          if (field && messages[0]) {
            nextErrors[field] = messages[0];
          }
        }
        setFieldErrors(nextErrors);
        const fileMessage = errors.files?.[0] ?? '';
        setFilesError(fileMessage);
        setFormError(Object.keys(nextErrors).length > 0 || fileMessage
          ? 'Vérifiez les champs signalés.'
          : 'Certaines informations ne sont pas valides. Vérifiez le formulaire.');
        return;
      }

      // Un conflit invalide la clé locale. Les refus temporaires qui suivent conservent
      // au contraire cette clé afin que la reprise puisse retrouver le résultat initial.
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
      // Libère l’envoi même si le décodage, le transport ou la validation a échoué.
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
        {uploadedCount > 0 && (
          <p>
            {uploadedCount} pièce{uploadedCount > 1 ? 's' : ''} justificative{uploadedCount > 1 ? 's' : ''}
            {' '}reçue{uploadedCount > 1 ? 's' : ''}.
          </p>
        )}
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

      <div className={styles.field}>
        <label htmlFor="files">Pièces justificatives</label>
        <input
          id="files"
          name="files"
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          className={styles.fileInput}
          aria-invalid={Boolean(filesError)}
          aria-describedby={filesError ? 'files-error' : 'files-hint'}
          onChange={(event) => {
            addFiles(event.target.files);
            event.target.value = '';
          }}
        />
        <small id="files-hint">
          PDF, JPG ou PNG. {MAX_FILES} fichiers au maximum, 5 Mo par fichier et 20 Mo en tout. Facultatif.
        </small>
        {filesError && <small id="files-error" className={styles.fieldError}>{filesError}</small>}

        {files.length > 0 && (
          <ul className={styles.fileList}>
            {files.map((file, index) => (
              <li key={`${file.name}-${file.size}-${index}`} className={styles.fileItem}>
                <span className={styles.fileName}>{file.name}</span>
                <span className={styles.fileSize}>{formatSize(file.size)}</span>
                <button
                  type="button"
                  className={styles.fileRemove}
                  onClick={() => removeFile(index)}
                  aria-label={`Retirer ${file.name}`}
                >
                  Retirer
                </button>
              </li>
            ))}
          </ul>
        )}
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
      <p className={styles.privacyNote}>
        Vos pièces justificatives sont transmises avec le dossier et conservées sur un espace privé
        accessible aux seuls administrateurs habilités, jusqu’à leur suppression par l’équipe.
      </p>
    </form>
  );
}
