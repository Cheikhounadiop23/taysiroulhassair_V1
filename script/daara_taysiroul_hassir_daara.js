// Accordion règlement
function toggleAcc(header) {
  const acc = header.closest('.reg-accordion');
  const isOpen = acc.classList.contains('open');
  document.querySelectorAll('.reg-accordion').forEach(a => a.classList.remove('open'));
  if (!isOpen) acc.classList.add('open');
}