const fs = require('fs');
const css = fs.readFileSync('./src/app/globals.css', 'utf8');
const lines = css.split('\n');

const keywords = ['.hero-sidebar', '.hero-main', '.actualites-hero-section'];
const results = [];

lines.forEach((line, i) => {
    if (keywords.some(k => line.includes(k))) {
        // extract context
        const start = Math.max(0, i - 5);
        const end = Math.min(lines.length - 1, i + 10);
        results.push(`--- Line ${i + 1} ---`);
        results.push(lines.slice(start, end).join('\n'));
    }
});

console.log(results.join('\n'));
