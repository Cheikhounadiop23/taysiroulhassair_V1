const fs = require('fs');

let html = fs.readFileSync('frontend_legacy/daara_taysiroul_hassir_mission.html', 'utf8');

const startMarker = '<!-- ════ HERO ════ -->';
const endMarker = '<!-- ════ FOOTER ════ -->';
let body = html.substring(html.indexOf(startMarker), html.indexOf(endMarker));

// Transform HTML to JSX
body = body.replace(/class=/g, 'className=');
body = body.replace(/<!--/g, '{/*');
body = body.replace(/-->/g, '*/}');
body = body.replace(/<img([^>]+)>/g, (match) => {
    if(match.endsWith('/>')) return match;
    return match.replace(/>$/, ' />');
});
body = body.replace(/<br>/g, '<br />');
body = body.replace(/<hr>/g, '<hr />');
body = body.replace(/style="([^"]+)"/g, ''); // Remove inline styles to be safe, or just leave it. Let's remove them for now.

// Fix Links
body = body.replace(/<a /g, '<Link ').replace(/<\/a>/g, '</Link>');
body = body.replace(/href="index\.html"/g, 'href="/"');
body = body.replace(/href="daara_taysiroul_hassir_programmes\.html"/g, 'href="/programmes"');
body = body.replace(/href="daara_taysiroul_hassir_([a-z_]+)\.html"/g, 'href="/$1"');

// Adapt Content: Replace the 3 general pillars with the 4 sections
// Replace the section "Les 3 Piliers de l'Excellence" with "Les 4 Piliers de l'Institut"
body = body.replace('Les 3 Piliers de <em>l\'Excellence</em>', 'Les 4 Piliers de <em>l\'Institut</em>');
body = body.replace('grid-template-columns: repeat(3, 1fr)', 'grid-template-columns: repeat(4, 1fr)'); // Wait, inline style?

// I'll manually edit the resulting file afterwards since regex for complex HTML blocks is flaky.

const jsx = `
import Link from 'next/link';

export default function Mission() {
  return (
    <main>
      <div className="geo-fixed"></div>
      ${body}
    </main>
  );
}
`;

if (!fs.existsSync('frontend/src/app/mission')) {
  fs.mkdirSync('frontend/src/app/mission', { recursive: true });
}
fs.writeFileSync('frontend/src/app/mission/page.tsx', jsx);
console.log('Created mission page');
