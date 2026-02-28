// ─── Accordion associations ───
function toggleAssoc(card) {
  // Ne pas fermer si le clic vient d'un bouton interne
  if (event && event.target.closest('.assoc-join-btn')) return;
  const isOpen = card.classList.contains('open');
  // Fermer tous
  document.querySelectorAll('.assoc-card').forEach(c => c.classList.remove('open'));
  // Ouvrir si était fermé
  if (!isOpen) {
    card.classList.add('open');
    setTimeout(() => card.scrollIntoView({behavior:'smooth',block:'nearest'}), 100);
  }
}

// Depuis les boutons rejoindre
function openJoin(clubName, evt) {
  if (evt) evt.stopPropagation();
  // Sélectionner dans le formulaire
  document.querySelectorAll('.club-choice').forEach(c => {
    c.classList.remove('selected');
    const name = c.querySelector('.cc-name')?.textContent;
    if (name && clubName.includes(name.split(' ')[0])) {
      c.classList.add('selected');
      document.getElementById('selected-club-name').textContent = name;
    }
  });
  document.getElementById('join').scrollIntoView({behavior:'smooth'});
}

// ─── Sélecteur de club dans le formulaire ───
function selectClub(el, clubName) {
  document.querySelectorAll('.club-choice').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  const name = el.querySelector('.cc-name')?.textContent || clubName;
  document.getElementById('selected-club-name').textContent = name;
}

// ─── Soumission du formulaire d'adhésion ───
function submitJoin() {
  document.getElementById('join-form-body').style.display = 'none';
  document.getElementById('join-form-footer').style.display = 'none';
  const success = document.getElementById('join-success');
  success.style.display = 'flex';
}

// ─── Navigation clubs (smooth) ───
document.querySelectorAll('.club-nav-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    document.querySelectorAll('.club-nav-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const target = this.getAttribute('href');
    const card = document.querySelector(target);
    if (card) {
      // Ouvrir cette carte
      document.querySelectorAll('.assoc-card').forEach(c => c.classList.remove('open'));
      card.classList.add('open');
    }
  });
});

// ─── Compteur animé ───
function animateCounter(el, target, duration) {
  let start = 0;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target + (target >= 100 ? '' : ''); clearInterval(timer); }
    else el.textContent = start;
  }, 16);
}
// Lancer les compteurs après un délai
setTimeout(() => {
  animateCounter(document.getElementById('c-membres'), 480, 1200);
}, 600);