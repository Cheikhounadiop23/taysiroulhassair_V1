import httpx
from app.core.config import settings

def _send_brevo_email(to_email: str, to_name: str, subject: str, html_content: str, text_content: str = None):
    """Envoie un email via l'API REST v3 de Brevo à l'aide de httpx."""
    if not settings.BREVO_API_KEY:
        print("EMAIL SERVICE => Skipped: BREVO_API_KEY is missing in environment variables.")
        return False
        
    url = "https://api.brevo.com/v3/smtp/email"
    headers = {
        "accept": "application/json",
        "api-key": settings.BREVO_API_KEY,
        "content-type": "application/json"
    }
    
    payload = {
        "sender": {
            "name": settings.EMAIL_FROM_NAME,
            "email": settings.EMAIL_FROM
        },
        "to": [
            {
                "email": to_email,
                "name": to_name
            }
        ],
        "subject": subject,
        "htmlContent": html_content
    }
    
    if text_content:
        payload["textContent"] = text_content

    try:
        # FastAPI's background_tasks will execute this without blocking the HTTP request
        with httpx.Client(timeout=10.0) as client:
            response = client.post(url, headers=headers, json=payload)
            response.raise_for_status()
            print(f"EMAIL SERVICE => Email successfully sent to {to_email}. Brevo ID: {response.json().get('messageId')}")
            return True
    except httpx.HTTPStatusError as exc:
        print(f"EMAIL SERVICE => Brevo API returned an error: {exc.response.status_code} - {exc.response.text}")
        return False
    except Exception as exc:
        print(f"EMAIL SERVICE => Request to Brevo failed: {str(exc)}")
        return False

def send_candidate_confirmation(to_email: str, prenom: str, reference: str):
    """Envoie un email de confirmation auto-généré au candidat. (Déclenché en BackgroundTask)"""
    subject = "Confirmation de votre candidature - Daara Taysiroul Hassir"
    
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
            <h2 style="color: #c8a94b;">Daara Taysiroul Hassir</h2>
        </div>
        <p><strong>Assalamu alaykum {prenom},</strong></p>
        <p>Nous vous confirmons la bonne réception de votre dossier de candidature portant la référence : <strong style="color: #c8a94b;">{reference}</strong>.</p>
        <p>Notre équipe pédagogique et administrative va procéder à l'examen de votre dossier dans les plus brefs délais et vous tiendra informé des prochaines étapes.</p>
        <p>Si vous avez des questions, n'hésitez pas à nous contacter.</p>
        <br>
        <p><em>Barakallahou fikum,</em><br>
        <strong>L'équipe Daara Taysiroul Hassir</strong></p>
      </body>
    </html>
    """

    _send_brevo_email(to_email, prenom, subject, html_content, text_content)

def send_admin_notification(application_data: dict):
    """Envoie une alerte automatique à l'administration lorsqu'un dossier est reçu."""
    reference = application_data.get("reference", "N/A")
    prenom = application_data.get("prenom", "")
    nom = application_data.get("nom", "")
    parcours = application_data.get("parcours", "Non spécifié")
    fichier_count = len(application_data.get("files", []))
    
    subject = f"Nouvelle Candidature Reçue : {reference} ({parcours})"
    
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
    
    # Send to the configured admin email (which is technically EMAIL_FROM in this context)
    admin_email = settings.EMAIL_FROM
    _send_brevo_email(admin_email, "Admin Daara", subject, html_content)

def send_contact_notification(contact_data: dict):
    """Envoie une alerte automatique à l'administration lorsqu'un message de contact est reçu."""
    reference = contact_data.get("reference", "N/A")
    prenom = contact_data.get("prenom", "")
    nom = contact_data.get("nom", "")
    email = contact_data.get("email", "")
    objet = contact_data.get("objet", "")
    message = contact_data.get("message", "")
    
    subject = f"Nouveau Message de Contact : {objet}"
    
    html_content = f"""
    <html>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h3 style="color: #d32f2f;">Nouveau Message Reçu</h3>
        <p>Un utilisateur a rempli le formulaire de contact sur le site web.</p>
        <ul>
            <li><strong>Référence :</strong> {reference}</li>
            <li><strong>Expéditeur :</strong> {prenom} {nom} ({email})</li>
            <li><strong>Sujet :</strong> {objet}</li>
        </ul>
        <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #c8a94b; margin-top: 15px;">
            <p style="margin: 0;"><strong>Message :</strong><br/>{message}</p>
        </div>
      </body>
    </html>
    """
    
    admin_email = settings.EMAIL_FROM
    _send_brevo_email(admin_email, "Admin Daara", subject, html_content)
