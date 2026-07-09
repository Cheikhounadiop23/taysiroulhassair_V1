const fs = require('fs');
let code = fs.readFileSync('frontend/src/app/page.tsx', 'utf8');

// Replace a tags with Link
code = code.replace(/<a /g, '<Link ').replace(/<\/a>/g, '</Link>');

// Add import Link
if (!code.includes('import Link from')) {
  code = code.replace('\'use client\';', '\'use client\';\nimport Link from \'next/link\';\n');
}

// Remove Nav section
code = code.replace(/\{\/\* ─── NAV ─── \*\/\}[\s\S]*?<nav id=\"main-nav\">[\s\S]*?<\/nav>/, '');

// Remove Footer section
code = code.replace(/\{\/\* ─── FOOTER ─── \*\/\}[\s\S]*?<footer>[\s\S]*?<\/footer>/, '');

// Remove hamburger logic inside useEffect
code = code.replace(/const nav = document\.getElementById\('main-nav'\);[\s\S]*?const toggleMenu = \(\) => \{[\s\S]*?\};/, '');

// Remove extra if block for hamburger
code = code.replace(/if \(hamburger && navLinks\) \{[\s\S]*?\}/, '');

// Fix href='#' for 'Découvrir les programmes'
code = code.replace(/href=\"#\" className=\"btn-out\">Découvrir les programmes<\/Link>/g, 'href=\"/programmes\" className=\"btn-out\">Découvrir les programmes</Link>');

// Remove handleScroll reference in cleanup
code = code.replace(/window\.removeEventListener\('scroll', handleScroll\);/, '');

fs.writeFileSync('frontend/src/app/page.tsx', code);
console.log('Update complete');
