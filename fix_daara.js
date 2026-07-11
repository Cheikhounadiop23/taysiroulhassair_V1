const fs = require('fs');
let content = fs.readFileSync('frontend/src/app/daara/page.tsx', 'utf8');
content = content.replace(/className="hero-/g, 'className="daara-hero-');
fs.writeFileSync('frontend/src/app/daara/page.tsx', content);
console.log('Fixed hero classes');
