const fs = require('fs');
let html = fs.readFileSync('frontend/src/app/vie-associative/page.tsx', 'utf8');

const clubIds = ['club-info', 'club-coran', 'club-nafaa', 'club-debat', 'club-sport', 'club-arts'];

clubIds.forEach(id => {
    html = html.replace(`{openClubs['${id}'] ? '−' : '+'}`, '+');
});

fs.writeFileSync('frontend/src/app/vie-associative/page.tsx', html);
console.log('Reverted to +');
