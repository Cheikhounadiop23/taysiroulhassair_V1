// Écran de connexion administrative. Envoie les identifiants à l’API, persiste le jeton pour cet onglet et redirige vers le tableau des dossiers.

'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getAdminApiErrorMessage, login } from '@/lib/adminApi';
import { getAdminToken, setAdminToken } from '@/lib/adminSession';
import styles from '../admin.module.css';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    getAdminToken();
  }, []);

  // Intercepte le formulaire natif, appelle l’API, enregistre le jeton et met à jour les états d’attente et d’erreur.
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
    <main className={styles.loginPage}>
      {/* Place le formulaire de connexion et ses messages dans le panneau principal de l’espace admin. */}
      <section className={styles.loginCard} aria-labelledby="admin-login-title">
        <Link href="/" className={styles.loginBrand} aria-label="Retour à Daara Taysiroul Hassir">
          <img src="/Fichier 5.svg" alt="" width="46" height="46" />
          <span className={styles.loginBrandText}>
            <span className={styles.loginBrandArabic}>دار تيسير العسير</span>
            <span className={styles.loginBrandEnglish}>DAARA TAYSIROUL HASSIR</span>
          </span>
        </Link>

        <div className={styles.loginIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <rect x="4.5" y="10" width="15" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
          </svg>
        </div>
        <p className={styles.eyebrow}>Administration</p>
        <h1 id="admin-login-title" className={styles.loginTitle}>Bienvenue dans votre espace</h1>
        <p className={styles.loginSubtitle}>
          Connectez-vous pour consulter et gérer les dossiers reçus.
        </p>

        {error && <div className={styles.loginError} role="alert">{error}</div>}

        {/* Délimite les champs envoyés ensemble. Le gestionnaire de soumission prend en charge l’appel et le retour utilisateur. */}
        <form onSubmit={handleLogin} className={styles.loginForm} aria-busy={isLoading}>
          <div className={styles.formField}>
            <label htmlFor="admin-username" className={styles.inputLabel}>
              Identifiant ou adresse e-mail
            </label>
            <input
              id="admin-username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className={styles.input}
              placeholder="admin@taysiroulhassir.sn"
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor="admin-password" className={styles.inputLabel}>Mot de passe</label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={styles.input}
              placeholder="Votre mot de passe"
            />
          </div>

          <button type="submit" disabled={isLoading} className={styles.loginButton}>
            {isLoading ? 'Connexion en cours…' : 'Se connecter'}
            {!isLoading && <span aria-hidden="true">→</span>}
          </button>
        </form>

        <div className={styles.loginFooter}>
          <Link href="/">← Retour au site</Link>
          <span className={styles.accessNote}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="10" width="14" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            Accès sécurisé
          </span>
        </div>
      </section>
    </main>
  );
}
