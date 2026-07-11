const fs = require('fs');

let html = fs.readFileSync('frontend_legacy/daara_taysiroul_hassir_programmes.html', 'utf8');

const startMarker = '<!-- ═══ PAGE HERO ═══ -->';
const endMarker = '<!-- ═══ FOOTER ═══ -->';
let bodyMatch = html.substring(html.indexOf(startMarker), html.indexOf(endMarker));

let jsx = bodyMatch
  .replace(/class=/g, 'className=')
  .replace(/<!--/g, '{/*')
  .replace(/-->/g, '*/}')
  .replace(/<br>/g, '<br />')
  .replace(/<hr>/g, '<hr />')
  .replace(/<img([^>]*[^\/])>/g, '<img$1 />')
  .replace(/<input([^>]*[^\/])>/g, '<input$1 />')
  .replace(/onclick="([^"]+)"/g, '')
  .replace(/data-action="[^"]+"/g, '')
  .replace(/data-fn="[^"]+"/g, '')
  .replace(/data-args="[^"]+"/g, '')
  .replace(/style="([^"]+)"/g, (match, p1) => {
    // Basic style to object converter
    const styleObj = p1.split(';').filter(Boolean).map(s => {
      const [key, value] = s.split(':');
      if (!key || !value) return '';
      const camelKey = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
      return `"${camelKey}": "${value.trim().replace(/"/g, "'")}"`;
    }).join(',');
    return `style={{${styleObj}}}`;
  });

// We need to implement state for Filter Tabs and Accordion
// In JSX, we can do manual replacements to wire up state or just leave it for the agent to fix manually.
// For now we'll write the raw converted JSX and then I will use replace_file_content to wire up React state.

fs.writeFileSync('frontend/src/app/programmes/page.tsx', 
`'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Programmes() {
  const [activeFilter, setActiveFilter] = useState('tous');
  const [activeAcc, setActiveAcc] = useState(0);

  return (
    <main>
      ${jsx}
    </main>
  );
}
`);
console.log('Conversion successful');
