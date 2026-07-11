const fs = require('fs');
let html = fs.readFileSync('frontend_legacy/daara_taysiroul_hassir_inscription.html', 'utf8');
const matches = html.match(/onclick="([^"]*)"/g);
console.log(matches);
