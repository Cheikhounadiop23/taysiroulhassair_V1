const fs = require('fs');
const file = 'frontend/src/app/contact/page.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/<Facebook className="w-5 h-5" \/>/g, '📘');
content = content.replace(/<Instagram className="w-5 h-5" \/>/g, '📸');
content = content.replace(/<Linkedin className="w-5 h-5" \/>/g, '💼');

content = content.replace(/Facebook, Instagram, Linkedin, /g, '');

fs.writeFileSync(file, content);
console.log('Removed missing social icons');
