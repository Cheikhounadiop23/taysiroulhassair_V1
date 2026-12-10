// Inspecte l’export PDF du mémoire. Les extractions et mesures produisent des éléments de contrôle de la livraison.

const fs=require('fs'),path=require('path');
const {pathToFileURL}=require('url');
const deps=path.join(process.env.TEMP,'codex-memoire-tools/node_modules');
const canvas=require(path.join(deps,'@napi-rs/canvas'));
Object.assign(globalThis,{DOMMatrix:canvas.DOMMatrix,ImageData:canvas.ImageData,Path2D:canvas.Path2D});
async function main(){
 const pdfjs=await import(pathToFileURL(path.join(deps,'pdfjs-dist/legacy/build/pdf.mjs')).href);
 const figmaEdition=process.argv.includes('--figma');
 const out=path.resolve(__dirname,figmaEdition?'../livraison/maquettes-figma':'../livraison');
 const pdf=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(path.join(out,'Memoire_Daara_Taysiroul_Hassir.pdf'))),useSystemFonts:true,disableFontFace:false}).promise;
 const pages=[];
 for(let n=1;n<=pdf.numPages;n++){
  const page=await pdf.getPage(n);const content=await page.getTextContent();
  const text=content.items.map(i=>i.str).join(' ');
  pages.push({page:n,chars:text.length,text});
 }
 fs.writeFileSync(path.join(out,'controle-pages.json'),JSON.stringify(pages,null,2));
 let selected=process.argv.slice(2).filter(a=>!a.startsWith('--')).map(Number);
 if(!selected.length)selected=figmaEdition?[1,7,...pages.filter(p=>p.text.includes('export Figma')).map(p=>p.page),pdf.numPages]:[1,2,7,10,Math.round(pdf.numPages/2),pdf.numPages];
 for(const n of selected.filter(x=>x>0&&x<=pdf.numPages)){
  const page=await pdf.getPage(n),vp=page.getViewport({scale:1.25}),c=canvas.createCanvas(Math.ceil(vp.width),Math.ceil(vp.height));
  await page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;
  fs.writeFileSync(path.join(out,`apercu-${n}.png`),c.toBuffer('image/png'));
 }
 console.log(JSON.stringify({pages:pdf.numPages,short:pages.filter(p=>p.chars<180).map(p=>({page:p.page,text:p.text})),...(figmaEdition?{figmaPages:pages.filter(p=>p.text.includes('export Figma')).map(p=>p.page),previewed:selected}:{starts:pages.map(p=>({page:p.page,start:p.text.slice(0,140)}))})}));
}
main().catch(e=>{console.error(e);process.exit(1)});
