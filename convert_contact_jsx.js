const fs = require('fs');
const path = require('path');

const htmlFile = 'frontend_legacy/daara_taysiroul_hassir_contact.html';
const cssFile = 'frontend_legacy/style/daara_taysiroul_hassir_contact.css';
const globalsCssPath = 'frontend/src/app/globals.css';
const pagePath = 'frontend/src/app/contact/page.tsx';

let html = fs.readFileSync(htmlFile, 'utf8');

// Extraire la partie principale (du premier section jusqu'au footer)
let mainMatch = html.match(/(<section class="hero">[\s\S]*?)<footer/i);

let mainContent = mainMatch ? mainMatch[1] : '';

// S'il y a une erreur d'extraction
if (!mainContent) {
    console.log("ERREUR: Impossible de trouver le contenu principal");
    process.exit(1);
}

// Remplacer class= par className=
let jsx = mainContent.replace(/class=/g, 'className=');

// Remplacer les autres attributs HTML par leur équivalent JSX
jsx = jsx.replace(/for=/g, 'htmlFor=');
jsx = jsx.replace(/stroke-width=/g, 'strokeWidth=');
jsx = jsx.replace(/stroke-linecap=/g, 'strokeLinecap=');
jsx = jsx.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
jsx = jsx.replace(/fill-rule=/g, 'fillRule=');
jsx = jsx.replace(/clip-rule=/g, 'clipRule=');
jsx = jsx.replace(/<!--[\s\S]*?-->/g, match => `{/* ${match.replace(/<!--|-->/g, '').trim()} */}`);
jsx = jsx.replace(/<img(.*?)>/g, (match, p1) => {
  if (!p1.endsWith('/')) {
    return `<img${p1} />`;
  }
  return match;
});
jsx = jsx.replace(/<input(.*?)>/g, (match, p1) => {
  if (!p1.endsWith('/')) {
    return `<input${p1} />`;
  }
  return match;
});
jsx = jsx.replace(/<br>/g, '<br />');
jsx = jsx.replace(/<hr(.*?)>/g, (match, p1) => {
  if (!p1.endsWith('/')) {
    return `<hr${p1} />`;
  }
  return match;
});
// textarea n'est pas auto-fermant mais il faut s'assurer qu'il a une balise fermante. On ignore pour le moment si le HTML est valide.
jsx = jsx.replace(/<textarea(.*?)>/g, (match, p1) => {
    // Dans react le contenu d'un textarea passe dans defaultValue ou children. S'il y a du placeholder on s'en fiche.
    return match;
});
// The legacy HTML has <textarea ...>Votre message</textarea> which is fine in React but better without default children.
jsx = jsx.replace(/<textarea(.*?)>([^<]*)<\/textarea>/g, '<textarea$1 defaultValue="$2"></textarea>');

// Traitement des styles inline
let inlineStyleRegex = /style="(.*?)"/g;
let extractedStyles = '';
let styleCount = 1;

jsx = jsx.replace(inlineStyleRegex, (match, styleContent) => {
    let className = `daara-taysiroul-hassir-contact-inl-${String(styleCount).padStart(3, '0')}`;
    extractedStyles += `.${className}{${styleContent}}\n`;
    styleCount++;
    return `className="${className}"`;
});

// Merge adjacent className attributes
jsx = jsx.replace(/className="([^"]+)"\s+className="([^"]+)"/g, 'className="$1 $2"');

// Fix hrefs
jsx = jsx.replace(/href="daara_taysiroul_hassir_([a-z_]+)\.html"/g, (match, p1) => {
    const routeMap = {
        'accueil': '/',
        'programmes': '/programmes',
        'mission': '/mission',
        'daara': '/daara',
        'bibliotheque': '/bibliotheque',
        'vie_associative': '/vie-associative',
        'actualites': '/actualites',
        'contact': '/contact',
        'inscription': '/inscription'
    };
    return `href="${routeMap[p1] || '/' + p1.replace('_', '-')}"`;
});
jsx = jsx.replace(/href="index\.html"/g, 'href="/"');

// Add specific classes to some elements if needed
jsx = jsx.replace(/<a /g, '<Link ');
jsx = jsx.replace(/<\/a>/g, '</Link>');

const reactComponent = `import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact - Daara Taysiroul Hassir',
  description: 'Contactez-nous pour toute information concernant nos programmes.',
};

export default function Contact() {
  return (
    <main className="page-contact">
      ${jsx}
    </main>
  );
}
`;

fs.mkdirSync(path.dirname(pagePath), { recursive: true });
fs.writeFileSync(pagePath, reactComponent);

// CSS Extraction
let css = fs.readFileSync(cssFile, 'utf8');

// Find where to start in CSS (skip globals)
let heroStart = css.indexOf('/* ─── PAGE HERO ─── */');
if (heroStart === -1) heroStart = css.indexOf('/* ─── EN-TÊTE ─── */');
if (heroStart === -1) heroStart = css.indexOf('/* ─── HERO ─── */');
if (heroStart === -1) heroStart = css.indexOf('.page-hero');
if (heroStart === -1) heroStart = css.indexOf('.hero');

let specificCss = css;
if (heroStart !== -1) {
    specificCss = css.substring(heroStart);
}

// Check if specificCss contains globals that we should avoid
specificCss = specificCss.replace(/nav\{[\s\S]*?\}/, '');
specificCss = specificCss.replace(/\.navbar[\s\S]*?\}/, '');

let missingCss = `
/* ========================================= */
/*       CSS AJOUTÉ POUR LA PAGE CONTACT     */
/* ========================================= */
${extractedStyles}
${specificCss}
`;

// Append to globals
let globals = fs.readFileSync(globalsCssPath, 'utf8');
// Find the first occurrence of CSS AJOUTE POUR LA PAGE CONTACT to avoid duplicating
if (!globals.includes('CSS AJOUTÉ POUR LA PAGE CONTACT')) {
    fs.appendFileSync(globalsCssPath, missingCss);
}

console.log('JSX and CSS Done!');
