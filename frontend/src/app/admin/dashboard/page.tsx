'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const session = localStorage.getItem('taysir_session');
    if (!session) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('taysir_session');
    router.push('/admin/login');
  };

  if (!isAuthenticated) return null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--fg)', display: 'flex', fontFamily: 'var(--font-jost)' }}>
      {/* Sidebar */}
      <aside style={{
        width: '280px',
        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
        background: 'rgba(0, 0, 0, 0.5)',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
      }} className="hidden md:flex">
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold)' }}>
            Daara Admin
          </h2>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <a href="#" style={{ 
            padding: '1rem 1.25rem', 
            background: 'rgba(201, 168, 76, 0.1)', 
            border: '1px solid rgba(201, 168, 76, 0.2)',
            color: 'var(--gold)',
            borderRadius: '1rem', 
            fontWeight: 600,
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <span style={{ fontSize: '1.2rem' }}>📊</span> Tableau de bord
          </a>
          <a href="#" style={{ padding: '1rem 1.25rem', color: 'rgba(255,255,255,0.6)', borderRadius: '1rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem' }} className="hover:bg-white/5 transition-colors">
            <span style={{ fontSize: '1.2rem', opacity: 0.5 }}>📝</span> Candidatures
          </a>
          <a href="#" style={{ padding: '1rem 1.25rem', color: 'rgba(255,255,255,0.6)', borderRadius: '1rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem' }} className="hover:bg-white/5 transition-colors">
            <span style={{ fontSize: '1.2rem', opacity: 0.5 }}>🎓</span> Étudiants
          </a>
          <a href="#" style={{ padding: '1rem 1.25rem', color: 'rgba(255,255,255,0.6)', borderRadius: '1rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem' }} className="hover:bg-white/5 transition-colors">
            <span style={{ fontSize: '1.2rem', opacity: 0.5 }}>⚙️</span> Paramètres
          </a>
        </nav>

        <button 
          onClick={handleLogout} 
          style={{ 
            padding: '1rem', 
            color: '#ef4444', 
            background: 'transparent',
            border: 'none',
            borderRadius: '1rem', 
            textAlign: 'left', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            fontWeight: 600
          }} 
          className="hover:bg-red-500/10 transition-colors"
        >
          <span style={{ fontSize: '1.2rem' }}>🚪</span> Déconnexion
        </button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2.5rem', fontWeight: 700 }}>Vue d'ensemble</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.5)' }}>Admin Principal</span>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              background: 'var(--gold)', 
              borderRadius: '50%', 
              border: '2px solid rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'black',
              fontWeight: 'bold'
            }}>A</div>
          </div>
        </header>

        {/* Stats Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1.5rem', 
          marginBottom: '3rem' 
        }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', padding: '2rem', borderRadius: '2rem' }}>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Nouvelles candidatures</div>
            <div style={{ fontSize: '3rem', fontWeight: 700, fontFamily: 'var(--font-cormorant)' }}>142</div>
            <div style={{ color: '#4ade80', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: 500 }}>↑ +12% ce mois</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', padding: '2rem', borderRadius: '2rem' }}>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Étudiants actifs</div>
            <div style={{ fontSize: '3rem', fontWeight: 700, fontFamily: 'var(--font-cormorant)' }}>3,204</div>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: 500 }}>Stable</div>
          </div>
          <div style={{ background: 'rgba(201, 168, 76, 0.05)', border: '1px solid rgba(201, 168, 76, 0.2)', padding: '2rem', borderRadius: '2rem' }}>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Paiements en attente</div>
            <div style={{ fontSize: '3rem', fontWeight: 700, fontFamily: 'var(--font-cormorant)', color: 'var(--gold)' }}>18</div>
            <div style={{ color: '#f87171', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: 500 }}>Action requise</div>
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '2.5rem', padding: '2.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-cormorant)', fontWeight: 700, marginBottom: '2rem' }}>Candidatures Récentes</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: '1.5rem', 
                border: '1px solid rgba(255,255,255,0.05)', 
                borderRadius: '1.5rem',
                background: 'rgba(0,0,0,0.3)'
              }} className="hover:bg-white/5 transition-colors">
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Candidat #{4000 + i}</div>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>Primaire Accéléré • Il y a {i * 2}h</div>
                </div>
                <button style={{ 
                  padding: '0.75rem 1.5rem', 
                  background: 'var(--gold)', 
                  color: 'black', 
                  fontSize: '0.9rem', 
                  fontWeight: 700, 
                  border: 'none',
                  borderRadius: '1rem',
                  cursor: 'pointer'
                }}>Examiner</button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
