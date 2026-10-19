# Checklist de rotation et de nettoyage des secrets

Cette checklist concerne des chaînes de credentials codées en dur dans des scripts de test et une URL d’exemple Alembic. Leurs valeurs ne sont volontairement pas recopiées dans ce document. Un secret présent dans l’historique Git doit être considéré comme exposé même après un amendement ou une suppression du fichier courant.

## Rotation des accès

- [ ] **Cloudinary API key et API secret** : vérifier dans la console quels identifiants étaient utilisés par les scripts historiques; révoquer/renouveler les credentials concernés; mettre à jour uniquement le gestionnaire de secrets et les environnements autorisés; vérifier les logs d’accès Cloudinary.
- [ ] **Brevo API key** : révoquer toute clé ayant pu être copiée dans un dépôt ou un journal; créer une nouvelle clé aux droits nécessaires; contrôler l’activité et les journaux d’envoi.
- [ ] **`SECRET_KEY` JWT** : remplacer toute clé codée en dur qui aurait correspondu à un environnement réel. Les anciens jetons signés avec l’ancienne clé seront invalides; planifier la reconnexion des administrateurs.
- [ ] **Mots de passe administrateur des scripts** : changer tout mot de passe réel/réutilisé; confirmer que le compte de test n’a pas accès aux données de production; retirer les identifiants des scripts et des gestionnaires d’identifiants locaux.
- [ ] **Mot de passe PostgreSQL** : si le mot de passe de l’URL Alembic correspond à un compte réel, le changer; vérifier que les comptes de production et de développement utilisent des secrets distincts et des privilèges minimaux.
- [ ] Consigner la date, le propriétaire, les environnements modifiés et la vérification de chaque rotation, sans recopier les valeurs des secrets dans un ticket ou dans Git.

La rotation doit précéder le nettoyage d’historique : réécrire Git n’invalide pas un credential déjà copié.

## Vérifier que les fichiers `.env` ne sont pas suivis par Git

À la racine du dépôt, inspecter les chemins suivis sans afficher leur contenu :

```powershell
git ls-files -- '.env' '.env.*' '**/.env' '**/.env.*' ':!:**/.env.example' ':!:**/.env.*.example'
git check-ignore -v backend/.env backend/.env.production backend-laravel/.env
```

La première commande doit ne rien retourner pour les fichiers d’environnement réels. Les fichiers `.env.example` peuvent être suivis uniquement s’ils ne contiennent que des noms de variables et valeurs factices/non sensibles. La seconde doit montrer les règles d’ignorance correspondantes. Vérifier aussi les commits précédents et les branches/tags, car `.gitignore` n’affecte pas les fichiers déjà suivis.

## Retirer les secrets de l’historique Git

1. Prévenir les mainteneurs et geler les pushes pendant l’opération. Faire une sauvegarde chiffrée du dépôt miroir et établir une liste temporaire des chemins/valeurs à retirer, conservée hors du dépôt avec accès restreint.
2. Après rotation des secrets, cloner un miroir de toutes les références :

   ```powershell
   git clone --mirror <URL_DU_DEPOT> depot-clean.git
   cd depot-clean.git
   ```

3. Avec `git-filter-repo`, retirer un fichier sensible de toutes les références :

   ```powershell
   git filter-repo --sensitive-data-removal --path chemin/du/fichier --invert-paths
   ```

   Pour remplacer des valeurs connues, utiliser `--replace-text` avec un fichier de remplacements temporaire **hors du dépôt**, généré depuis le gestionnaire sécurisé. Ne jamais placer les valeurs en clair dans la ligne de commande, les logs CI, une issue ou un fichier commité.

4. Alternative BFG : créer un fichier `replacements.txt` temporaire et protégé hors dépôt, puis l’utiliser avec `bfg --replace-text replacements.txt depot-clean.git`. La syntaxe des remplacements et les limites de BFG doivent être vérifiées avec la version installée avant l’opération.
5. Vérifier les références, l’absence des chaînes ciblées sans les imprimer (`git log -S` avec prudence sur l’exposition des arguments, ou un scanner local qui ne sort que les noms de fichiers), puis pousser les références réécrites avec l’accord des mainteneurs. Les protections de branche peuvent nécessiter une procédure dédiée.
6. Demander aux collaborateurs de recloner le dépôt ou de réinitialiser leurs clones selon une procédure documentée. Purger les caches/forks/artefacts CI et demander au fournisseur Git les étapes de nettoyage de caches/références; une réécriture ne garantit pas l’effacement des copies tierces.
7. Relancer les vérifications `.env`, scanner l’historique réécrit avec un détecteur de secrets et confirmer que les nouvelles clés fonctionnent tandis que les anciennes sont rejetées.

Cette opération réécrit l’historique partagé et les identifiants de commit; elle n’est pas lancée automatiquement par la phase de code. Elle doit être planifiée avec les responsables du dépôt après rotation.
