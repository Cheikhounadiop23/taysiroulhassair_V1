const fs = require('fs');
const file = 'frontend/src/app/inscription/page.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace escaped quotes in attributes
content = content.replace(/&#x27;/g, "'");

fs.writeFileSync(file, content);
console.log('Fixed HTML entities in attributes');
