await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('0:1'));
const colors = ['background','surface','card','gold','lightGold','cream','text','muted','border'];
const v=Object.fromEntries(colors.map((k,i)=>[k,$fig.getVar('VariableID:7:'+(13+i))]));
const fill=k=>[{type:'SOLID',color:v[k]}];
const existing=await figma.getLocalTextStylesAsync();
const styles={};
function style(size,family='Jost',weight='Regular'){
 const key=family+'/'+size+'/'+weight;
 if(!styles[key]){
  const found=existing.find(s=>s.name.startsWith('Daara/Typographie/'+family+'/'+size+' '+weight+' ·')||s.name==='Daara/Parcours/'+key);
  styles[key]=found?$fig.getStyle(found.id):$fig.textStyle({name:'Daara/Parcours/'+key,fontName:{family,style:weight},fontSize:size,lineHeight:{unit:'PERCENT',value:145}});
 }
 return styles[key];
}
const t=(characters,width,size=16,color='text',family='Jost',weight='Regular',extra={})=>$fig.text({name:typeof characters==='string'?characters.slice(0,55):'Section sélectionnée',characters,width,textAutoResize:'HEIGHT',textStyle:style(size,family,weight),fills:fill(color),...extra});
const h=(text,width,size=48)=>t(text,width,size,'cream','Cormorant Garamond','SemiBold');
const ar=(text,width,size=32)=>t(text,width,size,'lightGold','Amiri');
const col=(name,width,kids=[],extra={})=>$fig.autoLayout({name,layoutMode:'VERTICAL',width,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',itemSpacing:24,fills:[],...extra},kids);
const row=(name,width,kids=[],extra={})=>$fig.autoLayout({name,layoutMode:'HORIZONTAL',width,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',itemSpacing:24,counterAxisAlignItems:'CENTER',fills:[],...extra},kids);
const btn=(text,width,outline=false)=>$fig.instance(outline?'7:141':'7:139',{props:{Texte:text},...(width?{width,layoutSizingHorizontal:'FIXED'}:{})});
const divider=w=>$fig.rectangle({name:'Séparateur',width:w,height:1,fills:fill('border')});
const icon=id=>$fig.instance(id,{width:28,height:28});
const links=[];const frames={};
const tag=(node,dest,value)=>{links.push({node,dest,value});return node;};
function shell(key,name,mobile,x,y,body,fullNav=true){
 const w=mobile?390:1440;
 const header=fullNav?$fig.get(mobile?'7:533':'7:168').clone({name:'En-tête'}):row('En-tête préinscription',w,[$fig.instance('7:109',{width:44,height:44}),col('Signature',mobile?274:1080,[ar('دار تيسير العسير',mobile?274:1080,24),t('DAARA TAYSIROUL HASSIR',mobile?274:1080,11,'muted')],{itemSpacing:0})],{paddingLeft:mobile?24:88,paddingRight:mobile?24:88,paddingTop:24,paddingBottom:24,itemSpacing:16});
 const footer=fullNav?$fig.get(mobile?'7:758':'7:408').clone({name:'Pied de page'}):col('Pied de page',w,[divider(mobile?342:1264),t('Touba · Sénégal · Prototype de démonstration',mobile?342:1264,12,'muted')],{paddingLeft:mobile?24:88,paddingRight:mobile?24:88,paddingTop:24,paddingBottom:32});
 const root=col(name,w,[header,...body,footer],{x,y,itemSpacing:0,fills:fill('background'),clipsContent:true,minHeight:mobile?844:900,exportSettings:[{format:'PNG',constraint:{type:'SCALE',value:2},contentsOnly:true}]});
 frames[key]=root;return root;
}
const sections=[
 {id:'coranique',name:'Section Coranique',ar:'قِسْمُ القُرْآنِ الكَرِيمِ',subtitle:'Apprentissage et mémorisation',duration:'Durée à confirmer',icon:'7:113',short:'Mémorisation du Saint Coran, récitation et éducation spirituelle.',desc:'La section coranique est le cœur de Daara Taysiroul Hassir. Elle est consacrée à la mémorisation du Saint Coran (Hifz), accompagnée de l’apprentissage des règles de lecture (Tajwid). Elle vise à former des porteurs du Coran imprégnés des valeurs morales et spirituelles de l’Islam.',modules:['Mémorisation du Coran (Hifz)','Règles de récitation (Tajwid)','Éthique et comportement (Tarbiyyah)','Initiation à la lecture arabe'],public:'Enfants et adolescents'},
 {id:'accelere',name:'Primaire accéléré',ar:'الابْتِدَائِيُّ المُسَرَّعُ',subtitle:'Un parcours primaire en trois ans',duration:'3 ans',icon:'7:116',short:'Un cursus de trois ans, avec un programme distinct du Primaire normal.',desc:'Le Primaire accéléré propose un parcours de trois ans. Son programme est distinct de celui du Primaire normal. Les contenus ci-dessous illustrent la présentation du parcours ; leur progression détaillée reste à confirmer auprès de l’établissement.',modules:['Lecture et écriture intensives','Mathématiques de base','Langue arabe et française','Éducation religieuse de base'],public:'Profil et niveau d’entrée à confirmer',example:true},
 {id:'normal',name:'Primaire normal',ar:'الابْتِدَائِيُّ النِّظَامِيُّ',subtitle:'Un cursus académique et spirituel',duration:'6 ans',icon:'7:121',short:'Un enseignement primaire de six ans associant apprentissages scolaires et éducation islamique.',desc:'Cette section offre un cursus complet correspondant à l’enseignement élémentaire officiel, enrichi d’un programme d’éducation islamique. Les élèves y développent leurs connaissances académiques et religieuses de manière équilibrée.',modules:['Enseignement général du primaire','Langue arabe','Éducation islamique (Tarbiya)','Histoire islamique (Sira)'],public:'Enfants du cycle primaire'},
 {id:'majaliss',name:'Section Majaliss',ar:'المَجَالِسُ',subtitle:'Études approfondies des sciences islamiques',duration:'Durée à confirmer',icon:'7:129',short:'Cercles de savoir consacrés aux sciences islamiques et à la langue arabe.',desc:'Les Majaliss sont des cercles de savoir consacrés à l’étude des textes classiques et des sciences islamiques. Ils s’adressent aux adultes et aux étudiants avancés souhaitant approfondir leurs connaissances religieuses et linguistiques.',modules:['Jurisprudence malékite (Fiqh)','Croyance islamique (Aqida)','Exégèse et traditions (Tafsir et Hadith)','Grammaire arabe (Nahw et Sarf)','Spiritualité (Tassawouf)','Vie du Prophète (Sira)'],public:'Adultes et étudiants avancés'}
];
