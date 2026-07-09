const API_BASE = window.__API_BASE__ || 'https://taysiroul-hassir-backend.onrender.com';

// Accordion règlement
function toggleAcc(header) {
  const acc = header.closest('.reg-accordion');
  const isOpen = acc.classList.contains('open');
  document.querySelectorAll('.reg-accordion').forEach((item) => item.classList.remove('open'));
  if (!isOpen) acc.classList.add('open');
}

function setDaaraPreMessage(message, isError) {
  const note = document.getElementById('daara-pre-note');
  if (!note) return;
  note.textContent = message;
  note.style.color = isError ? '#ffb3b3' : '';
}

function readDaaraPrePayload() {
  return {
    sourcePage: 'daara',
    prenom: document.getElementById('daara-pre-first')?.value?.trim() || '',
    nom: document.getElementById('daara-pre-last')?.value?.trim() || '',
    fullName: (
      (document.getElementById('daara-pre-first')?.value?.trim() || '') +
      ' ' +
      (document.getElementById('daara-pre-last')?.value?.trim() || '')
    ).trim(),
    email: document.getElementById('daara-pre-email')?.value?.trim() || '',
    telephone: document.getElementById('daara-pre-phone')?.value?.trim() || '',
    programme: document.getElementById('daara-pre-program')?.value || '',
    campus: document.getElementById('daara-pre-campus')?.value || '',
    internat: document.getElementById('daara-pre-boarding')?.value || '',
    submittedAtClient: new Date().toISOString()
  };
}

async function submitDaaraPreinscription(event) {
  if (event) event.preventDefault();

  const btn = document.getElementById('daara-pre-submit');
  if (!btn) return;

  const payload = readDaaraPrePayload();
  btn.disabled = true;
  const oldLabel = btn.textContent;
  btn.textContent = 'Envoi...';
  setDaaraPreMessage('Envoi en cours...', false);

  try {
    const response = await fetch(API_BASE + '/api/pre-registrations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    let data = {};
    try {
      data = await response.json();
    } catch (parseError) {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data?.error?.message || 'Echec de la soumission.');
    }

    setDaaraPreMessage(
      'Pre-inscription envoyee avec succes. Reference: ' + data.reference + ' (reponse sous 72h).',
      false
    );
    btn.textContent = 'Envoye';
  } catch (error) {
    setDaaraPreMessage('Echec de l envoi. Verifiez la connexion backend puis reessayez.', true);
    btn.disabled = false;
    btn.textContent = oldLabel;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('daara-pre-submit');
  if (!btn) return;
  btn.addEventListener('click', submitDaaraPreinscription);
});
