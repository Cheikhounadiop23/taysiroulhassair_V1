const fs = require('fs');

// 1. Extract CSS
let css = fs.readFileSync('frontend_legacy/style/daara_taysiroul_hassir_daara.css', 'utf8');
const lines = css.split('\n');
const startIdx = lines.findIndex(l => l.includes('HERO — IMMERSIVE FULL-BLEED'));
let extractedCss = '\n/* ════ DAARA PAGE CSS ════ */\n' + lines.slice(startIdx - 1).join('\n');

// Prefix problematic generic classes to avoid collision
extractedCss = extractedCss.replace(/\.hero/g, '.daara-hero');
extractedCss = extractedCss.replace(/\.section/g, '.daara-section');

fs.appendFileSync('frontend/src/app/globals.css', extractedCss);
console.log('Appended Daara CSS');

// 2. We will generate the page.tsx manually for Daara to ensure the content is correctly adapted (no tech/IT).
