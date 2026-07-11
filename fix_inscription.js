const fs = require('fs');
const path = require('path');

// 1. Copy and convert encoding for common.js
let commonJs = fs.readFileSync('frontend_legacy/common.js', 'latin1');
// Convert typical windows-1252 to utf8 is done automatically when we write as utf8 if we read it as latin1.
// But some chars might be off, let's fix the most common ones just in case:
commonJs = Buffer.from(commonJs, 'latin1').toString('utf8');
// wait, reading as latin1 returns a string with character codes 0-255. Writing it as utf8 writes the correct utf8 bytes.
fs.mkdirSync('frontend/public/script', { recursive: true });
fs.writeFileSync('frontend/public/common.js', fs.readFileSync('frontend_legacy/common.js', 'latin1'), 'utf8');

// 2. Copy and convert inscription.js
let inscrJs = fs.readFileSync('frontend_legacy/script/daara_taysiroul_hassir_inscription.js', 'latin1');
// Fix some broken chars manually if needed, but latin1 to utf8 is usually enough.
fs.writeFileSync('frontend/public/script/daara_taysiroul_hassir_inscription.js', inscrJs, 'utf8');

// 3. Update page.tsx
const pageFile = 'frontend/src/app/inscription/page.tsx';
let pageContent = fs.readFileSync(pageFile, 'utf8');

// Remove the useEffect I injected
pageContent = pageContent.replace(/useEffect\(\(\) => \{[\s\S]*?\}, \[\]\);/, '');
// Also remove the import { useEffect }
pageContent = pageContent.replace(/import \{ useEffect \} from 'react';/, "import Script from 'next/script';");

// Insert the Scripts before the closing div
pageContent = pageContent.replace(/<\/div>\s*$/i, `
      <Script src="/common.js" strategy="lazyOnload" />
      <Script src="/script/daara_taysiroul_hassir_inscription.js" strategy="lazyOnload" />
    </div>
`);

fs.writeFileSync(pageFile, pageContent);
console.log('Inscription fixed!');
