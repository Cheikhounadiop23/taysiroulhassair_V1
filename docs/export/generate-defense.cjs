const fs=require('fs'),path=require('path');
const deps=path.join(process.env.TEMP,'codex-memoire-tools/node_modules');
const {Document,Paragraph,TextRun,Packer,Header,Footer,PageNumber,AlignmentType,HeadingLevel,BorderStyle}=require(path.join(deps,'docx'));
const md=require(path.join(deps,'markdown-it'))();
const root=path.resolve(__dirname,'../..');
const source=fs.readFileSync(path.join(root,'docs/preparation-soutenance.md'),'utf8');
const tokens=md.parse(source,{}),children=[];
let list=0,ordered=false,number=0;
function runs(t){let bold=false;const result=[];for(const c of t.children||[]){if(c.type==='strong_open')bold=true;else if(c.type==='strong_close')bold=false;else if(c.type==='text'||c.type==='code_inline')result.push(new TextRun({text:c.content,bold}));else if(c.type==='softbreak')result.push(new TextRun(' '));}return result;}
for(let i=0;i<tokens.length;i++){
 const t=tokens[i];
 if(t.type==='heading_open'){
  const level=Number(t.tag.slice(1)),text=tokens[++i].content;
  children.push(new Paragraph({heading:level===1?HeadingLevel.TITLE:level===2?HeadingLevel.HEADING_1:HeadingLevel.HEADING_2,pageBreakBefore:level===2,children:[new TextRun(text)]}));
 }else if(t.type==='bullet_list_open'||t.type==='ordered_list_open'){list++;ordered=t.type==='ordered_list_open';number=0;}
 else if(t.type==='bullet_list_close'||t.type==='ordered_list_close'){list--;}
 else if(t.type==='list_item_open'){number++;}
 else if(t.type==='paragraph_open'){
  const inline=tokens[++i];const r=runs(inline);
  if(list)r.unshift(new TextRun({text:ordered?`${number}. `:'• ',color:'173C32'}));
  children.push(new Paragraph({children:r,keepNext:inline.content.startsWith('**')&&!list,spacing:{after:140,line:300},...(list?{indent:{left:260,hanging:200}}:{})}));
 }
}
const document=new Document({title:'Préparation de la soutenance — Daara Taysiroul Hassir',description:'Guide personnel de préparation à l’oral, distinct du mémoire.',styles:{default:{document:{run:{font:'Calibri',size:23,color:'28352F'},paragraph:{widowControl:true}}},paragraphStyles:[
 {id:'Title',name:'Title',basedOn:'Normal',run:{font:'Cambria',size:46,color:'173C32',bold:true},paragraph:{spacing:{before:500,after:500},keepNext:true}},
 {id:'Heading1',name:'heading 1',basedOn:'Normal',run:{font:'Cambria',size:34,color:'173C32',bold:true},paragraph:{keepNext:true,spacing:{before:200,after:320}}},
 {id:'Heading2',name:'heading 2',basedOn:'Normal',run:{font:'Calibri',size:27,color:'173C32',bold:true},paragraph:{keepNext:true,spacing:{before:220,after:140}}}
]},sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1300,bottom:1300,left:1417,right:1417,header:600,footer:600}}},headers:{default:new Header({children:[new Paragraph({border:{bottom:{style:BorderStyle.SINGLE,color:'B59952',size:6,space:8}},children:[new TextRun({text:'PRÉPARATION PERSONNELLE  /  SOUTENANCE',font:'Calibri',size:17,color:'63716A'})]})]})},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.RIGHT,children:[new TextRun({text:'DAARA TAYSIROUL HASSIR  •  ',size:17,color:'63716A'}),new TextRun({children:[PageNumber.CURRENT],size:18,color:'173C32'})]})]})},children}]});
const out=path.join(root,'docs/livraison/preparation-soutenance');fs.mkdirSync(out,{recursive:true});
Packer.toBuffer(document).then(data=>{fs.writeFileSync(path.join(out,'Guide_soutenance.docx'),data);console.log('Guide Word généré.');}).catch(e=>{console.error(e);process.exit(1)});
