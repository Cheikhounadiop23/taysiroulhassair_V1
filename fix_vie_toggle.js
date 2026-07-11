const fs = require('fs');
let html = fs.readFileSync('frontend/src/app/vie-associative/page.tsx', 'utf8');

// 1. Add useState import if missing
if (!html.includes('import { useState }')) {
    html = html.replace("import Link from 'next/link';", "import Link from 'next/link';\nimport { useState } from 'react';");
}

// 2. Add state inside the component
const componentStart = 'export default function VieAssociative() {';
if (!html.includes('const [openClubs')) {
    html = html.replace(componentStart, componentStart + `
  const [openClubs, setOpenClubs] = useState<Record<string, boolean>>({
    'club-info': true
  });
  const toggleClub = (id: string) => {
    setOpenClubs(prev => ({ ...prev, [id]: !prev[id] }));
  };
`);
}

// 3. Replace <div className="assoc-card open" id="CLUB_ID"> with dynamic class
html = html.replace(/<div className="assoc-card( open)?" id="([^"]+)">/g, (match, p1, p2) => {
    return `<div className={\`assoc-card \${openClubs['${p2}'] ? 'open' : ''}\`} id="${p2}">`;
});

// 4. Add onClick to assoc-header
html = html.replace(/<div className="assoc-header">/g, (match, offset, string) => {
    // We need to find the id of the assoc-card. Let's look backwards from offset
    const substr = string.substring(offset - 150, offset);
    const idMatch = substr.match(/id="([^"]+)"/);
    if (idMatch) {
        return `<div className="assoc-header" onClick={() => toggleClub('${idMatch[1]}')} style={{ cursor: 'pointer' }}>`;
    }
    return match;
});

// 5. Replace the + in assoc-toggle-icon with dynamic sign
html = html.replace(/<div className="assoc-toggle-icon([^"]*)">([^<]+)<\/div>/g, (match, p1, p2, offset, string) => {
    const substr = string.substring(offset - 500, offset);
    const idMatch = substr.match(/id="([^"]+)"/);
    if (idMatch) {
        return `<div className="assoc-toggle-icon${p1}">{openClubs['${idMatch[1]}'] ? '−' : '+'}</div>`;
    }
    return match;
});

fs.writeFileSync('frontend/src/app/vie-associative/page.tsx', html);
console.log('Fixed toggle logic in page.tsx');
