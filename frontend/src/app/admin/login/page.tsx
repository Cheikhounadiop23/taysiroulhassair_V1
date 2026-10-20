'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Reveal from '@/components/Reveal';
import { getAdminApiErrorMessage, login } from '@/lib/adminApi';
import { getAdminToken, setAdminToken } from '@/lib/adminSession';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    getAdminToken();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await login(username, password);
      if (!setAdminToken(response.access_token)) {
        setError('La session ne peut pas être enregistrée dans ce navigateur.');
        return;
      }

      router.push('/admin/dashboard');
    } catch (requestError) {
      setError(getAdminApiErrorMessage(requestError));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      position: 'relative',
      background: 'var(--bg)',
      overflow: 'hidden',
      padding: '1rem'
    }}>
      <div className="geo-bg"></div>
      
      {/* Premium ambient glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '60vw',
        height: '60vw',
        background: 'radial-gradient(circle, rgba(201, 168, 76, 0.05) 0%, transparent 70%)',
        pointerEvents: 'none'
      }}></div>

      <Reveal>
        <div style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '450px',
          background: 'rgba(255, 255, 255, 0.02)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '2.5rem',
          padding: '3rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '4rem',
              height: '4rem',
              borderRadius: '50%',
              background: 'rgba(201, 168, 76, 0.1)',
              border: '1px solid rgba(201, 168, 76, 0.2)',
              marginBottom: '1.5rem'
            }}>
              <span style={{ fontSize: '1.8rem' }}>🔒</span>
            </div>
            <h1 style={{ 
              fontFamily: 'var(--font-cormorant)', 
              fontSize: '2.2rem', 
              fontWeight: 700, 
              color: 'var(--fg)',
              marginBottom: '0.5rem'
            }}>
              Espace Admin
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.95rem' }}>
              Portail sécurisé Daara Taysiroul Hassir.
            </p>
          </div>

          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              color: 'rgb(248, 113, 113)',
              padding: '1rem',
              borderRadius: '1rem',
              fontSize: '0.9rem',
              textAlign: 'center',
              marginBottom: '1.5rem'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label htmlFor="admin-username" style={{
                display: 'block', 
                fontSize: '0.85rem', 
                color: 'rgba(255, 255, 255, 0.7)', 
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                fontWeight: 600
              }}>
                Identifiant ou adresse e-mail
              </label>
              <input 
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '1rem',
                  padding: '1rem 1.25rem',
                  color: 'white',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                placeholder="admin@taysiroulhassir.sn"
              />
            </div>
            
            <div>
              <label htmlFor="admin-password" style={{
                display: 'block', 
                fontSize: '0.85rem', 
                color: 'rgba(255, 255, 255, 0.7)', 
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                fontWeight: 600
              }}>
                Mot de passe
              </label>
              <input 
                id="admin-password"
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '1rem',
                  padding: '1rem 1.25rem',
                  color: 'white',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                placeholder="••••••••"
              />
            </div>
            
            <button 
              type="submit" 
              disabled={isLoading}
              className="btn-gold"
              style={{
                width: '100%',
                marginTop: '1rem',
                justifyContent: 'center',
                opacity: isLoading ? 0.7 : 1,
                cursor: isLoading ? 'wait' : 'pointer'
              }}
            >
              {isLoading ? 'Authentification...' : 'Se connecter'}
            </button>
          </form>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <Link href="/" style={{
              color: 'rgba(255, 255, 255, 0.4)', 
              fontSize: '0.9rem', 
              textDecoration: 'none',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.4)'}
            >
              ← Retour au site public
            </Link>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
