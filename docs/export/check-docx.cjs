// Analyse locale du fichier DOCX du mémoire. Les contrôles extraient sa structure pour comparer le résultat généré aux éléments attendus.

const fs=require('fs'),path=require('path'),crypto=require('crypto');
const z=require(path.join(process.env.TEMP,'codex-memoire-tools/node_modules/fflate'));
const root=path.resolve(__dirname,'../..');
const finalEdition=process.argv.includes('--final');
const charteEdition=process.argv.includes('--charte');
const figmaEdition=charteEdition||process.argv.includes('--figma');
const revisedEdition=figmaEdition||process.argv.includes('--revised');
const deployedEdition=revisedEdition||process.argv.includes('--deployed');
const personalEdition=deployedEdition||process.argv.includes('--personal');
const file=path.join(root,charteEdition?'docs/livraison/charte-et-prototype/Memoire_Daara_Taysiroul_Hassir.docx':figmaEdition?'docs/livraison/maquettes-figma/Memoire_Daara_Taysiroul_Hassir.docx':revisedEdition?'docs/livraison/corrections-encadreur/Memoire_Daara_Taysiroul_Hassir.docx':deployedEdition?'docs/livraison/deploiement-2026-12-03/Memoire_Daara_Taysiroul_Hassir.docx':personalEdition?'docs/livraison/voix-personnelle/Memoire_Daara_Taysiroul_Hassir.docx':finalEdition?'docs/livraison/version-finalisee/Memoire_Daara_Taysiroul_Hassir.docx':'docs/livraison/Memoire_Daara_Taysiroul_Hassir.docx');
const archive=z.unzipSync(fs.readFileSync(file));
const xml=new TextDecoder().decode(archive['word/document.xml']);
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
const hashes=new Set(Object.entries(archive).filter(([k])=>k.startsWith('word/media/')).map(([,v])=>hash(v)));
const source=fs.readFileSync(path.join(root,personalEdition?'docs/memoire-voix-personnelle.md':finalEdition?'docs/memoire-redaction-finalisee.md':'docs/memoire-brouillon.md'),'utf8');
let count=0;
for(const m of source.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)){
 if(!hashes.has(hash(fs.readFileSync(path.join(root,'docs',m[1])))))throw Error('Image modifiée ou absente : '+m[1]);
 count++;
}
if(xml.includes('Aucune entrée')||xml.includes('Erreur !'))throw Error('Erreur dans les champs Word');
const captions=(xml.match(/w:pStyle w:val="FigureCaption"/g)||[]).length;
const expected=[...source.matchAll(/^\*Figure ([\d.]+) — /gm)].map(m=>m[1]);
if(captions!==expected.length || new Set(expected).size!==expected.length)throw Error('Légendes absentes ou dupliquées : '+captions);
const delivered=path.join(process.env.USERPROFILE,'Downloads/Memoire',charteEdition?'Memoire_Daara_Taysiroul_Hassir_charte_et_prototype.docx':figmaEdition?'Memoire_Daara_Taysiroul_Hassir_maquettes_Figma.docx':revisedEdition?'Memoire_Daara_Taysiroul_Hassir_corrections_encadreur.docx':deployedEdition?'Memoire_Daara_Taysiroul_Hassir_deploiement_2026-12-03.docx':personalEdition?'Memoire_Daara_Taysiroul_Hassir_voix_personnelle.docx':finalEdition?'Memoire_Daara_Taysiroul_Hassir_redaction_finalisee.docx':'Memoire_Daara_Taysiroul_Hassir.docx');
if(deployedEdition){
 const plain=xml.replace(/<[^>]+>/g,'');
 for(const term of ['Vercel','Railway','MSG-20261203-4560','CONSENT_VERSION','Abstract'])if(!plain.includes(term))throw Error('Contenu manquant : '+term);
}
const workspaceOnly=process.argv.includes('--workspace-only');
if(!workspaceOnly && hash(fs.readFileSync(file))!==hash(fs.readFileSync(delivered)))throw Error('Copies différentes');
if(revisedEdition){
 const body=source.slice(source.indexOf('## Introduction générale'));
 const ids=new Set(expected);
 for(const m of body.matchAll(/\b[Ff]igure\s+(\d+\.\d+)/g))if(!ids.has(m[1]))throw Error('Renvoi absent '+m[1]);
 for(const term of ['## Bibliographie et webographie','Wheeler','Krug','Tidwell','Abstract'])if(!source.includes(term))throw Error('Contenu manquant '+term);
}
console.log(JSON.stringify({imagesSourcesConservees:count,legendes:captions,copieLivreeIdentique:workspaceOnly?null:true,champsSansErreur:true}));
