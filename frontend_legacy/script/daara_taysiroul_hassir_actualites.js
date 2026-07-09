// Filtres catégories
function filterArticles(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const cards = document.querySelectorAll('.art-card[data-cat]');
  cards.forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.style.display = '';
      card.style.opacity = '1';
    } else {
      card.style.opacity = '0.25';
      card.style.pointerEvents = 'none';
      setTimeout(() => {
        if (card.style.opacity === '0.25') {
          card.style.display = '';
        }
      }, 300);
    }
  });
  // Réactiver tout
  if (cat !== 'all') {
    setTimeout(() => {
      cards.forEach(card => {
        if (card.dataset.cat !== cat) {
          card.style.opacity = '0.18';
          card.style.pointerEvents = 'none';
        } else {
          card.style.opacity = '1';
          card.style.pointerEvents = '';
        }
      });
    }, 50);
  } else {
    cards.forEach(card => {
      card.style.opacity = '1';
      card.style.pointerEvents = '';
    });
  }
}

// Calendrier : click sur jour
document.querySelectorAll('.cal-day').forEach(day => {
  day.addEventListener('click', function() {
    document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('selected'));
    this.classList.add('selected');
  });
});
