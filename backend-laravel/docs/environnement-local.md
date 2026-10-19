# Environnement local et déploiement

## Vérification locale

- Les tests ne sont autorisés que sur `daara_test_phase6`, avec `APP_ENV=testing`. Le mot de passe reste dans `.env.testing`, fichier ignoré par Git.
- Utiliser PHP 8.3 ou supérieur et vérifier les extensions listées par `php artisan app:check-environment`.
- Régler `upload_max_filesize=5M`, `post_max_size=25M` et `max_file_uploads` à au moins `5`. Le PHP CLI et le SAPI Apache/cPanel peuvent charger des fichiers INI différents; comparer les deux sans modifier l’INI de production depuis cette application.
- En production, définir des origines CORS HTTPS explicites. Si un proxy ou CDN transmet les requêtes, confirmer les adresses de proxy et les en-têtes auprès de l’hébergeur avant de configurer leur confiance dans Laravel.
- Donner à PHP les permissions nécessaires sur `storage/` et `bootstrap/cache/`. Les documents de `storage/app/private` ne doivent pas être exposés par un lien public.
- Pour le courrier, configurer Brevo SMTP (`MAIL_HOST`, `MAIL_PORT`, `MAIL_SCHEME`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS`) et le destinataire obligatoire `ADMIN_NOTIFICATION_EMAIL`. Le contrôle d’environnement masque ces valeurs et ne vérifie pas une authentification réseau.

## File d’attente et changement du format des jobs

Les anciennes lignes de `jobs` contiennent les données de soumission sérialisées; le format minimal courant contient uniquement le type de notification et l’identifiant de la soumission. Les anciens jobs ne doivent pas être remis à un worker utilisant le nouveau code.

Avant le déploiement de cette version :

1. Mettre temporairement en pause la réception des soumissions et arrêter tous les workers de file.
2. Vérifier le nom de la base ciblée dans la configuration de déploiement; ne pas exécuter ces suppressions sur une autre base.
3. Dans une transaction sur cette base, vider les deux tables :

   ```sql
   START TRANSACTION;
   DELETE FROM jobs;
   DELETE FROM failed_jobs;
   COMMIT;
   ```

4. Déployer le code, vérifier le PHP et l’environnement, puis redémarrer les workers et rétablir la réception des soumissions.

La purge inclut volontairement les échecs historiques, dont les payloads utilisent l’ancien format. Cette procédure est requise pour cette transition; elle ne fixe pas une politique générale de conservation des jobs ou des `failed_jobs`.

Le worker doit rester actif pour envoyer les courriels et traiter les nouvelles tentatives. Le scheduler Laravel doit être invoqué chaque minute par cron afin de lancer la purge planifiée des documents expirés.
