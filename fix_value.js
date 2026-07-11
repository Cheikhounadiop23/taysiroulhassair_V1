const fs = require('fs');
let content = fs.readFileSync('frontend/src/app/bibliotheque/page.tsx', 'utf8');
content = content.replace(/value="1"/g, 'defaultValue="1"');
fs.writeFileSync('frontend/src/app/bibliotheque/page.tsx', content);
console.log('Fixed value prop to defaultValue');
