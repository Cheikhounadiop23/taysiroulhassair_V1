const fs = require('fs');
let html = fs.readFileSync('frontend/src/app/inscription/page.tsx', 'utf8');
const match = html.match(/data-args="([^"]*)"/g);
console.log(match ? match.slice(0, 10) : 'none');
