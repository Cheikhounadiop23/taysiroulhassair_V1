const fs = require('fs');
let js = fs.readFileSync('frontend/public/common.js', 'utf8');
const lines = js.split('\n');
const start = lines.findIndex(l => l.includes("document.querySelectorAll('[data-action]')"));
const end = lines.findIndex((l, i) => i > start && l.trim() === '});');

if (start !== -1 && end !== -1) {
  const newCode = `  // Event delegation for data-action elements
  document.addEventListener('click', function(event) {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    
    const eventName = (el.dataset.event || 'click').toLowerCase();
    if (eventName !== 'click') return; // We only delegate clicks this way for now

    if (el.dataset.stopPropagation === 'true') {
      event.stopPropagation();
    }

    const action = el.dataset.action;
    const handler = actionHandlers[action];
    if (typeof handler === 'function') {
      handler(el, event);
    } else {
      console.warn(\`Unknown data-action "\${action}"\`, el);
    }
  });`;

  lines.splice(start, end - start + 1, newCode);
  fs.writeFileSync('frontend/public/common.js', lines.join('\n'));
  console.log('Successfully patched common.js');
} else {
  console.log('Failed to find lines');
}
