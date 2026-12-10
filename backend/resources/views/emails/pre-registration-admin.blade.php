{{-- Alerte interne de préinscription. Le job fournit au gabarit les champs nécessaires pour identifier la demande. Les interpolations Blade échappent les valeurs affichées. --}}<html>
  <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <h3 style="color: #d32f2f;">Nouvelle préinscription reçue</h3>
    <p>Une nouvelle demande a été transmise depuis le site web.</p>
    <ul>
      <li><strong>Référence :</strong> {{ $reference }}</li>
      <li><strong>Candidat :</strong> {{ $fullName ?? ($prenom ?? '') }} {{ $nom ?? '' }}</li>
      <li><strong>Adresse e-mail :</strong> {{ $email ?? '' }}</li>
      <li><strong>Programme :</strong> {{ $programme ?? 'Non spécifié' }}</li>
    </ul>
  </body>
</html>
