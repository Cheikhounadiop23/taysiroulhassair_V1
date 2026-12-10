// Questions fréquentes sur le site et les démarches. L’état de l’index détermine quelle réponse de la liste locale est développée.

'use client';
import { useState } from 'react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Collection éditoriale locale, parcourue au rendu pour produire des éléments ayant la même structure.
  const faqs = [
    { question: "Quelles sont les sections proposées ?", answer: "Le Daara propose quatre sections distinctes : Section Coranique, Section Majaliss, Primaire accéléré et Primaire normal. Le Primaire accéléré dure trois ans et le Primaire normal six ans ; leurs programmes sont différents." },
    { question: "Quelle est la différence entre préinscription et candidature ?", answer: "La préinscription est un premier contact sans dépôt de pièces. La candidature permet de transmettre un dossier avec des pièces jointes. Si les pièces à fournir ne vous ont pas été précisées, commencez par une préinscription. Aucun de ces envois ne vaut admission définitive." },
    { question: "Que se passe-t-il après une préinscription ?", answer: "Le Daara vous appellera pour expliquer les étapes suivantes. Aucun délai fixe de rappel n’est annoncé. L’inscription définitive se fait sur place." },
    { question: "Quelles sont les conditions d’admission et les pièces à fournir ?", answer: "Ces informations restent à confirmer auprès du Daara pour chaque section. Aucune pièce n’est demandée dans le formulaire de préinscription." },
    { question: "Quels sont les frais et les possibilités de bourse ?", answer: "Les frais et les éventuelles aides ne sont pas confirmés. Demandez ces informations au Daara avant d’engager votre démarche." },
    { question: "Où se trouve le Daara ?", answer: "Daara Taysiroul Hassir se situe à Touba, au Sénégal. L’adresse précise, les coordonnées et les modalités d’accueil restent à confirmer avant votre déplacement." }
  ];

  return (
    <main>
      <div className="geo-bg"></div>
      
      {/* Affiche les questions fréquentes. Chaque bouton associe son index à l’état de l’accordéon pour développer la réponse correspondante. */}
      <section className="sec" style={{ paddingTop: '160px', paddingBottom: '80px' }}>
        <div className="inner" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <div className="eyelet" style={{ justifyContent: 'center' }}>
                <div className="el-l"></div><span className="el-t">Assistance</span><div className="el-l"></div>
              </div>
              <h1 className="s-title">Foire Aux <em>Questions</em></h1>
              <p className="s-desc" style={{ marginTop: '1.5rem' }}>Retrouvez les réponses aux questions les plus fréquemment posées sur nos admissions, nos cursus et la vie étudiante à Daara Taysiroul Hassir.</p>
            </div>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, idx) => (
              <Reveal key={idx} delayClass={`reveal-delay-${(idx % 4) + 1}`}>
                <div 
                  style={{ 
                    background: openIndex === idx ? 'rgba(255, 255, 255, 0.05)' : 'rgba(10, 10, 10, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '2rem',
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                  }}
                >
                  <button 
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '1.5rem 2rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--fg)',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-jost)',
                      fontSize: '1.1rem',
                      fontWeight: 500
                    }}
                  >
                    <span style={{ paddingRight: '2rem' }}>{faq.question}</span>
                    <span style={{ 
                      fontSize: '1.5rem', 
                      color: openIndex === idx ? 'var(--gold)' : 'rgba(255,255,255,0.5)',
                      transform: openIndex === idx ? 'rotate(45deg)' : 'rotate(0deg)',
                      transition: 'all 0.4s ease'
                    }}>
                      +
                    </span>
                  </button>
                  <div 
                    style={{
                      maxHeight: openIndex === idx ? '500px' : '0',
                      opacity: openIndex === idx ? 1 : 0,
                      padding: openIndex === idx ? '0 2rem 1.5rem 2rem' : '0 2rem',
                      overflow: 'hidden',
                      transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                      color: 'rgba(255, 255, 255, 0.7)',
                      lineHeight: 1.6
                    }}
                  >
                    <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delayClass="reveal-delay-4">
            <div style={{
              marginTop: '5rem',
              textAlign: 'center',
              padding: '3rem',
              background: 'linear-gradient(135deg, rgba(201, 168, 76, 0.1) 0%, transparent 100%)',
              border: '1px solid rgba(201, 168, 76, 0.2)',
              borderRadius: '3rem'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-cormorant)', fontWeight: 700, marginBottom: '1rem' }}>Vous ne trouvez pas votre réponse ?</h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem auto' }}>Notre équipe pédagogique est à votre disposition pour répondre à toutes vos interrogations spécifiques.</p>
              <Link href="/contact" className="btn-gold">
                Nous contacter
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
