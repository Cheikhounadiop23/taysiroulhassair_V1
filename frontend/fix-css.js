const fs = require('fs');
let css = fs.readFileSync('src/app/globals.css', 'utf-8');

css = css.replace('.daara-taysiroul-hassir-vie-associative-inl-047{border-color:rgba(244,114,182,0.15);}\r\n.gb-8', '.gb-8');
css = css.replace('.daara-taysiroul-hassir-vie-associative-inl-047{border-color:rgba(244,114,182,0.15);}\n.gb-8', '.gb-8');

const corruptBlockRegex = /\.daara-taysiroul-hassir-vie-associative-inl-046[\s\S]*?\.daara-taysiroul-hassir-vie-associative-inl-048/;
css = css.replace(corruptBlockRegex, `.daara-taysiroul-hassir-vie-associative-inl-046{color:var(--c4);border-color:rgba(244,114,182,0.2);}\n.daara-taysiroul-hassir-vie-associative-inl-047{border-color:rgba(244,114,182,0.15);}\n.daara-taysiroul-hassir-vie-associative-inl-048`);

const targetHeroH1Regex = /\.hero-h1\{\s*font-family:'Cormorant Garamond',serif;\s*font-size:clamp\(2rem,3\.8vw,3\.4rem\);font-weight:700;color:var\(--white\);\s*line-height:1\.08;margin-bottom:18px;\s*animation:fadeUp 0\.9s ease 0\.2s both;\s*\}/;

const correctHeroH1 = `.hero-h1{
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(2rem,3.8vw,3.4rem);font-weight:700;color:var(--white);
  line-height:1.08;margin-bottom:18px;
  word-break: break-word; overflow-wrap: break-word; hyphens: auto;
  animation:fadeUp 0.9s ease 0.2s both;
}`;

css = css.replace(targetHeroH1Regex, correctHeroH1);

fs.writeFileSync('src/app/globals.css', css);
console.log('Fixed CSS');
