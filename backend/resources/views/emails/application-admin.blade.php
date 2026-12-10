{{-- Alerte interne sur une nouvelle candidature. Utilise les informations sélectionnées par le job pour permettre de retrouver le dossier. Les interpolations Blade échappent les valeurs affichées. --}}<html>
  <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <h3 style="color: #d32f2f;">Nouvelle candidature enregistrée</h3>
    <p>Un nouveau candidat vient de soumettre son dossier via le site web.</p>
    <ul>
      <li><strong>Référence :</strong> {{ $reference }}</li>
      <li><strong>Candidat :</strong> {{ $prenom ?? '' }} {{ $nom ?? '' }}</li>
      <li><strong>Parcours visé :</strong> {{ $parcours ?? 'Non spécifié' }}</li>
      <li><strong>Pièces jointes :</strong> {{ $file_count ?? 0 }} fichier(s) téléversé(s)</li>
    </ul>
    <p>Connectez-vous à l’interface d’administration pour consulter le détail et les documents.</p>
  </body>
</html>
