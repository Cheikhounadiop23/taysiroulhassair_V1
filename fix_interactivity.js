const fs = require('fs');
let code = fs.readFileSync('frontend/src/app/programmes/page.tsx', 'utf8');

const filters = ['tous', 'islamique', 'informatique', 'integre', 'bts', 'licence', 'master'];
let filterIdx = 0;
code = code.replace(/<button className="filter-tab( active)?"   >/g, () => {
  const f = filters[filterIdx++];
  return `<button className={\`filter-tab \${activeFilter === '${f}' ? 'active' : ''}\`} onClick={() => setActiveFilter('${f}')}>`;
});

let accIdx = 0;
code = code.replace(/<div className="acc-item( active)?"   >/g, () => {
  const i = accIdx++;
  return `<div className={\`acc-item \${activeAcc === ${i} ? 'active' : ''}\`} onClick={() => setActiveAcc(${i})}>`;
});

let panelIdx = 0;
code = code.replace(/<div id="panel-\d+" className="accordion-panel( visible)?">/g, () => {
  const i = panelIdx++;
  return `<div id={\`panel-${i}\`} className={\`accordion-panel \${activeAcc === ${i} ? 'visible' : ''}\`}>`;
});

fs.writeFileSync('frontend/src/app/programmes/page.tsx', code);
console.log('Fixed interactivity in page.tsx');
