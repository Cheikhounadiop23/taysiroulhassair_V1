'use client';

import { useState } from 'react';
import { Upload, Check, ChevronRight, GraduationCap, Building, Bot, Brain } from 'lucide-react';

export default function InscriptionForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    parcours: '',
    prenom: '', nom: '', email: '', tel: '', date_naissance: '', lieu_naissance: '',
    niveau_etude: '', etablissement_precedent: '',
    logement: 'Non, externe',
    motivation: '',
    consent: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateForm = (key: string, value: any) => setFormData(prev => ({ ...prev, [key]: value }));

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.consent) {
      alert("Veuillez accepter la charte.");
      return;
    }
    setIsSubmitting(true);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
      const res = await fetch(`${API_URL}/pre-registrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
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

  const nextStep = () => setStep(s => Math.min(4, s + 1));
  const prevStep = () => setStep(s => Math.max(0, s - 1));

  if (isSuccess) {
    return (
      <div className="form-success active" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '4rem', background: 'rgba(255,255,255,0.02)', borderRadius: '2rem' }}>
        <div className="success-icon" style={{ color: 'var(--gold)', marginBottom: '1rem' }}><Check className="w-12 h-12" /></div>
        <h3 className="success-title" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Candidature reçue !</h3>
        <p className="success-desc" style={{ color: 'rgba(255,255,255,0.6)' }}>Votre dossier est en cours de traitement. Nous vous recontacterons par email.</p>
      </div>
    );
  }

  return (
    <div className="form-wrapper">
      {step === 0 && (
        <div className="form-step active">
          <div className="step-header">
            <div className="step-eyelet"><div className="step-eyelet-line"></div><span className="step-num">Étape 1 sur 5</span></div>
            <h1 className="step-title">Quel est votre <em>projet</em> ?</h1>
            <p className="step-desc">Choisissez le parcours qui correspond à votre ambition.</p>
          </div>
          <div className="parcours-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {[
              { id: 'daara', icon: Building, label: 'Daara Présentiel', tag: 'Hifz & Sciences' },
              { id: 'bts-web', icon: Bot, label: 'BTS Tech', tag: 'Dev Web' },
              { id: 'licence-hifz', icon: GraduationCap, label: 'Licence Hifz', tag: 'Double Cursus' },
              { id: 'master-ia', icon: Brain, label: 'Master IA', tag: 'Nouveau' }
            ].map(p => (
              <div key={p.id} onClick={() => updateForm('parcours', p.id)} style={{
                border: formData.parcours === p.id ? '2px solid var(--gold)' : '1px solid rgba(255,255,255,0.1)',
                padding: '2rem', borderRadius: '1.5rem', cursor: 'pointer', background: formData.parcours === p.id ? 'rgba(201,168,76,0.1)' : 'rgba(0,0,0,0.3)',
                transition: 'all 0.3s'
              }}>
                <p.icon className="w-8 h-8" style={{ color: 'var(--gold)', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem' }}>{p.label}</h3>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '0.5rem' }}>{p.tag}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="form-step active">
          <h2 className="step-title" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-cormorant)', marginBottom: '2rem' }}>Identité & Coordonnées</h2>
          <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="fg"><label>Prénom *</label><input type="text" value={formData.prenom} onChange={e => updateForm('prenom', e.target.value)} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', color: 'white' }} /></div>
            <div className="fg"><label>Nom *</label><input type="text" value={formData.nom} onChange={e => updateForm('nom', e.target.value)} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', color: 'white' }} /></div>
            <div className="fg"><label>Email *</label><input type="email" value={formData.email} onChange={e => updateForm('email', e.target.value)} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', color: 'white' }} /></div>
            <div className="fg"><label>Téléphone *</label><input type="tel" value={formData.tel} onChange={e => updateForm('tel', e.target.value)} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', color: 'white' }} /></div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="form-step active">
          <h2 className="step-title" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-cormorant)', marginBottom: '2rem' }}>Parcours académique</h2>
          <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="fg"><label>Niveau d'étude</label><input type="text" value={formData.niveau_etude} onChange={e => updateForm('niveau_etude', e.target.value)} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', color: 'white' }} /></div>
            <div className="fg"><label>Dernier établissement</label><input type="text" value={formData.etablissement_precedent} onChange={e => updateForm('etablissement_precedent', e.target.value)} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', color: 'white' }} /></div>
            <div className="fg" style={{ gridColumn: '1 / -1' }}><label>Motivation</label><textarea rows={4} value={formData.motivation} onChange={e => updateForm('motivation', e.target.value)} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', color: 'white' }}></textarea></div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="form-step active">
          <h2 className="step-title" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-cormorant)', marginBottom: '2rem' }}>Documents justificatifs</h2>
          <div style={{ padding: '3rem', border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '1rem', textAlign: 'center' }}>
            <Upload className="w-8 h-8" style={{ color: 'var(--gold)', margin: '0 auto 1rem' }} />
            <p>Glissez et déposez votre CV et lettre de motivation ici (Optionnel pour l'instant).</p>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="form-step active">
          <h2 className="step-title" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-cormorant)', marginBottom: '2rem' }}>Récapitulatif & Envoi</h2>
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '1rem', marginBottom: '2rem' }}>
            <p style={{ marginBottom: '1rem' }}><strong>Candidat :</strong> {formData.prenom} {formData.nom}</p>
            <p style={{ marginBottom: '1rem' }}><strong>Email :</strong> {formData.email}</p>
            <p><strong>Parcours :</strong> {formData.parcours}</p>
          </div>
          <label style={{ display: 'flex', gap: '1rem', alignItems: 'center', cursor: 'pointer' }}>
            <input type="checkbox" checked={formData.consent} onChange={e => updateForm('consent', e.target.checked)} style={{ width: '20px', height: '20px', accentColor: 'var(--gold)' }} />
            <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>Je certifie l'exactitude de ces informations.</span>
          </label>
        </div>
      )}

      <div className="form-nav" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <button onClick={prevStep} disabled={step === 0 || isSubmitting} style={{ padding: '1rem 2rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', borderRadius: '2rem', cursor: step === 0 ? 'not-allowed' : 'pointer', opacity: step === 0 ? 0.5 : 1 }}>Précédent</button>
        {step < 4 ? (
          <button onClick={nextStep} style={{ padding: '1rem 2rem', background: 'var(--gold)', color: 'black', fontWeight: 'bold', borderRadius: '2rem', border: 'none', cursor: 'pointer' }}>Suivant</button>
        ) : (
          <button onClick={handleSubmit} disabled={!formData.consent || isSubmitting} style={{ padding: '1rem 2rem', background: 'var(--gold)', color: 'black', fontWeight: 'bold', borderRadius: '2rem', border: 'none', cursor: (!formData.consent || isSubmitting) ? 'not-allowed' : 'pointer', opacity: (!formData.consent || isSubmitting) ? 0.5 : 1 }}>{isSubmitting ? 'Envoi...' : 'Soumettre ma candidature'}</button>
        )}
      </div>
    </div>
  );
}
