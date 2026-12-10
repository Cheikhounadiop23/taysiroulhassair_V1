{{-- Alerte interne de contact. Présente les coordonnées et le contenu du message transmis par le formulaire. Les interpolations Blade échappent les valeurs affichées. --}}<html>
  <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <h3 style="color: #d32f2f;">Nouveau message reçu</h3>
    <p>Un utilisateur a rempli le formulaire de contact sur le site web.</p>
    <ul>
      <li><strong>Référence :</strong> {{ $reference }}</li>
      <li><strong>Expéditeur :</strong> {{ $prenom ?? '' }} {{ $nom ?? '' }} ({{ $email ?? '' }})</li>
      <li><strong>Sujet :</strong> {{ $objet ?? '' }}</li>
    </ul>
    <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #c8a94b; margin-top: 15px;">
      <p style="margin: 0;"><strong>Message :</strong><br>{{ $message ?? '' }}</p>
    </div>
  </body>
</html>
