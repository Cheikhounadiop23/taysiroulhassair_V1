// Formulaire de contact. Regroupe le contexte, les coordonnées et le message, vérifie l’accord puis déclenche le POST JSON.

'use client';

import { useRef, useState } from 'react';
import { Check, GraduationCap, Users, Award, Handshake, Newspaper, MessageCircle, ClipboardList, BookOpen, Landmark, Coins, Monitor, Bot, Moon, Map as MapIcon, HelpCircle, Sparkles } from 'lucide-react';
import { createIdempotencyKey } from '@/lib/idempotency';

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    profile: '', prenom: '', nom: '', email: '', tel: '', ville: '', source: '',
    sujet: '', objet: '', message: '', urgence: 'Pas urgente — je me renseigne', contact_pref: 'Email',
    prog: '', campus: '', rentree: '', niveau: '', internat: 'À déterminer',
    consent: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  // Retient l’UUID de la tentative logique entre les rendus et les reprises décidées par le formulaire.
  const submissionKey = useRef<string | null>(null);
  const submissionInProgress = useRef(false);

  const updateForm = <K extends keyof typeof formData>(key: K, value: (typeof formData)[K]) => setFormData(prev => ({ ...prev, [key]: value }));

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (submissionInProgress.current) return;
    if (!formData.consent) {
      alert("Veuillez accepter les conditions.");
      return;
    }
    submissionInProgress.current = true;
    setIsSubmitting(true);
    try {
      const idempotencyKey = submissionKey.current ?? createIdempotencyKey();
      submissionKey.current = idempotencyKey;
      // Adresse d’API fournie au build. Cette valeur publique est visible dans le client.
      const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');
      if (!API_URL) throw new Error('API URL not configured');

      // Envoie les données HTTP préparées ci-dessus. Le statut distingue le succès de transport des erreurs métier et des refus.
      const res = await fetch(`${API_URL}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        submissionKey.current = null;
        setIsSuccess(true);
      } else {
        if (res.status === 409 || res.status === 422) submissionKey.current = null;
        alert("Erreur lors de l'envoi.");
      }
    } catch {
      alert("Erreur de connexion au serveur.");
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  };

  const nextStep = () => setStep(s => Math.min(4, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  if (isSuccess) {
    return (
      <div className="form-success active" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '4rem', background: 'rgba(255,255,255,0.02)', borderRadius: '2rem' }}>
        <div className="success-icon" style={{ color: 'var(--gold)', marginBottom: '1rem' }}><Sparkles className="w-12 h-12" /></div>
        <span className="success-ar" style={{ fontFamily: 'var(--font-amiri)', fontSize: '2rem', marginBottom: '1rem' }}>جَزَاكُمُ اللَّهُ خَيرًا</span>
        <h3 className="success-title" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Message envoyé avec succès !</h3>
        <p className="success-desc" style={{ color: 'rgba(255,255,255,0.6)' }}>Que Dieu vous bénisse. Votre message a bien été reçu. Votre demande sera examinée. Aucun délai de réponse fixe n’est annoncé.</p>
      </div>
    );
  }

  return (
    <div className="form-layout">
      {/* Sidebar */}
      <div className="form-steps-sidebar">
        <div className="form-sidebar-top">
          <span className="form-sidebar-ar">تَوَاصَل مَعَنَا</span>
          <span className="form-sidebar-fr">Formulaire de contact</span>
        </div>
        <div className="step-nav">
          {[1, 2, 3, 4].map(s => (
            <button key={s} className={`step-btn ${step === s ? 'active' : ''} ${step > s ? 'completed' : ''}`} onClick={() => setStep(s)}>
              <div className="step-circle"><span className="step-num">{s}</span><span className="step-check"><Check className="w-5 h-5" /></span></div>
              <div>
                <span className="step-label">
                  {s === 1 && "Vous identifier"}
                  {s === 2 && "Votre demande"}
                  {s === 3 && "Programme souhaité"}
                  {s === 4 && "Confirmer & envoyer"}
                </span>
              </div>
            </button>
          ))}
        </div>
        <div className="form-sidebar-bottom">
          <div className="form-progress-label">Progression</div>
          <div className="form-progress-bar"><div className="form-progress-fill" style={{ width: `${(step / 4) * 100}%`, background: 'var(--gold)' }}></div></div>
          <div className="form-progress-pct">{Math.round((step / 4) * 100)}%</div>
        </div>
      </div>

      {/* Panels */}
      <div className="form-panel-wrap">
        
        {step === 1 && (
          <div className="form-panel active">
            <h3 className="form-panel-title">Dites-nous qui vous êtes</h3>
            <div className="choice-grid cols-3" style={{ marginBottom: '2rem' }}>
              {[
                { id: 'etudiant', icon: GraduationCap, label: 'Futur étudiant' },
                { id: 'parent', icon: Users, label: 'Parent / Tuteur' },
                { id: 'alumni', icon: Award, label: 'Alumni' },
                { id: 'partenaire', icon: Handshake, label: 'Partenaire' },
                { id: 'presse', icon: Newspaper, label: 'Presse / Chercheur' },
                { id: 'autre', icon: MessageCircle, label: 'Autre' }
              ].map(c => (
                <div key={c.id} className={`choice-item ${formData.profile === c.id ? 'selected' : ''}`} onClick={() => updateForm('profile', c.id)}>
                  <span className="choice-icon"><c.icon className="w-5 h-5" /></span>
                  <div className="choice-label"><strong>{c.label}</strong></div>
                </div>
              ))}
            </div>
            <div className="frow cols-2">
              <div className="fg"><label>Prénom *</label><input type="text" value={formData.prenom} onChange={e => updateForm('prenom', e.target.value)} placeholder="Mamadou" /></div>
              <div className="fg"><label>Nom *</label><input type="text" value={formData.nom} onChange={e => updateForm('nom', e.target.value)} placeholder="Diallo" /></div>
            </div>
            <div className="frow cols-2">
              <div className="fg"><label>Email *</label><input type="email" value={formData.email} onChange={e => updateForm('email', e.target.value)} placeholder="mamadou@example.com" /></div>
              <div className="fg"><label>Téléphone</label><input type="tel" value={formData.tel} onChange={e => updateForm('tel', e.target.value)} placeholder="+221 77 000 00 00" /></div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="form-panel active">
            <h3 className="form-panel-title">Quel est l'objet de votre message ?</h3>
            <div className="choice-grid" style={{ marginBottom: '2rem' }}>
              {[
                { id: 'inscription', icon: ClipboardList, label: 'Inscription' },
                { id: 'programmes', icon: BookOpen, label: 'Programmes' },
                { id: 'campus', icon: Landmark, label: 'Campus & Internat' },
                { id: 'bourses', icon: Coins, label: 'Bourses' },
                { id: 'partenariat', icon: Handshake, label: 'Partenariat' },
                { id: 'autre', icon: MessageCircle, label: 'Autre' }
              ].map(c => (
                <div key={c.id} className={`choice-item ${formData.sujet === c.id ? 'selected' : ''}`} onClick={() => updateForm('sujet', c.id)}>
                  <span className="choice-icon"><c.icon className="w-5 h-5" /></span>
                  <div className="choice-label"><strong>{c.label}</strong></div>
                </div>
              ))}
            </div>
            <div className="frow"><div className="fg"><label>Objet *</label><input type="text" value={formData.objet} onChange={e => updateForm('objet', e.target.value)} placeholder="Ex. Renseignements sur la préinscription" /></div></div>
            <div className="frow"><div className="fg"><label>Message *</label><textarea rows={5} value={formData.message} onChange={e => updateForm('message', e.target.value)} placeholder="Votre message..."></textarea></div></div>
          </div>
        )}

        {step === 3 && (
          <div className="form-panel active">
            <h3 className="form-panel-title">Programme souhaité (Optionnel)</h3>
            <div className="choice-grid" style={{ marginBottom: '2rem' }}>
              {[
                { id: 'hifz', icon: BookOpen, label: 'Licence Hifz' },
                { id: 'bts', icon: Monitor, label: 'BTS Tech' },
                { id: 'master', icon: Bot, label: 'Master IA' },
                { id: 'islam', icon: Moon, label: 'Licence Islamique' },
                { id: 'geo', icon: MapIcon, label: 'Licence Géo' },
                { id: 'incertain', icon: HelpCircle, label: 'Incertain' }
              ].map(c => (
                <div key={c.id} className={`choice-item ${formData.prog === c.id ? 'selected' : ''}`} onClick={() => updateForm('prog', c.id)}>
                  <span className="choice-icon"><c.icon className="w-5 h-5" /></span>
                  <div className="choice-label"><strong>{c.label}</strong></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="form-panel active">
            <h3 className="form-panel-title">Vérifier & envoyer</h3>
            <div className="recap-grid" style={{ marginBottom: '2rem' }}>
              <div className="recap-item"><div className="recap-label">Nom</div><div className="recap-value">{formData.prenom} {formData.nom}</div></div>
              <div className="recap-item"><div className="recap-label">Email</div><div className="recap-value">{formData.email}</div></div>
              <div className="recap-item"><div className="recap-label">Objet</div><div className="recap-value">{formData.objet}</div></div>
            </div>
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'flex', gap: '1rem', alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={formData.consent} onChange={e => updateForm('consent', e.target.checked)} style={{ width: '20px', height: '20px', accentColor: 'var(--gold)' }} />
                <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>J'accepte que mes informations soient utilisées pour me recontacter.</span>
              </label>
            </div>
          </div>
        )}

        {/* Footer nav */}
        <div className="form-panel-footer">
          <button className="btn-prev" onClick={prevStep} disabled={step === 1 || isSubmitting}>← Précédent</button>
          <span className="form-step-indicator">Étape {step} / 4</span>
          {step < 4 ? (
            <button className="btn-next" onClick={nextStep}>Suivant →</button>
          ) : (
            <button className="btn-gold" onClick={handleSubmit} disabled={isSubmitting || !formData.consent}>
              {isSubmitting ? 'Envoi...' : 'Envoyer le message'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
