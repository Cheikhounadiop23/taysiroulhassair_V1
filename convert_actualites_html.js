const fs = require('fs');

let html = fs.readFileSync('frontend_legacy/daara_taysiroul_hassir_actualites.html', 'utf8');

const startStr = '<!-- ═══ HERO ACTUALITÉS ═══ -->';
const endStr = '<!-- ═══ FOOTER ═══ -->';

const startIndex = html.indexOf(startStr);
const endIndex = html.indexOf(endStr);

if (startIndex === -1 || endIndex === -1) {
    console.error('Start or end string not found.');
    process.exit(1);
}

let content = html.substring(startIndex, endIndex);

// Conversions
content = content.replace(/class=/g, 'className=');
content = content.replace(/<!--/g, '{/*');
content = content.replace(/-->/g, '*/}');
content = content.replace(/<br>/g, '<br />');
content = content.replace(/<hr>/g, '<hr />');
content = content.replace(/<img([^>]*)>/g, '<img$1 />');
content = content.replace(/<input([^>]*)>/g, '<input$1 />');

// Style attributes
content = content.replace(/style="([^"]*)"/g, (match, p1) => {
    let styles = p1.split(';').filter(s => s.trim() !== '');
    let styleObj = {};
    styles.forEach(s => {
        let [key, value] = s.split(':');
        if (key && value) {
            key = key.trim();
            value = value.trim();
            // camelCase
            key = key.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
            styleObj[key] = value;
        }
    });
    return `style={${JSON.stringify(styleObj)}}`;
});

// A hrefs
content = content.replace(/<a href="([^"]+)"([^>]*)>/g, (match, href, rest) => {
    if (href.startsWith('http') || href.startsWith('#')) return match;
    let newHref = href;
    if (href === 'index.html') newHref = '/';
    else if (href === 'daara_taysiroul_hassir_daara.html') newHref = '/daara';
    else if (href === 'daara_taysiroul_hassir_mission.html') newHref = '/mission';
    else if (href === 'daara_taysiroul_hassir_programmes.html') newHref = '/programmes';
    else if (href === 'daara_taysiroul_hassir_elearning.html') newHref = '/elearning';
    else if (href === 'daara_taysiroul_hassir_bibliotheque.html') newHref = '/bibliotheque';
    else if (href === 'daara_taysiroul_hassir_vie_associative.html') newHref = '/vie-associative';
    else if (href === 'daara_taysiroul_hassir_actualites.html') newHref = '/actualites';
    else if (href === 'daara_taysiroul_hassir_contact.html') newHref = '/contact';
    else if (href === 'daara_taysiroul_hassir_inscription.html') newHref = '/inscription';
    return `<Link href="${newHref}"${rest}>`;
});
content = content.replace(/<\/a>/g, '</Link>');

// Escape unescaped entities
content = content.replace(/'/g, "&apos;");
// But this replaces all single quotes! Better to leave it since we disabled eslint for unescaped entities!
// Actually, I can just replace the ones inside text nodes if needed, but since eslint is disabled, it's fine! Let's NOT replace them.

// Re-read file without the quotes replace
content = html.substring(startIndex, endIndex);
content = content.replace(/class=/g, 'className=');
content = content.replace(/<!--/g, '{/*');
content = content.replace(/-->/g, '*/}');
content = content.replace(/<br>/g, '<br />');
content = content.replace(/<hr>/g, '<hr />');
content = content.replace(/<img([^>]*)>/g, (match, p1) => {
    if(p1.endsWith('/')) return match;
    return `<img${p1} />`;
});
content = content.replace(/<input([^>]*)>/g, (match, p1) => {
    if(p1.endsWith('/')) return match;
    return `<input${p1} />`;
});
content = content.replace(/style="([^"]*)"/g, (match, p1) => {
    let styles = p1.split(';').filter(s => s.trim() !== '');
    let styleObj = {};
    styles.forEach(s => {
        let [key, value] = s.split(':');
        if (key && value) {
            key = key.trim();
            value = value.trim();
            key = key.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
            styleObj[key] = value;
        }
    });
    return `style={${JSON.stringify(styleObj)}}`;
});
content = content.replace(/<a href="([^"]+)"([^>]*)>/g, (match, href, rest) => {
    if (href.startsWith('http') || href.startsWith('#')) return match;
    let newHref = href;
    if (href === 'index.html') newHref = '/';
    else if (href === 'daara_taysiroul_hassir_daara.html') newHref = '/daara';
    else if (href === 'daara_taysiroul_hassir_mission.html') newHref = '/mission';
    else if (href === 'daara_taysiroul_hassir_programmes.html') newHref = '/programmes';
    else if (href === 'daara_taysiroul_hassir_elearning.html') newHref = '/elearning';
    else if (href === 'daara_taysiroul_hassir_bibliotheque.html') newHref = '/bibliotheque';
    else if (href === 'daara_taysiroul_hassir_vie_associative.html') newHref = '/vie-associative';
    else if (href === 'daara_taysiroul_hassir_actualites.html') newHref = '/actualites';
    else if (href === 'daara_taysiroul_hassir_contact.html') newHref = '/contact';
    else if (href === 'daara_taysiroul_hassir_inscription.html') newHref = '/inscription';
    return `<Link href="${newHref}"${rest}>`;
});
content = content.replace(/<\/a>/g, '</Link>');
content = content.replace(/onclick=/g, 'onClick=');

// Fix the inline <style> injection inside HTML or <defs> or unclosed tags.
// Are there any svg defs or anything complex? If yes, it's safer to just write the file and let me fix manually if any errors.

let pageTsx = `import Link from 'next/link';

export default function Actualites() {
  return (
    <main className="page-actualites">
      ${content}
    </main>
  );
}
`;

fs.writeFileSync('frontend/src/app/actualites/page.tsx', pageTsx);
console.log('Created page.tsx');
