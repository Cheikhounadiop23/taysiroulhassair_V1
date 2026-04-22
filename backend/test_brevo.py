
from app.services.email_service import _send_brevo_email
from app.core.config import settings

print('Testing with key:', 'Yes' if settings.BREVO_API_KEY else 'No')
res = _send_brevo_email(to_email='test@example.com', to_name='Test', subject='Test', html_content='<p>Test</p>')
print('Output:', res)
