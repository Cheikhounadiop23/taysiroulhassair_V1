const fs = require('fs');
let html = fs.readFileSync('frontend/src/app/vie-associative/page.tsx', 'utf8');

// Add activeNav state
const stateStart = `const [openClubs, setOpenClubs] = useState<Record<string, boolean>>({`;
if (!html.includes('const [activeNav')) {
    html = html.replace(stateStart, `const [activeNav, setActiveNav] = useState('club-info');\n  ` + stateStart);
}

// Map of href to id
const navMap = [
    'club-info',
    'club-coran',
    'club-nafaa',
    'club-debat',
    'club-sport',
    'club-arts'
];

navMap.forEach(id => {
    // Replace <a href="#club-info" className="club-nav-btn active"> or without active
    const regex = new RegExp(`<a href="#${id}" className="club-nav-btn(?: active)?"`, 'g');
    html = html.replace(regex, `<a href="#${id}" className={\`club-nav-btn \${activeNav === '${id}' ? 'active' : ''}\`} onClick={() => setActiveNav('${id}')}`);
});

fs.writeFileSync('frontend/src/app/vie-associative/page.tsx', html);
console.log('Fixed nav active state');
