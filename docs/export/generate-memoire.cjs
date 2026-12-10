// Transforme le brouillon Markdown et ses captures en document Word. Le traitement interprète les jetons Markdown, construit les paragraphes et tableaux, puis écrit la livraison.

// Generate the designed Word document from the existing manuscript; source remains untouched.
const fs = require('fs');
const path = require('path');
const deps = path.join(process.env.TEMP, 'codex-memoire-tools/node_modules');
const d = require(path.join(deps, 'docx'));
const md = require(path.join(deps, 'markdown-it'))({html:false});
const sharp = require('../../frontend/node_modules/sharp');
const root = path.resolve(__dirname, '../..');
const charteEdition = process.argv.includes('--charte');
const figmaEdition = charteEdition || process.argv.includes('--figma');
const revisedEdition = figmaEdition || process.argv.includes('--revised');
const deployedEdition = revisedEdition || process.argv.includes('--deployed');
const personalEdition = deployedEdition || process.argv.includes('--personal');
const finalEdition = personalEdition || process.argv.includes('--final');
const sourceName = personalEdition ? 'docs/memoire-voix-personnelle.md' : finalEdition ? 'docs/memoire-redaction-finalisee.md' : 'docs/memoire-brouillon.md';
const out = path.join(root, charteEdition ? 'docs/livraison/charte-et-prototype' : figmaEdition ? 'docs/livraison/maquettes-figma' : revisedEdition ? 'docs/livraison/corrections-encadreur' : deployedEdition ? 'docs/livraison/deploiement-2026-12-03' : personalEdition ? 'docs/livraison/voix-personnelle' : finalEdition ? 'docs/livraison/version-finalisee' : 'docs/livraison');
const source = fs.readFileSync(path.join(root,sourceName),'utf8');
const {Document,Paragraph,TextRun,Table,TableRow,TableCell,ImageRun,Header,Footer,PageNumber,TableOfContents,Packer,AlignmentType,HeadingLevel,BorderStyle,WidthType,NumberFormat:PageNumberFormat,SectionType,SimpleField} = d;
const green='173C32', gold='B59952', ink='28352F', muted='63716A';
const W=9072;
const run=(text,o={})=>new TextRun({text,...o});
const p=(text,o={})=>new Paragraph({children:[run(text)],...o});
const rule={bottom:{color:gold,style:BorderStyle.SINGLE,size:8,space:10}};
function inline(token,extra={}) {
 const parts=[];let bold=false,italics=false;
 for(const c of token.children||[]) {
  if(c.type==='strong_open')bold=true; else if(c.type==='strong_close')bold=false;
  else if(c.type==='em_open')italics=true; else if(c.type==='em_close')italics=false;
  else if(c.type==='softbreak')parts.push(run(' ',extra));
  else if(c.type==='hardbreak')parts.push(new TextRun({break:1,...extra}));
  else if(c.type==='text'||c.type==='code_inline')parts.push(run(c.content,{bold,italics,...extra,...(c.type==='code_inline'?{font:'Consolas',size:20}:{})}));
 }
 return parts;
}
const caption=(text,kind='FigureCaption')=>new Paragraph({style:kind,children:[run(text)]});
function figureCaption(children) {
 const text=children.filter(t=>t.type==='text'||t.type==='code_inline').map(t=>t.content).join('');
 const split=text.indexOf(' Source :');
 if(split<0)return [caption(text)];
 return [new Paragraph({style:'FigureCaption',keepNext:true,spacing:{after:40},children:[run(text.slice(0,split))]}),
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:200,line:240},keepLines:true,children:[run(text.slice(split+1),{font:'Calibri',size:19,color:muted,italics:true})]})];
}
let imageCount=0,tableCount=0;
async function parse(text,{prelim=false}={}) {
 const tokens=md.parse(text,{}), result=[];
 let quote=0,list=0,ordered=false,item=0,chapter=0,localTable=0;
 for(let i=0;i<tokens.length;i++) {
  const t=tokens[i];
  if(t.type==='blockquote_open'){quote++;continue;}
  if(t.type==='blockquote_close'){quote--;continue;}
  if(t.type==='bullet_list_open'||t.type==='ordered_list_open'){list++;ordered=t.type==='ordered_list_open';item=0;continue;}
  if(t.type==='bullet_list_close'||t.type==='ordered_list_close'){list--;continue;}
  if(t.type==='list_item_open'){item++;continue;}
  if(t.type==='heading_open') {
   const level=Number(t.tag.slice(1)),title=tokens[++i].content;
   if(level===2) {
    const match=title.match(/^Chapitre (\d+) — (.+)$/);
    chapter=match?Number(match[1]):chapter;localTable=0;
    if(match)result.push(new Paragraph({pageBreakBefore:true,spacing:{before:400,after:120},children:[run('CHAPITRE '+match[1].padStart(2,'0'),{font:'Calibri',size:22,bold:true,color:gold,characterSpacing:50})]}));
    result.push(new Paragraph({heading:HeadingLevel.HEADING_1,pageBreakBefore:!match,border:rule,spacing:{before:match?0:400,after:440},children:[run(title)]}));
   } else result.push(new Paragraph({heading:level===3?HeadingLevel.HEADING_2:HeadingLevel.HEADING_3,children:[run(title)]}));
   continue;
  }
  if(t.type==='table_open') {
   const rows=[];let cells=[],header=false;
   while(++i<tokens.length&&tokens[i].type!=='table_close'){
    const x=tokens[i];
    if(x.type==='thead_open')header=true;if(x.type==='thead_close')header=false;
    if(x.type==='tr_open')cells=[];
    if(x.type==='inline')cells.push(x);
    if(x.type==='tr_close')rows.push({cells,header});
   }
   tableCount++;localTable++;
   const first=rows[0].cells.map(c=>c.content).join(' ');
   let title=first.includes('Sigle')?'Sigles et abréviations':first.includes('Section')?'Organisation de l’offre de formation':first.includes('Acteur')?'Acteurs et besoins':first.includes('Scénario')?'Scénarios de vérification fonctionnelle':first.includes('Élément')?'Éléments graphiques et points de contrôle':first.includes('exigence')||first.includes('Exigence')?'Exigences du projet':'Synthèse des besoins et observations';
   if(first.includes('Exigence de qualité'))title='Exigences non fonctionnelles';
   else if(first.includes('Exigence')&&first.includes('Priorité'))title='Exigences fonctionnelles';
   if(chapter)result.push(caption(`Tableau ${chapter}.${localTable} — ${title}`,'TableCaption'));
   const cols=rows[0].cells.length;
   const widths=cols===4?[850,2300,2300,3622]:cols===3?[1700,3400,3972]:[2300,6772];
   result.push(new Table({width:{size:W,type:WidthType.DXA},columnWidths:widths,
    rows:rows.map((row,n)=>new TableRow({tableHeader:row.header,children:row.cells.map((cell,j)=>new TableCell({width:{size:widths[j],type:WidthType.DXA},shading:{fill:row.header?green:n%2?'F2F5F1':'FFFFFF'},margins:{top:110,bottom:110,left:130,right:130},borders:{top:{style:BorderStyle.SINGLE,size:2,color:'DCE3DD'},bottom:{style:BorderStyle.SINGLE,size:2,color:'DCE3DD'},left:{style:BorderStyle.NONE},right:{style:BorderStyle.NONE}},children:[new Paragraph({spacing:{after:30,line:260},children:inline(cell,{font:'Calibri',size:21,color:row.header?'FFFFFF':ink,bold:row.header})})]}))}))}));
   result.push(p('',{spacing:{after:100}}));continue;
  }
  if(t.type==='paragraph_open') {
   const content=tokens[++i];if(content.type!=='inline')continue;
   const img=content.children?.find(x=>x.type==='image');
   if(img) {
    const imgPath=path.resolve(root,'docs',img.attrGet('src'));
    const data=fs.readFileSync(imgPath),meta=await sharp(data).metadata();
    const maxW=605,maxH=img.attrGet('src').startsWith('figures/figma/') ? 650 : revisedEdition ? 770 : 610,scale=Math.min(maxW/meta.width,maxH/meta.height);
    result.push(new Paragraph({alignment:AlignmentType.CENTER,keepNext:true,spacing:{before:220,after:100},children:[new ImageRun({type:'png',data,transformation:{width:Math.round(meta.width*scale),height:Math.round(meta.height*scale)},altText:{title:img.content,description:img.content,name:path.basename(imgPath)}})]}));
    const following=content.children.slice(content.children.indexOf(img)+1);
    if(following.some(c=>c.type==='text'&&c.content.includes('Figure ')))result.push(...figureCaption(following));
    imageCount++;continue;
   }
   if(/^\*?Figure \d/.test(content.content)) {
    result.push(...figureCaption(content.children));continue;
   }
   const options={alignment:list||quote?AlignmentType.LEFT:AlignmentType.JUSTIFIED,children:inline(content)};
   if(chapter===2||(finalEdition&&chapter===1))options.spacing={after:80,line:360};
   if(list) {options.indent={left:320,hanging:220};options.children.unshift(run(ordered?`${item}. `:'• ',{color:green}));}
   if(quote)Object.assign(options,{style:'EditorialNote',shading:{fill:'F7F3E7'},border:{left:{color:gold,style:BorderStyle.SINGLE,size:12,space:10}},indent:{left:160,right:120}});
   result.push(new Paragraph(options));
  }
 }
 return result;
}
async function main(){
 fs.mkdirSync(out,{recursive:true});
 const logo=await sharp(path.join(root,'frontend/public/Fichier 5.svg')).resize(360,360).png().toBuffer();
 const cover=[
  p('ISI  •  DIOURBEL',{alignment:AlignmentType.CENTER,spacing:{before:120,after:120},children:[run('ISI  •  DIOURBEL',{font:'Calibri',size:28,color:green,bold:true,characterSpacing:40})]}),
  p('INSTITUT SUPÉRIEUR D’INFORMATIQUE DE DIOURBEL',{alignment:AlignmentType.CENTER,style:'CoverSmall'}),
  p('Licence 3 — Infographie et Multimédia',{alignment:AlignmentType.CENTER,style:'CoverSmall'}),
  p('MÉMOIRE DE FIN D’ÉTUDES',{alignment:AlignmentType.CENTER,spacing:{before:400,after:220},border:rule,children:[run('MÉMOIRE DE FIN D’ÉTUDES',{font:'Calibri',size:22,bold:true,color:gold,characterSpacing:40})]}),
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:160,after:200},children:[new ImageRun({type:'png',data:logo,transformation:{width:80,height:80}})]}),
  p('Conception de l’identité visuelle et des interfaces',{alignment:AlignmentType.CENTER,spacing:{before:180,after:200,line:620,lineRule:'exact'},children:[run('Conception de l’identité visuelle et des interfaces',{font:'Cambria',size:50,bold:true,color:green})]}),
  p('d’une plateforme web d’information et de préinscription',{alignment:AlignmentType.CENTER,spacing:{after:260,line:350},children:[run('d’une plateforme web d’information et de préinscription',{font:'Cambria',size:30,color:ink})]}),
  p('DAARA TAYSIROUL HASSIR',{alignment:AlignmentType.CENTER,spacing:{after:80},children:[run('DAARA TAYSIROUL HASSIR',{font:'Calibri',size:26,bold:true,color:gold,characterSpacing:30})]}),
  p('Touba · Sénégal',{alignment:AlignmentType.CENTER,style:'CoverSmall',spacing:{after:380}}),
  p('Présenté par : [Nom et prénom de l’étudiant]',{style:'CoverSmall'}),
  p('Sous la direction de : [Nom et fonction de l’encadrant académique]',{style:'CoverSmall'}),
  p('Année universitaire : [à confirmer auprès de l’ISI]',{style:'CoverSmall'}),
  p('Date de soutenance : [à compléter]',{style:'CoverSmall'}),
  p('',{alignment:AlignmentType.CENTER,spacing:{before:300},children:[run(finalEdition ? 'CONCEPTION GRAPHIQUE  •  INTERFACES WEB' : 'VERSION DE RELECTURE  •  1er décembre 2026',{font:'Calibri',size:18,color:muted,characterSpacing:15})]})
 ];
 const prelim=[];
 const lim=source.slice(source.indexOf('### Dédicace'),source.indexOf('## Introduction générale'));
 const chunks=lim.split(/(?=^### )/m).filter(x=>x.trim());
 for(const chunk of chunks){
  const [heading,...rest]=chunk.split('\n');let title=heading.replace(/^### /,'').replace(' (facultative)','').replace(' — proposition à personnaliser','').replace('Liste provisoire des sigles','Sigles et abréviations');
  if(title.includes('Liste prévisionnelle des figures')||title.includes('Liste prévisionnelle des tableaux')||title==='Liste des figures'||title==='Liste des tableaux'||title.includes('Table des matières'))continue;
  prelim.push(new Paragraph({heading:HeadingLevel.HEADING_1,pageBreakBefore:prelim.length>0,border:rule,spacing:{before:300,after:400},children:[run(title)]}));
  prelim.push(...await parse(rest.join('\n'),{prelim:true}));
 }
 prelim.push(new Paragraph({heading:HeadingLevel.HEADING_1,pageBreakBefore:true,border:rule,text:'Table des matières'}));
 prelim.push(new TableOfContents('Table des matières',{hyperlink:true,headingStyleRange:'1-2'}));
 for(const [title,style] of [['Liste des figures','FigureCaption'],['Liste des tableaux','TableCaption']]){
  prelim.push(new Paragraph({heading:HeadingLevel.HEADING_1,pageBreakBefore:true,border:rule,text:title}));
  prelim.push(new Paragraph({children:[new SimpleField(`TOC \\h \\z \\t "${style};1"`)]}));
 }
 const body=await parse(source.slice(source.indexOf('## Introduction générale')));
 // Avoid a redundant break at the start of a new section.
 const props={page:{size:{width:11906,height:16838},margin:{top:1417,bottom:1417,left:1559,right:1275,header:650,footer:650}}};
 const header=new Header({children:[new Paragraph({border:{bottom:{color:'D7DFD8',style:BorderStyle.SINGLE,size:4,space:8}},children:[run('ISI DIOURBEL',{font:'Calibri',size:16,bold:true,color:green}),run('   /   INFOGRAPHIE & MULTIMÉDIA',{font:'Calibri',size:16,color:muted})]})]});
 const footer=new Footer({children:[new Paragraph({alignment:AlignmentType.RIGHT,children:[run('DAARA TAYSIROUL HASSIR   •   ',{font:'Calibri',size:16,color:muted}),new TextRun({children:[PageNumber.CURRENT],font:'Calibri',size:18,bold:true,color:green})]})]});
 const styles={default:{document:{run:{font:'Cambria',size:24,color:ink},paragraph:{spacing:{after:120,line:360},widowControl:true}}},paragraphStyles:[
  {id:'Heading1',name:'heading 1',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:'Cambria',size:38,color:green,bold:true},paragraph:{keepNext:true,outlineLevel:0,spacing:{before:360,after:260,line:440}}},
  {id:'Heading2',name:'heading 2',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:'Calibri',size:28,color:green,bold:true},paragraph:{keepNext:true,outlineLevel:1,spacing:{before:300,after:160,line:330}}},
  {id:'Heading3',name:'heading 3',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:'Calibri',size:25,color:green,bold:true},paragraph:{keepNext:true,outlineLevel:2,spacing:{before:220,after:120}}},
  {id:'CoverSmall',name:'CoverSmall',basedOn:'Normal',run:{font:'Calibri',size:22,color:ink},paragraph:{spacing:{after:100,line:280}}},
  {id:'EditorialNote',name:'EditorialNote',basedOn:'Normal',run:{font:'Calibri',size:20,color:muted},paragraph:{spacing:{before:100,after:180,line:280}}},
  {id:'FigureCaption',name:'FigureCaption',basedOn:'Normal',run:{font:'Calibri',size:20,color:muted},paragraph:{alignment:AlignmentType.CENTER,spacing:{after:240,line:260},keepLines:true}},
  {id:'TableCaption',name:'TableCaption',basedOn:'Normal',run:{font:'Calibri',size:21,bold:true,color:green},paragraph:{keepNext:true,spacing:{before:180,after:100,line:260}}},
  ...[1,2].map(n=>({id:'TOC'+n,name:'toc '+n,basedOn:'Normal',run:{font:'Calibri',size:charteEdition?21:n===1?23:21,color:n===1?green:ink},paragraph:{spacing:{after:charteEdition?20:40,line:charteEdition?230:250},indent:{left:n===2?250:0}}}))
 ]};
 const document=new Document({title:'Mémoire — Daara Taysiroul Hassir',subject:'Licence 3 — Infographie et Multimédia — ISI Diourbel',creator:'Auteur du mémoire',description:finalEdition?'Mémoire : identité visuelle et conception des interfaces de Daara Taysiroul Hassir.':'Version de relecture mise en page à partir du manuscrit et des captures fournis.',styles,features:{updateFields:true},sections:[
  {properties:{...props},children:cover},
  {properties:{...props,type:SectionType.NEXT_PAGE,page:{...props.page,pageNumbers:{start:1,formatType:PageNumberFormat.LOWER_ROMAN}}},headers:{default:header},footers:{default:footer},children:prelim},
  {properties:{...props,type:SectionType.NEXT_PAGE,page:{...props.page,pageNumbers:{start:1,formatType:PageNumberFormat.DECIMAL}}},headers:{default:header},footers:{default:footer},children:body}
 ]});
 const dest=path.join(out,'Memoire_Daara_Taysiroul_Hassir.docx');
 fs.writeFileSync(dest,await Packer.toBuffer(document));
 fs.writeFileSync(path.join(out,'controle-generation.json'),JSON.stringify({source:sourceName,images:imageCount,tables:tableCount,generated:dest},null,2));
 console.log(JSON.stringify({file:dest,images:imageCount,tables:tableCount}));
}
main().catch(e=>{console.error(e);process.exit(1)});
