const fs = require('fs');
let code = fs.readFileSync('frontend/src/app/programmes/page.tsx', 'utf8');

// Link replacements
code = code.replace(/<a /g, '<Link ').replace(/<\/a>/g, '</Link>');

// Fix local links
code = code.replace(/href="index\.html"/g, 'href="/"');
code = code.replace(/href="daara_taysiroul_hassir_programmes\.html"/g, 'href="/programmes"');
code = code.replace(/href="daara_taysiroul_hassir_mission\.html"/g, 'href="/mission"');
code = code.replace(/href="daara_taysiroul_hassir_inscription\.html"/g, 'href="/inscription"');

fs.writeFileSync('frontend/src/app/programmes/page.tsx', code);
console.log('Fixed links');
