let currentStep = 1;
const totalSteps = 4;

function goStep(step) {
  for (let i = 1; i <= totalSteps; i++) {
    const p = document.getElementById('panel-' + i);
    const h = document.getElementById('step-header-' + i);
    if (p) { p.style.display = 'none'; p.classList.remove('active'); }
    if (h) h.style.display = 'none';
  }
  const tp = document.getElementById('panel-' + step);
  const th = document.getElementById('step-header-' + step);
  if (tp) { tp.style.display = 'block'; tp.classList.add('active'); }
  if (th) th.style.display = 'flex';

  document.querySelectorAll('.step-btn').forEach((btn, idx) => {
    btn.classList.remove('active', 'done');
    if (idx + 1 < step) btn.classList.add('done');
    if (idx + 1 === step) btn.classList.add('active');
  });

  const pct = Math.round((step / totalSteps) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressPct').textContent = pct + '%';
  document.getElementById('btnPrev').disabled = step === 1;
  document.getElementById('btnNext').textContent = step === totalSteps ? 'Envoyer ✦' : 'Suivant →';
  document.getElementById('stepIndicator').textContent = 'Étape ' + step + ' / ' + totalSteps;
  currentStep = step;
  if (step === 4) fillRecap();
}

function nextStep() {
  if (currentStep < totalSteps) goStep(currentStep + 1);
  else submitForm();
}

function prevStep() {
  if (currentStep > 1) goStep(currentStep - 1);
}

function submitForm() {
  if (!document.getElementById('consent').checked) {
    document.getElementById('consent').style.outline = '2px solid var(--gold)';
    return;
  }
  document.getElementById('form-nav').style.display = 'none';
  document.getElementById('step-header-4').style.display = 'none';
  document.getElementById('panel-4').style.display = 'none';
  const s = document.getElementById('form-success');
  s.style.display = 'flex';
  document.getElementById('progressFill').style.width = '100%';
  document.getElementById('progressPct').textContent = '100%';
}

function fillRecap() {
  const p = document.getElementById('f-prenom'), n = document.getElementById('f-nom');
  document.getElementById('recap-nom').textContent = ((p ? p.value : '') + ' ' + (n ? n.value : '')).trim() || '—';
  document.getElementById('recap-email').textContent = document.getElementById('f-email')?.value || '—';
  document.getElementById('recap-tel').textContent = document.getElementById('f-tel')?.value || '—';
  document.getElementById('recap-sujet').textContent = document.getElementById('f-objet')?.value || '—';
  document.getElementById('recap-prog').textContent = document.getElementById('f-campus')?.value || '—';
  const msg = document.getElementById('f-message')?.value || '';
  document.getElementById('recap-msg').textContent = msg.length > 120 ? msg.substring(0, 120) + '…' : msg || '—';
  const sel = document.querySelector('.choice-item.selected');
  document.getElementById('recap-profil').textContent = sel ? (sel.querySelector('strong')?.textContent || '—') : '—';
}

function selectChoice(el, type, val) {
  const grid = el.closest('.choice-grid');
  if (grid) grid.querySelectorAll('.choice-item').forEach(i => i.classList.remove('selected'));
  el.classList.add('selected');
}

function toggleFaq(header) {
  const item = header.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

document.addEventListener('DOMContentLoaded', function () {
  for (let i = 2; i <= totalSteps; i++) {
    const p = document.getElementById('panel-' + i);
    const h = document.getElementById('step-header-' + i);
    if (p) p.style.display = 'none';
    if (h) h.style.display = 'none';
  }
});