const fs = require('fs');
let html = fs.readFileSync('frontend_legacy/daara_taysiroul_hassir_vie_associative.html', 'utf8');

const startStr = '<!-- HERO -->';
const startIndex = html.indexOf(startStr);
const endIndex = html.indexOf('<script', startIndex); // basically before scripts

let mainHtml = html.substring(startIndex, endIndex);

// Replace classes
mainHtml = mainHtml.replace(/class=/g, 'className=');
mainHtml = mainHtml.replace(/className="hero"/g, 'className="vie-hero"');
mainHtml = mainHtml.replace(/className="hero-/g, 'className="vie-hero-');
mainHtml = mainHtml.replace(/className="section"/g, 'className="vie-section"');
mainHtml = mainHtml.replace(/className="section-/g, 'className="vie-section-');

// Fix syntax
mainHtml = mainHtml.replace(/for="/g, 'htmlFor="');
mainHtml = mainHtml.replace(/href="[^"]*\.html"/g, 'href="#"');
mainHtml = mainHtml.replace(/<img(.*?)>/g, (match) => {
    if (match.endsWith('/>')) return match;
    return match.substring(0, match.length - 1) + ' />';
});
mainHtml = mainHtml.replace(/<input(.*?)>/g, (match) => {
    if (match.endsWith('/>')) return match;
    return match.substring(0, match.length - 1) + ' />';
});
mainHtml = mainHtml.replace(/<br>/g, '<br />');
mainHtml = mainHtml.replace(/<hr>/g, '<hr />');
mainHtml = mainHtml.replace(/<!--(.*?)-->/g, '{/* $1 */}');

// Cleanup data attributes that trigger legacy JS
mainHtml = mainHtml.replace(/ data-action="[^"]*"/g, '');
mainHtml = mainHtml.replace(/ data-fn="[^"]*"/g, '');
mainHtml = mainHtml.replace(/ data-args="[^"]*"/g, '');
mainHtml = mainHtml.replace(/ onclick="[^"]*"/g, '');

// Content replacement: make it Daara-focused
mainHtml = mainHtml.replace(/Hackathon/g, "Journée d'Étude");
mainHtml = mainHtml.replace(/Développement/g, "Mémorisation");
mainHtml = mainHtml.replace(/Tech/g, "Tradition");
mainHtml = mainHtml.replace(/Cyber/g, "Islam");
mainHtml = mainHtml.replace(/Startup/g, "Communauté");

const tsxContent = `'use client';
import Link from 'next/link';

export default function VieAssociative() {
  return (
    <main className="page-vie">
${mainHtml}
    </main>
  );
}
`;

fs.writeFileSync('frontend/src/app/vie-associative/page.tsx', tsxContent);
console.log('Vie Associative page.tsx fixed and created');
