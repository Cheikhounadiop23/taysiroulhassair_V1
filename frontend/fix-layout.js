const fs = require('fs');

// 1. Rename the class in actualites/page.tsx
let p = fs.readFileSync('src/app/actualites/page.tsx', 'utf8');
p = p.replace('<section className="hero">', '<section className="actualites-hero-section">');
fs.writeFileSync('src/app/actualites/page.tsx', p);

// 2. Scope the CSS in globals.css
let css = fs.readFileSync('src/app/globals.css', 'utf8');
let lines = css.split('\n');
for(let i=0; i<lines.length; i++){
    if(lines[i].includes('/* ─── HERO EDITORIAL PLEIN ÉCRAN ─── */')){
        if(lines[i+1].startsWith('.hero{')){
            lines[i+1] = '.actualites-hero-section{';
            break;
        }
    }
}
fs.writeFileSync('src/app/globals.css', lines.join('\n'));
console.log('Fix complete.');
