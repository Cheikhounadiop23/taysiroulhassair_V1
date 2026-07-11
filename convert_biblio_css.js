const fs = require('fs');

const biblioCssPath = 'frontend_legacy/style/daara_taysiroul_hassir_bibliotheque.css';
let css = fs.readFileSync(biblioCssPath, 'utf8');
const lines = css.split('\n');

const startIndex = lines.findIndex(l => l.includes('HERO'));
let extracted = lines.slice(startIndex - 1).join('\n');

extracted = extracted.replace(/\.hero/g, '.biblio-hero');
extracted = extracted.replace(/\.section/g, '.biblio-section');

let globalsCss = fs.readFileSync('frontend/src/app/globals.css', 'utf8');

// Insert vars
const vars = `
  /* Biblio Categories */
  --c-isl:#c8a94b;--c-cours:#4ade80;--c-hadith:#60a5fa;--c-tech:#a78bfa;--c-tafsir:#f472b6;--c-hist:#fb923c;
`;
globalsCss = globalsCss.replace(':root{', ':root{\n' + vars);

globalsCss += '\n/* ════ BIBLIOTHEQUE PAGE CSS ════ */\n' + extracted;

fs.writeFileSync('frontend/src/app/globals.css', globalsCss);
console.log('Appended biblio CSS');
