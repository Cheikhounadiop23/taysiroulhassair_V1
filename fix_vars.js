const fs = require('fs');
let css = fs.readFileSync('frontend/src/app/globals.css', 'utf8');
const extraRootVars = `
  /* Programmes specific variables */
  --bg-dark:      #091510;
  --bg-card:      #112318;
  --bg-card2:     #0f1e14;
  --green-mid:    #1a5c32;
  --green-rich:   #1e7a3d;
  --green-bright: #22a04a;
  --gold-light:   #e6c97a;
  --gold-pale:    #f5e9c8;
  --gold-dim:     rgba(200,169,75,0.18);
  --cream:        #faf6ee;
  --text-main:    rgba(255,255,255,0.88);
  --text-muted:   rgba(255,255,255,0.45);
  --text-faint:   rgba(255,255,255,0.22);
  --border-bright:rgba(200,169,75,0.45);
  --shadow:       0 24px 80px rgba(0,0,0,0.55);
`;

css = css.replace(':root{', ':root{\n' + extraRootVars);
fs.writeFileSync('frontend/src/app/globals.css', css);
console.log('Variables injected');
