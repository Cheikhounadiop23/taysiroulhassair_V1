const fs = require('fs');
const file = 'frontend/src/app/contact/page.tsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(/rows="5"/g, 'rows={5}');
fs.writeFileSync(file, content);
console.log('Fixed rows attribute');
