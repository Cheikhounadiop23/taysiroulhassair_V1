'use client';

import { useRef, useState } from 'react';
import { createIdempotencyKey } from '@/lib/idempotency';

const PROJECT_TYPES = [
  {
    id: 'daara',
    icon: '🕌',
    title: 'Daara Taysiroul Hassir',
    desc: 'Formation présentielle — Hifz, Sciences islamiques & Informatique sur campus',
    tags: ['PRÉSENTIEL', '3–5 ANS', '8 CAMPUS'],
    color: '#c8a94b'
  },
  {
    id: 'elearning',
    icon: '💻',
    title: 'E-Learning Taysiroul Hassir',
    desc: 'Apprenez à votre rythme, depuis n\'importe où — 320+ cours en ligne avec certificat',
    tags: ['EN LIGNE', 'FLEXIBLE', '18 PAYS'],
    color: '#4ade80'
  },
  {
    id: 'associatif',
    icon: '🤝',
    title: 'Vie Associative',
    desc: 'Rejoignez l\'une de nos 6 associations étudiantes — tech, Coran, sport, arts, débat, solidarité',
    tags: ['ÉTUDIANT DAN', '6 CLUBS', '480 MEMBRES'],
    color: '#60a5fa'
  },
  {
    id: 'partenariat',
    icon: '🏛️',
    title: 'Partenariat / Institution',
    desc: 'Vous représentez une école, mosquée, entreprise ou ONG souhaitant collaborer',
    tags: ['INSTITUTION', 'SUR MESURE'],
    color: '#a78bfa'
  }
];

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
  const [step, setStep] = useState(0); // 0 (projet) to 5 (recap)
  const [formData, setFormData] = useState({
    type_projet: '',
    nom_complet: '', date_naissance: '', nationalite: '', pays_residence: '', email: '', whatsapp: '',
    dernier_diplome: '', motivation: '',
    parcours: [] as string[], sources: [] as string[],
    docs: { cni: false, diplome: false, photo: false },
    consent: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const submissionKey = useRef<string | null>(null);
  const submissionInProgress = useRef(false);

  const updateForm = (key: string, value: any) => setFormData(prev => ({ ...prev, [key]: value }));

  const toggleArray = (key: 'parcours' | 'sources', value: string) => {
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
    try {
      const idempotencyKey = submissionKey.current ?? createIdempotencyKey();
      submissionKey.current = idempotencyKey;
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      if (!API_URL) throw new Error('API URL not configured');
      const res = await fetch(`${API_URL}/pre-registrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey },
        body: JSON.stringify({
          sourcePage: "inscription_v2",
          fullName: formData.nom_complet,
          email: formData.email,
          telephone: formData.whatsapp,
          programme: `[${formData.type_projet}] ` + formData.parcours.join(', '),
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
        alert("Erreur lors de l'inscription.");
      }
    } catch (err) {
      alert("Erreur de connexion au serveur.");
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  };

  const InputField = ({ label, keyName, type = 'text', placeholder = '' }: any) => (
    <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
      <label style={{ display: 'block', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</label>
      <input type={type} placeholder={placeholder} value={(formData as any)[keyName]} onChange={e => updateForm(keyName, e.target.value)}
        className="w-full bg-transparent border-b border-white/10 text-white py-2 text-lg outline-none transition-colors focus:border-[#c8a94b] placeholder:text-white/20"
      />
      <div className="absolute right-0 top-8 text-white/20">❔</div>
    </div>
  );

  const CheckboxGroup = ({ label, options, stateKey }: any) => (
    <div style={{ marginBottom: '3rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ height: '1px', width: '30px', background: '#c8a94b' }}></div>
        <h4 style={{ color: '#c8a94b', textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.85rem', margin: 0 }}>{label}</h4>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((opt: string) => {
          const checked = formData[stateKey as 'parcours'|'sources'].includes(opt);
          return (
            <label key={opt} className={`flex items-center gap-4 p-4 border transition-all cursor-pointer ${checked ? 'border-[#c8a94b] bg-[#c8a94b]/5' : 'border-white/5 bg-white/[0.02] hover:border-white/20'}`}>
              <div className={`w-5 h-5 border flex items-center justify-center ${checked ? 'border-[#c8a94b]' : 'border-white/20'}`}>
                {checked && <div className="w-3 h-3 bg-[#c8a94b]"></div>}
              </div>
              <span className={`text-sm ${checked ? 'text-white' : 'text-white/60'}`}>{opt}</span>
            </label>
          );
        })}
      </div>
    </div>
  );

  const FileCard = ({ title, desc, icon }: any) => (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ height: '1px', width: '30px', background: '#c8a94b' }}></div>
        <h4 style={{ color: '#c8a94b', textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.85rem', margin: 0 }}>{title}</h4>
      </div>
      <div className="border border-dashed border-white/15 p-12 text-center bg-white/[0.01]">
        <div className="text-4xl mb-4 opacity-80">{icon}</div>
        <p className="text-white mb-2">{title}</p>
        <p className="text-white/40 text-xs">PDF, JPG, PNG — max 5 Mo</p>
      </div>
    </div>
  );

  if (isSuccess) return (
    <div className="text-center max-w-lg mx-auto py-20">
      <h2 className="font-[family-name:var(--font-cormorant)] text-4xl text-[#c8a94b] mb-4">Candidature reçue !</h2>
      <p className="text-white/70 leading-relaxed">Votre dossier a été transmis avec succès. Notre équipe vous contactera sur WhatsApp sous 48 à 72 heures.</p>
    </div>
  );

  return (
    <div className="w-full font-[family-name:var(--font-jost)] text-white">
      
      {/* ─── ETAPE 0 : SÉLECTION DU PROJET ─── */}
      {step === 0 && (
        <div className="animate-fade-up">
          <div className="text-center mb-16">
            <h2 className="font-[family-name:var(--font-cormorant)] text-5xl md:text-6xl text-white font-light mb-6">
              Quel est votre <span className="text-[#c8a94b] italic">projet</span> ?
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
              Choisissez le parcours qui correspond à votre ambition. Votre formulaire sera adapté en conséquence — précis, sans questions inutiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECT_TYPES.map(p => {
              const isSelected = formData.type_projet === p.id;
              return (
                <div 
                  key={p.id}
                  onClick={() => handleProjectSelect(p.id)}
                  className={`relative p-8 border cursor-pointer transition-all duration-300 group ${isSelected ? 'bg-white/5 border-white/20' : 'bg-[#0f1c12] border-white/5 hover:border-white/20 hover:bg-[#132016]'}`}
                >
                  <div className="absolute top-6 right-6 w-5 h-5 rounded-full border border-white/20 flex items-center justify-center">
                    {isSelected && <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }}></div>}
                  </div>
                  
                  <div className="text-4xl mb-6">{p.icon}</div>
                  <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold mb-3">{p.title}</h3>
                  <p className="text-white/50 text-sm mb-8 leading-relaxed min-h-[40px]">{p.desc}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(tag => (
                      <span key={tag} className="text-[10px] tracking-widest px-3 py-1 border uppercase" style={{ color: p.color, borderColor: `${p.color}40` }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─── ÉTAPES 1 À 5 : LE FORMULAIRE ─── */}
      {step > 0 && (
        <div className="max-w-2xl mx-auto animate-fade-up">
          {/* Header des étapes */}
          <div className="mb-12">
            <p className="text-[#c8a94b] uppercase tracking-widest text-xs flex items-center gap-4 mb-4">
              <span className="w-8 h-px bg-[#c8a94b]"></span>
              Étape {step} sur 5
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl text-white font-light m-0">
              {step === 1 && <>Votre <span className="text-[#c8a94b] italic">identité</span></>}
              {step === 2 && <>Votre <span className="text-[#c8a94b] italic">projet</span></>}
              {step === 3 && <>Vos <span className="text-[#c8a94b] italic">parcours</span></>}
              {step === 4 && <>Vos <span className="text-[#c8a94b] italic">documents</span></>}
              {step === 5 && <>Vérifiez votre <span className="text-[#c8a94b] italic">dossier</span></>}
            </h2>
            <p className="text-white/50 mt-4 text-sm leading-relaxed">
              {step === 4 && "Ces documents nous permettent de valider votre candidature. Tous les formats sont acceptés. Vous pourrez aussi les envoyer par email après soumission."}
              {step === 5 && "Relisez les informations avant de soumettre votre candidature. Cliquez sur « Retour » pour corriger une section."}
            </p>
          </div>

          <div className="min-h-[400px]">
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div className="col-span-full"><InputField label="Nom complet" keyName="nom_complet" placeholder="Ex: Bamba Diop" /></div>
                <InputField label="Date de naissance" keyName="date_naissance" type="date" />
                <InputField label="Nationalité" keyName="nationalite" />
                <InputField label="Pays de résidence" keyName="pays_residence" />
                <div className="col-span-full"></div>
                <InputField label="Email" keyName="email" type="email" />
                <InputField label="WhatsApp" keyName="whatsapp" type="tel" />
              </div>
            )}

            {step === 2 && (
              <div>
                <InputField label="Dernier diplôme ou niveau d'étude" keyName="dernier_diplome" placeholder="Ex: Baccalauréat Scientifique" />
                
                <div className="mt-12">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-px w-8 bg-[#c8a94b]"></div>
                    <h4 className="text-[#c8a94b] uppercase tracking-widest text-xs m-0">Parlez-nous de votre projet et motivations *</h4>
                  </div>
                  <textarea 
                    value={formData.motivation} onChange={e => updateForm('motivation', e.target.value)}
                    placeholder="Décrivez pourquoi vous souhaitez rejoindre Daara Taysiroul Hassir, votre projet de vie, vos compétences actuelles..."
                    className="w-full min-h-[200px] bg-transparent border border-white/20 text-white p-5 text-base outline-none resize-y focus:border-[#c8a94b] transition-colors placeholder:text-white/20"
                  />
                  <p className="text-white/40 text-xs mt-2">Minimum 80 mots. Soyez précis et sincère — nous lisons chaque candidature.</p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <CheckboxGroup label="Parcours ou cours principal visé" options={PARCOURS_OPTIONS} stateKey="parcours" />
                <CheckboxGroup label="Comment nous avez-vous connus ?" options={SOURCES_OPTIONS} stateKey="sources" />
              </div>
            )}

            {step === 4 && (
              <div>
                <FileCard title="Pièces d'identité" icon="📄" />
                <FileCard title="Diplômes & Relevés de notes" icon="🎓" />
                <FileCard title="Attestation Coranique (Optionnel)" icon="📖" />
                
                <div className="bg-[#c8a94b]/5 border border-[#c8a94b]/20 p-6 mt-10">
                  <p className="m-0 text-white/70 text-sm leading-relaxed">
                    <strong className="text-[#c8a94b] font-normal">Note :</strong> Ces documents sont optionnels à cette étape. Si vous ne les avez pas sous la main, passez à l'étape suivante — notre équipe vous contactera par WhatsApp pour vous guider.
                  </p>
                </div>
              </div>
            )}

            {step === 5 && (
              <div>
                <div className="border border-white/10 mb-8">
                  <div className="p-6 border-b border-white/10">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-[#c8a94b] uppercase tracking-[0.2em] text-[10px]">Identité & Coordonnées</h4>
                      <button onClick={() => setStep(1)} className="text-white/40 text-xs uppercase hover:text-white transition-colors">— Modifier</button>
                    </div>
                    <div className="grid grid-cols-[150px_1fr] gap-4 text-white/60 text-sm">
                      <span>Nom complet</span><span className="text-white">❓ {formData.nom_complet || '-'}</span>
                      <span>Email</span><span className="text-white">❓ {formData.email || '-'}</span>
                      <span>WhatsApp</span><span className="text-white">❓ {formData.whatsapp || '-'}</span>
                      <span>Nationalité</span><span className="text-white">❓ {formData.nationalite || '-'}</span>
                    </div>
                  </div>

                  <div className="p-6 border-b border-white/10">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-[#c8a94b] uppercase tracking-[0.2em] text-[10px]">Projet & Niveau</h4>
                      <button onClick={() => setStep(2)} className="text-white/40 text-xs uppercase hover:text-white transition-colors">— Modifier</button>
                    </div>
                    <div className="grid grid-cols-[150px_1fr] gap-4 text-white/60 text-sm">
                      <span>Dernier diplôme</span><span className="text-white">❓ {formData.dernier_diplome || '-'}</span>
                      <span>Motivation</span><span className="text-white">❓ {formData.motivation ? 'Renseignée' : '-'}</span>
                    </div>
                  </div>

                  <div className="p-6 border-b border-white/10">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-[#c8a94b] uppercase tracking-[0.2em] text-[10px]">Parcours choisi</h4>
                      <button onClick={() => setStep(3)} className="text-white/40 text-xs uppercase hover:text-white transition-colors">— Modifier</button>
                    </div>
                    <div className="grid grid-cols-[150px_1fr] gap-4 text-white/60 text-sm">
                      <span>Type</span><span className="text-white">❓ {formData.type_projet || '-'}</span>
                      <span>Spécialités</span><span className="text-white">❓ {formData.parcours.join(', ') || '-'}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-[#c8a94b] uppercase tracking-[0.2em] text-[10px]">Documents</h4>
                      <button onClick={() => setStep(4)} className="text-white/40 text-xs uppercase hover:text-white transition-colors">— Modifier</button>
                    </div>
                    <div className="flex flex-col gap-3 text-white/60 text-sm">
                      <div className="flex justify-between"><span>Pièce d'identité</span><span className="text-white flex items-center gap-2">Non fournie <span>❓</span> envoyer par email</span></div>
                      <div className="flex justify-between"><span>Diplôme</span><span className="text-white flex items-center gap-2">Non fourni <span>❓</span> envoyer par email</span></div>
                      <div className="flex justify-between"><span>Photo</span><span className="text-white flex items-center gap-2">Non fournie <span>❓</span> envoyer par email</span></div>
                    </div>
                  </div>
                </div>

                <label className="flex gap-4 items-start cursor-pointer border border-white/10 p-6">
                  <input type="checkbox" checked={formData.consent} onChange={e => updateForm('consent', e.target.checked)} className="w-5 h-5 mt-1 accent-[#c8a94b] bg-transparent" />
                  <span className="text-sm text-white/70 leading-relaxed">
                    J'accepte que Daara Taysiroul Hassir traite mes données personnelles dans le cadre de ma candidature, conformément à sa <span className="text-[#c8a94b]">politique de confidentialité</span>. Mes données ne seront jamais partagées avec des tiers sans mon consentement explicite.
                  </span>
                </label>

                <div className="border border-white/10 p-6 mt-6">
                  <p className="m-0 text-sm text-white/70 leading-relaxed">
                    <strong className="text-[#c8a94b] font-normal">Prochaines étapes :</strong> Après soumission, vous recevrez un email de confirmation dans les 5 minutes. Notre équipe vous contactera sur WhatsApp sous <strong>48-72h</strong> pour vous informer de la suite.
                    <br/><br/><span className="font-[family-name:var(--font-amiri)] text-lg opacity-50">بارك الله فيكم</span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Footer */}
          <div className="flex justify-between items-center mt-12 pt-8 border-t border-white/10">
            <button onClick={() => setStep(s => s - 1)} disabled={isSubmitting} className="px-8 py-4 bg-transparent border border-white/20 text-white text-sm tracking-widest uppercase hover:bg-white/5 transition-all">
              ← Retour
            </button>

            {step < 5 ? (
              <button onClick={() => setStep(s => s + 1)} className="px-8 py-4 bg-[#c8a94b] text-[#060c08] font-bold text-sm tracking-widest uppercase hover:bg-[#e6c97a] transition-all">
                {step === 4 ? 'VÉRIFIER MON DOSSIER →' : 'ÉTAPE SUIVANTE →'}
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={!formData.consent || isSubmitting} className={`px-8 py-4 bg-[#c8a94b] text-[#060c08] font-bold text-sm tracking-widest uppercase transition-all ${(!formData.consent || isSubmitting) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#e6c97a] cursor-pointer'}`}>
                {isSubmitting ? 'ENVOI...' : 'SOUMETTRE MA CANDIDATURE ✦'}
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
