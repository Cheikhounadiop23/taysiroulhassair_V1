const fs = require('fs');
let js = fs.readFileSync('frontend/public/common.js', 'utf8');
const lines = js.split('\n');
const idx = lines.findIndex(l => l.includes("document.querySelectorAll('[data-action]')"));
console.log(lines.slice(idx, idx + 20).join('\n'));
