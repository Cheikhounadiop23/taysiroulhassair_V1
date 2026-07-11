const fs = require('fs');
let css = fs.readFileSync('src/app/globals.css', 'utf-8');
const lines = css.split('\n');

for(let i=0; i<lines.length; i++){
   if(lines[i].includes('.hero-breaking::before')){
      if(lines[i+1].includes('.hero-h1{')){
         lines.splice(i+1, 7, 
            ".hero-main .hero-h1{",
            "  font-family:'Cormorant Garamond',serif;",
            "  font-size:clamp(1.8rem, 2.8vw, 2.6rem);font-weight:700;color:var(--white);",
            "  line-height:1.1;margin-bottom:18px;",
            "  animation:fadeUp 0.9s ease 0.2s both;",
            "}",
            ".hero-main .hero-h1 em{font-style:italic;color:var(--gold-l);display:inline !important;}"
         );
         break;
      }
   }
}

fs.writeFileSync('src/app/globals.css', lines.join('\n'));
