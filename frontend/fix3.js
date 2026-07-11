const fs = require('fs');
let p = fs.readFileSync('src/app/actualites/page.tsx', 'utf8');
p = p.replace('className="hero-h1"', 'className="actualites-hero-h1"');
fs.writeFileSync('src/app/actualites/page.tsx', p);

let css = fs.readFileSync('src/app/globals.css', 'utf8');
css += '\n.actualites-hero-h1{font-family:\'Cormorant Garamond\',serif;font-size:clamp(1.8rem, 2.8vw, 2.6rem);font-weight:700;color:var(--white);line-height:1.1;margin-bottom:18px;animation:fadeUp 0.9s ease 0.2s both;}\n.actualites-hero-h1 em{font-style:italic;color:var(--gold-l);display:inline !important;}';
fs.writeFileSync('src/app/globals.css', css);
console.log('Done');
