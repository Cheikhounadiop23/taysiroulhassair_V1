const fs = require('fs');
let html = fs.readFileSync('frontend/src/app/vie-associative/page.tsx', 'utf8');

const clubIds = ['club-info', 'club-coran', 'club-nafaa', 'club-debat', 'club-sport', 'club-arts'];

clubIds.forEach(id => {
    const idIdx = html.indexOf(`id="${id}"`);
    if (idIdx !== -1) {
        const toggleIdx = html.indexOf('assoc-toggle-icon', idIdx);
        const plusIdx = html.indexOf('+', toggleIdx);
        if (plusIdx !== -1 && plusIdx < toggleIdx + 150) {
            html = html.substring(0, plusIdx) + `{openClubs['${id}'] ? '−' : '+'}` + html.substring(plusIdx + 1);
        }
    }
});

fs.writeFileSync('frontend/src/app/vie-associative/page.tsx', html);
console.log('Fixed toggle plus icons');
