const fs = require('fs');
let html = fs.readFileSync('frontend/src/app/vie-associative/page.tsx', 'utf8');

// 1. Add state for selected club
const stateStart = `const [openClubs, setOpenClubs] = useState<Record<string, boolean>>({`;
if (!html.includes('const [selectedClub')) {
    html = html.replace(stateStart, `const [selectedClub, setSelectedClub] = useState('Al-Mubtakir');\n  ` + stateStart);
}

// 2. Make club-choice interactive
const clubs = ['Al-Mubtakir', 'Halqat Taysiroul Hassir', 'Nafâa', 'Al-Fasaha', 'Al-Quwwa', 'Zakhraf'];

clubs.forEach(club => {
    // We look for <div className="club-choice"> or <div className="club-choice selected">
    // followed by innerHTML that contains the club name in <div className="cc-name">CLUB_NAME</div>
    // This regex matches the opening div and up to cc-name
    const regex = new RegExp(`(<div className="club-choice(?: selected)?")([\\s\\S]*?<div className="cc-name">${club}</div>)`, 'g');
    html = html.replace(regex, (match, p1, p2) => {
        return `<div className={\`club-choice \${selectedClub === '${club}' ? 'selected' : ''}\`} onClick={() => setSelectedClub('${club}')} style={{cursor: 'pointer'}}` + p2;
    });
});

// 3. Update the form title to use the state
html = html.replace(
    '<div className="join-form-title">Rejoindre <span id="selected-club-name">Al-Mubtakir</span></div>',
    '<div className="join-form-title">Rejoindre <span id="selected-club-name">{selectedClub}</span></div>'
);

fs.writeFileSync('frontend/src/app/vie-associative/page.tsx', html);
console.log('Fixed club choice logic');
