const fs = require('fs');

let html = fs.readFileSync('frontend_legacy/daara_taysiroul_hassir_bibliotheque.html', 'utf8');

const startStr = '<!-- ═══ HERO ═══ -->';
const endStr = '  <!-- Footer lecteur -->';

const startIndex = html.indexOf(startStr);
const endIndex = html.indexOf('<script', startIndex); // basically before scripts

let mainHtml = html.substring(startIndex, endIndex);

// Replace classes
mainHtml = mainHtml.replace(/class=/g, 'className=');
mainHtml = mainHtml.replace(/className="hero/g, 'className="biblio-hero');
mainHtml = mainHtml.replace(/className="section/g, 'className="biblio-section');

// Replace style strings
mainHtml = mainHtml.replace(/style="([^"]*)"/g, (match, p1) => {
    return 'style={{}}'; // Will fix manually if any
});

// Self-closing tags
mainHtml = mainHtml.replace(/<img(.*?)>/g, (match) => {
    if (match.endsWith('/>')) return match;
    return match.substring(0, match.length - 1) + ' />';
});
mainHtml = mainHtml.replace(/<input(.*?)>/g, (match) => {
    if (match.endsWith('/>')) return match;
    return match.substring(0, match.length - 1) + ' />';
});

// Comments
mainHtml = mainHtml.replace(/<!--/g, '{/*');
mainHtml = mainHtml.replace(/-->/g, '*/}');

// data-action, onclick, etc
mainHtml = mainHtml.replace(/ data-action="[^"]*"/g, '');
mainHtml = mainHtml.replace(/ data-fn="[^"]*"/g, '');
mainHtml = mainHtml.replace(/ data-args="[^"]*"/g, '');
mainHtml = mainHtml.replace(/ data-event="[^"]*"/g, '');
mainHtml = mainHtml.replace(/ onclick="[^"]*"/g, '');

const tsxContent = `'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Bibliotheque() {
  const [readerOpen, setReaderOpen] = useState(false);

  return (
    <main className="page-biblio">
${mainHtml}
    </main>
  );
}
`;

fs.writeFileSync('frontend/src/app/bibliotheque/page.tsx', tsxContent);
console.log('Biblio page.tsx created');
