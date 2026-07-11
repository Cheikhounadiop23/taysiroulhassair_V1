const fs = require('fs');

const file = 'frontend/public/script/daara_taysiroul_hassir_inscription.js';
let content = fs.readFileSync(file, 'utf8');

// Fix double ÉÉ
content = content.replace(/ÉÉ/g, 'É');

// Fix the missed emojis by replacing the entire line
content = content.replace(/\{id:'tajwid',\s*label:'.*?'\}/, "{id:'tajwid', label:'📖 Cours de Tajwid — Débutant à Avancé'}");
content = content.replace(/\{id:'mubtakir',\s*label:'.*?'\}/, "{id:'mubtakir', label:'💻 Al-Mubtakir — Club Informatique'}");
content = content.replace(/\{id:'halqa',\s*label:'.*?'\}/, "{id:'halqa', label:'📖 Halqat Taysiroul Hassir — Cercle Coranique'}");
content = content.replace(/\{id:'nafaa',\s*label:'.*?'\}/, "{id:'nafaa', label:'🤝 Nafâa — Service Communautaire'}");
content = content.replace(/\{id:'fasaha',\s*label:'.*?'\}/, "{id:'fasaha', label:'🗣️ Al-Fasaha — Débat & Éloquence'}");
content = content.replace(/\{id:'quwwa',\s*label:'.*?'\}/, "{id:'quwwa', label:'⚽ Al-Quwwa — Sport & Bien-être'}");
content = content.replace(/\{id:'zakhraf',\s*label:'.*?'\}/, "{id:'zakhraf', label:'🎨 Zakhraf — Arts Islamiques'}");
content = content.replace(/\{id:'entreprise',\s*label:'.*?'\}/, "{id:'entreprise', label:'🏢 Entreprise — stages & emplois'}");

// Check if any other '??' exist in progs
content = content.replace(/label:'\?\?\s*/g, "label:'");
content = content.replace(/label:'\?\s*/g, "label:'");

fs.writeFileSync(file, content, 'utf8');
console.log('Fixed remaining missed replacements.');
