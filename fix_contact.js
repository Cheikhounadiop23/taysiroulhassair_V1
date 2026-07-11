const fs = require('fs');
const pageFile = 'frontend/src/app/contact/page.tsx';

let content = fs.readFileSync(pageFile, 'utf8');

// Remove metadata
content = content.replace(/import \{ Metadata \} from 'next';\r?\n/g, '');
content = content.replace(/export const metadata: Metadata = \{[\s\S]*?\};\r?\n\r?\n/g, '');

// Add use client if not already present
if (!content.startsWith('"use client";')) {
    content = '"use client";\n\n' + content;
}

fs.writeFileSync(pageFile, content);
console.log('Fixed use client and metadata in page.tsx');
