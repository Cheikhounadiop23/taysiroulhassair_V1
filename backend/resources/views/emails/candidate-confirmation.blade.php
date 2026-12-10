{{-- Accusé de réception destiné au candidat. La référence permet de rapprocher le courriel du dossier enregistré. Les interpolations Blade échappent les valeurs affichées. --}}<html>
  <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="text-align: center; margin-bottom: 20px;"><h2 style="color: #c8a94b;">Daara Taysiroul Hassir</h2></div>
    <p><strong>Assalamu alaykum {{ $prenom ?? 'Candidat' }},</strong></p>
    <p>Nous vous confirmons la bonne réception de votre dossier de candidature portant la référence : <strong style="color: #c8a94b;">{{ $reference }}</strong>.</p>
    <p>Notre équipe pédagogique et administrative va procéder à l’examen de votre dossier dans les plus brefs délais et vous tiendra informé des prochaines étapes.</p>
    <p>Si vous avez des questions, n’hésitez pas à nous contacter.</p>
    <br><p><em>Barakallahou fikum,</em><br><strong>L’équipe Daara Taysiroul Hassir</strong></p>
  </body>
</html>
