'use client';
import { useState } from 'react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Quelles sont les conditions d'admission au Primaire Accéléré ?",
      answer: "L'admission au Primaire Accéléré est réservée aux enfants ayant déjà mémorisé intégralement le Saint Coran (Hifz). Un test d'évaluation de la mémorisation et de la maîtrise (Tajwid) est organisé lors des entretiens d'admission."
    },
    {
      question: "Acceptez-vous les élèves venant de l'étranger ?",
      answer: "Oui, nous accueillons des étudiants de la sous-région et de la diaspora. Nous offrons d'ailleurs des facilités d'hébergement dans certains de nos campus pour les étudiants internationaux majeurs, ou via des familles d'accueil pour les mineurs."
    },
    {
      question: "Comment se déroule la formation en Intelligence Artificielle et Éthique Islamique ?",
      answer: "Cette spécialisation, intégrée dans notre Section Majaliss Avancée, combine l'étude de la Data Science, du Machine Learning et une analyse profonde de la jurisprudence islamique (Fiqh) appliquée aux nouvelles technologies."
    },
    {
      question: "Y a-t-il des bourses d'études disponibles ?",
      answer: "Absolument. Daara Taysiroul Hassir dispose d'un fonds de dotation (Waqf) permettant de couvrir jusqu'à 100% des frais de scolarité pour les étudiants méritants issus de milieux modestes. La demande doit être déposée lors de la pré-inscription."
    },
    {
      question: "Quelles sont les langues d'enseignement ?",
      answer: "L'enseignement est dispensé principalement en Français et en Arabe. Certaines filières techniques (informatique) intègrent également l'Anglais de manière intensive pour préparer nos étudiants au marché international."
    }
  ];

  return (
    <main>
      <div className="geo-bg"></div>
      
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
