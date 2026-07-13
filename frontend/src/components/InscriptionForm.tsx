'use client';

import { useState } from 'react';

const PARCOURS_OPTIONS = [
  "Cours de Tajwid – Débutant / Avancé", "Python pour l'IslamTech",
  "Arabe Classique Intensif", "Fiqh des Muamalat numériques",
  "IA & Éthique Islamique", "Parcours certifiant complet"
];

const SOURCES_OPTIONS = [
  "Bouche à oreille / famille", "Réseaux sociaux",
  "Mosquée / imam", "Journée Portes Ouvertes",
  "Un alumni de la daara", "Médias / presse"
];

export default function InscriptionForm() {
  const [step, setStep] = useState(0); // 0 to 4
  const [formData, setFormData] = useState({
    nom_complet: '', date_naissance: '', nationalite: '', pays_residence: '', email: '', whatsapp: '',
    dernier_diplome: '', motivation: '',
    parcours: [] as string[], sources: [] as string[],
    docs: { cni: false, diplome: false, photo: false },
    consent: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateForm = (key: string, value: any) => setFormData(prev => ({ ...prev, [key]: value }));

  const toggleArray = (key: 'parcours' | 'sources', value: string) => {
    setFormData(prev => {
      const arr = prev[key];
      return { ...prev, [key]: arr.includes(value) ? arr.filter(i => i !== value) : [...arr, value] };
    });
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.consent) {
      alert("Veuillez accepter la politique de confidentialité.");
      return;
    }
    setIsSubmitting(true);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
      const res = await fetch(`${API_URL}/pre-registrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourcePage: "inscription_v2",
          fullName: formData.nom_complet,
          email: formData.email,
          telephone: formData.whatsapp,
          programme: formData.parcours.join(', '),
          niveauEtudes: formData.dernier_diplome,
          // other fields fall into extra config due to Pydantic ConfigDict
          nationalite: formData.nationalite,
          pays: formData.pays_residence,
          dateNaissance: formData.date_naissance,
          motivation: formData.motivation,
          sources: formData.sources.join(', ')
        })
      });
      if (res.ok) {
        setIsSuccess(true);
      } else {
        alert("Erreur lors de l'inscription.");
      }
    } catch (err) {
      alert("Erreur de connexion au serveur.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const InputField = ({ label, keyName, type = 'text', placeholder = '' }: any) => (
    <div style={{ marginBottom: '1.5rem' }}>
      <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>
      <input type={type} placeholder={placeholder} value={(formData as any)[keyName]} onChange={e => updateForm(keyName, e.target.value)}
        style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '0.5rem 0', fontSize: '1rem', outline: 'none', transition: 'border-color 0.3s' }}
        onFocus={e => e.target.style.borderBottomColor = '#c8a94b'} onBlur={e => e.target.style.borderBottomColor = 'rgba(255,255,255,0.2)'}
      />
    </div>
  );

  const CheckboxGroup = ({ label, options, stateKey }: any) => (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ height: '1px', width: '20px', background: '#c8a94b' }}></div>
        <h4 style={{ color: '#c8a94b', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem', margin: 0 }}>{label}</h4>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        {options.map((opt: string) => {
          const checked = formData[stateKey as 'parcours'|'sources'].includes(opt);
          return (
            <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid', borderColor: checked ? '#c8a94b' : 'rgba(255,255,255,0.05)', background: checked ? 'rgba(200,169,75,0.05)' : 'rgba(255,255,255,0.02)', cursor: 'pointer', transition: 'all 0.3s' }}>
              <div style={{ width: '18px', height: '18px', border: '1px solid', borderColor: checked ? '#c8a94b' : 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {checked && <div style={{ width: '10px', height: '10px', background: '#c8a94b' }}></div>}
              </div>
              <span style={{ color: checked ? 'white' : 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>{opt}</span>
            </label>
          );
        })}
      </div>
    </div>
  );

  const FileCard = ({ title, desc, icon }: any) => (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ height: '1px', width: '20px', background: '#c8a94b' }}></div>
        <h4 style={{ color: '#c8a94b', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem', margin: 0 }}>{title}</h4>
      </div>
      <div style={{ border: '1px dashed rgba(255,255,255,0.15)', padding: '3rem 2rem', textAlign: 'center', background: 'rgba(255,255,255,0.01)', cursor: 'pointer' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem', opacity: 0.8 }}>{icon}</div>
        <p style={{ color: 'white', marginBottom: '0.5rem' }}>{title}</p>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{desc} — max 5 Mo</p>
      </div>
    </div>
  );

  if (isSuccess) return (
    <div style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.5rem', color: '#c8a94b', marginBottom: '1rem' }}>Candidature reçue !</h2>
      <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>Votre dossier a été transmis avec succès. Notre équipe vous contactera sur WhatsApp sous 48 à 72 heures.</p>
    </div>
  );

  return (
    <div style={{ width: '100%', maxWidth: '700px', margin: '0 auto', fontFamily: 'var(--font-jost)' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '3rem' }}>
        <p style={{ color: '#c8a94b', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <span style={{ width: '30px', height: '1px', background: '#c8a94b' }}></span>
          Étape {step + 1} sur 5
        </p>
        <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '3rem', color: 'white', fontWeight: 400, margin: 0 }}>
          {step === 0 && <>Votre <span style={{ color: '#c8a94b', fontStyle: 'italic' }}>identité</span></>}
          {step === 1 && <>Votre <span style={{ color: '#c8a94b', fontStyle: 'italic' }}>projet</span></>}
          {step === 2 && <>Vos <span style={{ color: '#c8a94b', fontStyle: 'italic' }}>parcours</span></>}
          {step === 3 && <>Vos <span style={{ color: '#c8a94b', fontStyle: 'italic' }}>documents</span></>}
          {step === 4 && <>Vérifiez votre <span style={{ color: '#c8a94b', fontStyle: 'italic' }}>dossier</span></>}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '1rem' }}>
          {step === 3 && "Ces documents nous permettent de valider votre candidature. Vous pourrez aussi les envoyer par email après soumission."}
          {step === 4 && "Relisez les informations avant de soumettre votre candidature. Cliquez sur Retour pour corriger une section."}
        </p>
      </div>

      {/* Steps Content */}
      <div style={{ minHeight: '400px' }}>
        {step === 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div style={{ gridColumn: '1 / -1' }}><InputField label="Nom complet" keyName="nom_complet" placeholder="Ex: Bamba Diop" /></div>
            <InputField label="Date de naissance" keyName="date_naissance" type="date" />
            <InputField label="Nationalité" keyName="nationalite" />
            <InputField label="Pays de résidence" keyName="pays_residence" />
            <div style={{ gridColumn: '1 / -1' }}></div>
            <InputField label="Email" keyName="email" type="email" />
            <InputField label="WhatsApp" keyName="whatsapp" type="tel" />
          </div>
        )}

        {step === 1 && (
          <div>
            <InputField label="Dernier diplôme ou niveau d'étude" keyName="dernier_diplome" placeholder="Ex: Baccalauréat Scientifique" />
            
            <div style={{ marginTop: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ height: '1px', width: '20px', background: '#c8a94b' }}></div>
                <h4 style={{ color: '#c8a94b', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem', margin: 0 }}>Motivations & Compétences *</h4>
              </div>
              <textarea 
                value={formData.motivation} onChange={e => updateForm('motivation', e.target.value)}
                placeholder="Décrivez pourquoi vous souhaitez rejoindre Daara Taysiroul Hassir..."
                style={{ width: '100%', height: '150px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '1rem', fontSize: '1rem', outline: 'none', resize: 'vertical' }}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <CheckboxGroup label="Parcours ou cours principal visé" options={PARCOURS_OPTIONS} stateKey="parcours" />
            <CheckboxGroup label="Comment nous avez-vous connus ?" options={SOURCES_OPTIONS} stateKey="sources" />
          </div>
        )}

        {step === 3 && (
          <div>
            <FileCard title="Pièces d'identité" desc="CNI, passeport, extrait de naissance (PDF, JPG, PNG)" icon="📄" />
            <FileCard title="Diplômes & Relevés de notes" desc="Dernier diplôme ou relevé de notes (PDF, JPG, PNG)" icon="🎓" />
            
            <div style={{ background: 'rgba(200,169,75,0.05)', border: '1px solid rgba(200,169,75,0.2)', padding: '1.5rem', marginTop: '2rem' }}>
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
                <strong style={{ color: '#c8a94b' }}>Note :</strong> L'envoi de documents en ligne est désactivé pour le moment. L'équipe vous contactera par WhatsApp pour vous guider et recueillir vos pièces justificatives.
              </p>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            {/* Recap Accordion Style */}
            <div style={{ border: '1px solid rgba(255,255,255,0.1)', marginBottom: '2rem' }}>
              
              <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <h4 style={{ color: '#c8a94b', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Identité & Coordonnées</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '1rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                  <span>Nom complet</span><span style={{ color: 'white' }}>{formData.nom_complet || '-'}</span>
                  <span>Email</span><span style={{ color: 'white' }}>{formData.email || '-'}</span>
                  <span>WhatsApp</span><span style={{ color: 'white' }}>{formData.whatsapp || '-'}</span>
                  <span>Pays</span><span style={{ color: 'white' }}>{formData.pays_residence || '-'}</span>
                </div>
              </div>

              <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <h4 style={{ color: '#c8a94b', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Projet & Parcours</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '1rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                  <span>Diplôme</span><span style={{ color: 'white' }}>{formData.dernier_diplome || '-'}</span>
                  <span>Parcours visé</span><span style={{ color: 'white' }}>{formData.parcours.join(', ') || '-'}</span>
                </div>
              </div>

              <div style={{ padding: '1.5rem' }}>
                <h4 style={{ color: '#c8a94b', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Documents</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Pièce d'identité</span><span style={{ color: 'white' }}>Non fournie — envoyer par email</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Diplôme</span><span style={{ color: 'white' }}>Non fourni — envoyer par email</span></div>
                </div>
              </div>

            </div>

            {/* Consent */}
            <label style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem' }}>
              <input type="checkbox" checked={formData.consent} onChange={e => updateForm('consent', e.target.checked)} style={{ width: '20px', height: '20px', marginTop: '3px' }} />
              <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
                J'accepte que Daara Taysiroul Hassir traite mes données personnelles dans le cadre de ma candidature, conformément à sa <span style={{ color: '#c8a94b' }}>politique de confidentialité</span>.
              </span>
            </label>

            <div style={{ border: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem', marginTop: '1.5rem' }}>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
                <strong style={{ color: '#c8a94b' }}>Prochaines étapes :</strong> Après soumission, vous recevrez un email de confirmation dans les 5 minutes. Notre équipe vous contactera sur WhatsApp sous <strong>48-72h</strong>.
                <br/><br/><span style={{ opacity: 0.5 }}>بارك الله فيكم</span>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        {step > 0 ? (
          <button onClick={() => setStep(s => s - 1)} disabled={isSubmitting} style={{ padding: '1rem 2rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', cursor: 'pointer', transition: 'all 0.3s' }}>
            ← Retour
          </button>
        ) : <div></div>}

        {step < 4 ? (
          <button onClick={() => setStep(s => s + 1)} style={{ padding: '1rem 2rem', background: '#c8a94b', color: 'black', fontWeight: 'bold', border: 'none', cursor: 'pointer', letterSpacing: '0.1em' }}>
            {step === 3 ? 'VÉRIFIER MON DOSSIER →' : 'ÉTAPE SUIVANTE →'}
          </button>
        ) : (
          <button onClick={handleSubmit} disabled={!formData.consent || isSubmitting} style={{ padding: '1rem 2rem', background: '#c8a94b', color: 'black', fontWeight: 'bold', border: 'none', cursor: (!formData.consent || isSubmitting) ? 'not-allowed' : 'pointer', opacity: (!formData.consent || isSubmitting) ? 0.5 : 1, letterSpacing: '0.1em' }}>
            {isSubmitting ? 'ENVOI...' : 'SOUMETTRE MA CANDIDATURE ✦'}
          </button>
        )}
      </div>

    </div>
  );
}
