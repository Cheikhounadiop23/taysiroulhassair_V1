import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from app.core.config import settings

def _get_smtp_connection():
    """Return an active SMTP connection or None if not configured/failed."""
    if not settings.SMTP_HOST or not settings.SMTP_USER or not settings.SMTP_PASSWORD:
        print("EMAIL SERVICE => Skipped: SMTP variables missing in .env")
        return None
    try:
        server = smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT)
        server.starttls()
        server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        return server
    except Exception as e:
        print(f"EMAIL SERVICE => SMTP Connection failed: {e}")
        return None

def send_candidate_confirmation(to_email: str, prenom: str, reference: str):
    """Envoie un email de confirmation auto-généré au candidat."""
    server = _get_smtp_connection()
    if not server:
        return
        
    msg = MIMEMultipart("alternative")
    msg["Subject"] = "Confirmation de votre candidature - Daara Taysiroul Hassir"
    msg["From"] = f"Daara Taysiroul Hassir <{settings.EMAIL_FROM}>"
    msg["To"] = to_email

    text_content = f"""Assalamu alaykum {prenom},

Nous avons bien reçu votre candidature (Réf: {reference}).
Notre équipe l'examinera dans les plus brefs délais.

Barakallahou fikum,
L'équipe Daara Taysiroul Hassir
"""

    html_content = f"""
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #0f4c3a;">Daara Taysiroul Hassir</h2>
        </div>
        <p><strong>Assalamu alaykum {prenom},</strong></p>
        <p>Nous vous confirmons la bonne réception de votre dossier de candidature portant la référence : <strong style="color: #0f4c3a;">{reference}</strong>.</p>
        <p>Notre équipe pédagogique et administrative va procéder à l'examen de votre dossier dans les plus brefs délais et vous tiendra informé des prochaines étapes.</p>
        <p>Si vous avez des questions, n'hésitez pas à nous contacter.</p>
        <br>
        <p><em>Barakallahou fikum,</em><br>
        <strong>L'équipe Daara Taysiroul Hassir</strong></p>
      </body>
    </html>
    """

    part1 = MIMEText(text_content, "plain")
    part2 = MIMEText(html_content, "html")
    msg.attach(part1)
    msg.attach(part2)

    try:
        server.send_message(msg)
        print(f"EMAIL SERVICE => Confirmation email sent to {to_email}")
    except Exception as e:
        print(f"EMAIL SERVICE => Failed to send email to {to_email}: {e}")
    finally:
        server.quit()

def send_admin_notification(application_data: dict):
    """Envoie une alerte automatique à l'administration lorsqu'un dossier est reçu."""
    server = _get_smtp_connection()
    if not server:
        return

    reference = application_data.get("reference", "N/A")
    prenom = application_data.get("prenom", "")
    nom = application_data.get("nom", "")
    parcours = application_data.get("parcours", "Non spécifié")
    fichier_count = len(application_data.get("files", []))
    
    admin_email = settings.EMAIL_FROM

    msg = MIMEMultipart("alternative")
    msg["Subject"] = f"Nouvelle Candidature Reçue : {reference} ({parcours})"
    msg["From"] = f"Daara Système <{settings.EMAIL_FROM}>"
    msg["To"] = admin_email

    html_content = f"""
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h3 style="color: #d32f2f;">Nouvelle Candidature Enregistrée</h3>
        <p>Un nouveau candidat vient de soumettre son dossier via le site web.</p>
        <ul>
            <li><strong>Référence :</strong> {reference}</li>
            <li><strong>Candidat :</strong> {prenom} {nom}</li>
            <li><strong>Parcours visé :</strong> {parcours}</li>
            <li><strong>Pièces jointes :</strong> {fichier_count} fichier(s) uploadé(s)</li>
        </ul>
        <p>Connectez-vous à l'interface d'administration pour consulter le détail et les documents.</p>
      </body>
    </html>
    """
    
    msg.attach(MIMEText(html_content, "html"))

    try:
        server.send_message(msg)
        print(f"EMAIL SERVICE => Admin notification sent for {reference}")
    except Exception as e:
        print(f"EMAIL SERVICE => Failed to send admin notification for {reference}: {e}")
    finally:
        server.quit()
