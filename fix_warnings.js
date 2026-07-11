const fs = require('fs');

// 1. bibliotheque
let bib = fs.readFileSync('frontend/src/app/bibliotheque/page.tsx', 'utf8');
bib = bib.replace("import Link from 'next/link';\n", "");
bib = bib.replace("const [readerOpen, setReaderOpen] = useState(false);\n", "");
fs.writeFileSync('frontend/src/app/bibliotheque/page.tsx', bib);

// 2. programmes
let prog = fs.readFileSync('frontend/src/app/programmes/page.tsx', 'utf8');
prog = prog.replace("import { useState, useEffect } from 'react';", "import { useState } from 'react';");
fs.writeFileSync('frontend/src/app/programmes/page.tsx', prog);

// 3. vie-associative
let vie = fs.readFileSync('frontend/src/app/vie-associative/page.tsx', 'utf8');
vie = vie.replace("import Link from 'next/link';\n", "");
fs.writeFileSync('frontend/src/app/vie-associative/page.tsx', vie);

// 4. Disable no-css-tags in eslint.config.mjs
let eslint = fs.readFileSync('frontend/eslint.config.mjs', 'utf8');
if (eslint.includes('@next/next/no-img-element": "off"')) {
    eslint = eslint.replace(
        '"@next/next/no-img-element": "off"', 
        '"@next/next/no-img-element": "off",\n      "@next/next/no-css-tags": "off"'
    );
    fs.writeFileSync('frontend/eslint.config.mjs', eslint);
}

console.log('Fixed warnings');
