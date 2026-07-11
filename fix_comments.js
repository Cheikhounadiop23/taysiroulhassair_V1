const fs = require('fs');
const file = 'frontend/src/app/inscription/page.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

fs.writeFileSync(file, content);
console.log('Fixed HTML comments in JSX');
