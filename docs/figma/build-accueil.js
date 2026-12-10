// Executed through Figma's use_figma tool. Asset placeholders are resolved from the repository.
await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('0:1'));
if (figma.currentPage.children.some(n=>n.name==='Accueil — Ordinateur · 1440')) throw new Error('Maquettes déjà présentes : reprendre leurs identifiants.');
const sourceAssets=__SOURCE_ASSETS__;
const primitive=$fig.varCollection({name:'Daara · Palette',modes:['Valeur']});
const semantics=$fig.varCollection({name:'Daara · Rôles',modes:['Sombre']});
const colors={background:'#060c08',surface:'#0c1a0e',card:'#0e1c11',gold:'#c8a94b',lightGold:'#e6c97a',cream:'#f5e9c8',text:'#ffffff',muted:'#a6afa7',border:'#37402c'};
const v={};
for(const [name,hex] of Object.entries(colors)){
 const p=primitive.colorVar({name,values:{Valeur:hex},scopes:[]});
 v[name]=semantics.colorVar({name,values:{Sombre:p},scopes:['FRAME_FILL','SHAPE_FILL','TEXT_FILL','STROKE_COLOR']});
}
const fill=c=>[{type:'SOLID',color:v[c]}];
const font=(family,style='Regular')=>({family,style});
const styles={};
for(const [name,family,style,size] of [['Corps','Jost','Regular',18],['Libellé','Jost','Medium',14],['Titre','Cormorant Garamond','SemiBold',52],['Arabe','Amiri','Regular',42]]){
 styles[name]=$fig.textStyle({name:'Daara/'+name,fontName:font(family,style),fontSize:size,lineHeight:{unit:'PERCENT',value:135}});
}
const t=(characters,size=18,color='text',extra={})=>$fig.text({characters,name:characters.slice(0,48),textStyle:styles.Corps,fontSize:size,fills:fill(color),textAutoResize:'HEIGHT',...extra});
const title=(characters,size=52,extra={})=>t(characters,size,'cream',{textStyle:styles.Titre,...extra});
const ar=(characters,size=42,extra={})=>t(characters,size,'lightGold',{textStyle:styles.Arabe,...extra});
const col=(name,width,kids,extra={})=>$fig.autoLayout({name,layoutMode:'VERTICAL',width,layoutSizingHorizontal:'FIXED',itemSpacing:24,fills:[],...extra},kids);
const row=(name,width,kids,extra={})=>$fig.autoLayout({name,layoutMode:'HORIZONTAL',width,layoutSizingHorizontal:'FIXED',counterAxisAlignItems:'CENTER',itemSpacing:24,fills:[],...extra},kids);
const line=w=>$fig.rectangle({name:'Séparateur',width:w,height:1,fills:fill('border')});
const label=(text,width)=>t(text.toUpperCase(),12,'gold',{textStyle:styles.Libellé,letterSpacing:{unit:'PIXELS',value:2},width});
const library=col('Composants réutilisables',640,[],{x:2120,y:200,paddingLeft:32,paddingRight:32,paddingTop:32,paddingBottom:32,fills:fill('surface'),itemSpacing:32});
library.append(title('Composants du projet',34,{width:576}));
const logo=$fig.svgComponent(sourceAssets.logo,{name:'Logo / Daara',width:48,height:48});library.append(logo);
const icons={};for(const [name,svg]of Object.entries(sourceAssets.icons)){icons[name]=$fig.svgComponent(svg,{name:'Icône / '+name,width:24,height:24});library.append(icons[name]);}
const primary=$fig.component({name:'Bouton / Principal',layoutMode:'HORIZONTAL',layoutSizingHorizontal:'HUG',layoutSizingVertical:'HUG',paddingLeft:24,paddingRight:24,paddingTop:16,paddingBottom:16,itemSpacing:12,counterAxisAlignItems:'CENTER',primaryAxisAlignItems:'CENTER',fills:fill('gold')},[t('Me préinscrire',15,'background',{fontName:font('Jost','SemiBold'),textAutoResize:'WIDTH_AND_HEIGHT'}).textProp('Texte')]);
const secondary=$fig.component({name:'Bouton / Secondaire',layoutMode:'HORIZONTAL',layoutSizingHorizontal:'HUG',layoutSizingVertical:'HUG',paddingLeft:24,paddingRight:24,paddingTop:15,paddingBottom:15,counterAxisAlignItems:'CENTER',primaryAxisAlignItems:'CENTER',fills:[],strokes:fill('gold'),strokeWeight:1},[t('Découvrir les programmes',15,'lightGold',{fontName:font('Jost','Medium'),textAutoResize:'WIDTH_AND_HEIGHT'}).textProp('Texte')]);
const nav=$fig.component({name:'Navigation / Lien',layoutMode:'HORIZONTAL',layoutSizingHorizontal:'HUG',layoutSizingVertical:'HUG',paddingTop:10,paddingBottom:10,fills:[]},[t('Accueil',14,'muted',{textAutoResize:'WIDTH_AND_HEIGHT'}).textProp('Texte')]);
library.append(primary,secondary,nav);
const card=$fig.component({name:'Formation / Carte',width:290,layoutMode:'VERTICAL',layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',paddingLeft:24,paddingRight:24,paddingTop:28,paddingBottom:24,itemSpacing:18,fills:fill('card'),strokes:fill('border'),strokeWeight:1},[
 $fig.instance(icons.BookOpen,{name:'Icône formation'}).instanceSwapProp('Icône'),
 t('Section Coranique',29,'cream',{textStyle:styles.Titre,layoutSizingHorizontal:'FILL'}).textProp('Titre'),
 t('Mémorisation et récitation du Coran.',16,'muted',{layoutSizingHorizontal:'FILL'}).textProp('Description'),
 t('Découvrir la section',12,'gold',{layoutSizingHorizontal:'FILL'}).textProp('Repère'),
 $fig.instance(icons.ArrowRight,{name:'Ouvrir la section'})
]);library.append(card);
const pillar=$fig.component({name:'Formation / Résumé',width:560,layoutMode:'HORIZONTAL',layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',paddingTop:18,paddingBottom:18,itemSpacing:20,counterAxisAlignItems:'MIN',fills:[]},[
 $fig.instance(icons.BookOpen).instanceSwapProp('Icône'),
 col('Texte',480,[title('Section Coranique',28,{layoutSizingHorizontal:'FILL'}).textProp('Titre'),t('Enseignement du Coran et règles de récitation.',16,'muted',{layoutSizingHorizontal:'FILL'}).textProp('Description')],{layoutSizingHorizontal:'FILL',itemSpacing:6})
]);library.append(pillar);
const statistic=$fig.component({name:'Repère / Chiffre confirmé',width:240,layoutMode:'VERTICAL',layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',itemSpacing:6,counterAxisAlignItems:'CENTER',fills:[]},[
 title('4',44,{textAlignHorizontal:'CENTER',layoutSizingHorizontal:'FILL',fills:fill('lightGold')}).textProp('Valeur'),t('Sections de formation',14,'muted',{textAlignHorizontal:'CENTER',layoutSizingHorizontal:'FILL'}).textProp('Libellé')
]);library.append(statistic);
await $fig.done();
const btn=(text,outline=false,width)=>$fig.instance(outline?secondary:primary,{props:{Texte:text},...(width?{width,layoutSizingHorizontal:'FIXED'}:{})});
const link=text=>$fig.instance(nav,{props:{Texte:text}});
const brand=mobile=>row('Signature',mobile?266:300,[$fig.instance(logo,{width:mobile?40:48,height:mobile?40:48}),col('Nom de l’institution',mobile?210:240,[ar('دار تيسير العسير',mobile?22:25,{width:mobile?210:240}),t('DAARA TAYSIROUL HASSIR',mobile?10:11,'muted',{width:mobile?210:240,letterSpacing:{unit:'PIXELS',value:1.6}})],{itemSpacing:0})],{itemSpacing:12});
const sections=[
 {name:'Section Coranique',desc:'Mémorisation du Coran (Hifz) et règles de récitation (Tajwid).',meta:'Mémorisation & maîtrise',icon:'BookOpen'},
 {name:'Primaire accéléré',desc:'Un programme de trois ans, distinct du cursus primaire normal.',meta:'Formation intensive · 3 ans',icon:'Zap'},
 {name:'Primaire normal',desc:'Un cursus de six ans associant enseignement scolaire et éducation religieuse.',meta:'Formation primaire · 6 ans',icon:'GraduationCap'},
 {name:'Section Majaliss',desc:'Sciences islamiques, jurisprudence, exégèse, hadith et langue arabe.',meta:'Sciences islamiques',icon:'Landmark'}
];
const photo=(width,height,mobile)=>{
 const gradient={type:'GRADIENT_LINEAR',gradientTransform:mobile?[[0,1,0],[-1,0,1]]:[[1,0,0],[0,1,0]],gradientStops:[{position:0,color:figma.util.rgba('#060c08ff')},{position:0.42,color:figma.util.rgba('#060c0800')},{position:1,color:figma.util.rgba('#060c0833')}]};
 return $fig.frame({name:'Photographie du Daara · dégradés modifiables',width,height,clipsContent:true,fills:fill('background')},[
 $fig.rectangle({name:'Photo originale',width,height,fills:[{type:'IMAGE',imageHash:'936fb602fe959b8def6c1aab7e0f9580ab199684',scaleMode:'FILL'}]}),
 $fig.rectangle({name:'Fondu vers le fond',width,height,fills:[gradient]}),
 $fig.rectangle({name:'Fondu inférieur',width,height,fills:[{type:'GRADIENT_LINEAR',gradientTransform:[[0,-1,1],[1,0,0]],gradientStops:[{position:0,color:figma.util.rgba('#060c08ff')},{position:0.45,color:figma.util.rgba('#060c0800')},{position:1,color:figma.util.rgba('#060c0800')}]}]}),
 ar('نور على نور',mobile?32:42,{x:32,y:height-112,width:width-64,textAlignHorizontal:'RIGHT'}),
 title('Lumière sur Lumière',mobile?20:24,{x:32,y:height-57,width:width-64,textAlignHorizontal:'RIGHT',fontName:font('Cormorant Garamond','Italic'),fills:fill('lightGold')})]);
};
function screen(mobile){
 const w=mobile?390:1440,pad=mobile?24:88,inner=w-pad*2;
 const root=col(mobile?'Accueil — Mobile · 390':'Accueil — Ordinateur · 1440',w,[],{x:mobile?1540:0,y:200,itemSpacing:0,fills:fill('background'),clipsContent:true});
 root.append(col('Bandeau de démonstration',w,[t('VERSION DE DÉMONSTRATION  ·  Projet étudiant',mobile?10:12,'background',{width:inner,textAlignHorizontal:'CENTER'})],{paddingLeft:pad,paddingRight:pad,paddingTop:10,paddingBottom:10,fills:fill('cream'),itemSpacing:0}));
 root.append(row('En-tête',w,mobile?[brand(true),$fig.instance(icons.Menu)]:[brand(false),row('Navigation principale',690,['Accueil','Programmes','Mission','Daara','Bibliothèque','Vie associative','Actualités','Contact'].map(link),{itemSpacing:20}),btn('Candidature',true)],{paddingLeft:mobile?24:48,paddingRight:mobile?24:48,paddingTop:20,paddingBottom:20,primaryAxisAlignItems:'SPACE_BETWEEN'}));
 const tw=mobile?342:600;
 const left=col('Introduction',mobile?390:720,[ar('دار تيسير العسير',mobile?49:70,{width:tw}),t('نُورٌ عَلَى نُور — Lumière sur Lumière',mobile?19:24,'lightGold',{fontName:font('Amiri'),width:tw}),col('Titre principal',tw,[title("L’excellence islamique\nau service de l’Afrique numérique.",mobile?38:51,{width:tw,lineHeight:{unit:'PERCENT',value:110}}),title('Sciences, Foi, Technologie.',mobile?33:44,{width:tw,fontName:font('Cormorant Garamond','SemiBold Italic'),fills:fill('lightGold')})],{itemSpacing:6}),t('Daara Taysiroul Hassir forme les apprenants dans une tradition islamique vivante à Touba. Découvrez ses quatre sections et commencez votre démarche de préinscription en ligne.',mobile?16:18,'muted',{width:tw,lineHeight:{unit:'PERCENT',value:165}}),mobile?col('Actions',tw,[btn('Me préinscrire',false,tw),btn('Découvrir les programmes',true,tw)],{itemSpacing:12}):row('Actions',tw,[btn('Me préinscrire'),btn('Découvrir les programmes',true)],{itemSpacing:14}),label('Défiler pour explorer',tw)],{paddingLeft:mobile?24:60,paddingRight:mobile?24:60,paddingTop:mobile?36:64,paddingBottom:mobile?36:54,itemSpacing:24});
 root.append(mobile?col('Hero mobile',w,[left,photo(390,390,true)],{itemSpacing:0}):row('Hero ordinateur',w,[left,photo(720,760,false)],{itemSpacing:0,counterAxisAlignItems:'CENTER'}));
 root.append(row('Repères confirmés',w,[['4','Sections de formation'],['3 ans','Primaire accéléré'],['6 ans','Primaire normal']].map(([Valeur,Libellé])=>$fig.instance(statistic,{props:{Valeur,Libellé},width:mobile?112:inner/3,layoutSizingHorizontal:'FIXED'})),{paddingLeft:mobile?24:88,paddingRight:mobile?24:88,paddingTop:32,paddingBottom:32,itemSpacing:mobile?3:0,fills:fill('surface')}));
 const missionLeft=col('Notre raison d’être',mobile?inner:590,[ar('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',mobile?30:38,{width:mobile?inner:590}),t('« Lis, au nom de ton Seigneur qui a créé »',15,'muted',{width:mobile?inner:590}),label('Notre raison d’être',mobile?inner:590),title('Former des bâtisseurs,\npas seulement des diplômés',mobile?37:48,{width:mobile?inner:590}),t('Daara Taysiroul Hassir propose à Touba un enseignement associant apprentissage du Coran, sciences islamiques et formation primaire.',17,'muted',{width:mobile?inner:590}),btn('Notre mission',true)],{itemSpacing:20});
 const missionRight=col('Les quatre enseignements',mobile?inner:590,sections.map(s=>$fig.instance(pillar,{width:mobile?inner:590,layoutSizingHorizontal:'FIXED',props:{Titre:s.name,Description:s.desc,'Icône':icons[s.icon].node.id}})),{itemSpacing:8});
 root.append((mobile?col:row)('Mission et enseignements',w,[missionLeft,missionRight],{paddingLeft:pad,paddingRight:pad,paddingTop:mobile?56:80,paddingBottom:mobile?56:80,itemSpacing:mobile?36:84,counterAxisAlignItems:'MIN'}));
 const cards=sections.map(s=>$fig.instance(card,{width:mobile?inner:298,layoutSizingHorizontal:'FIXED',props:{Titre:s.name,Description:s.desc,Repère:s.meta,'Icône':icons[s.icon].node.id}}));
 root.append(col('Nos quatre sections',w,[label('L’Institut islamique',inner),title('Nos 4 Sections',mobile?42:56,{width:inner}),(mobile?col:row)('Cartes des sections',inner,cards,{itemSpacing:24,counterAxisAlignItems:'MIN'})],{paddingLeft:pad,paddingRight:pad,paddingTop:mobile?48:64,paddingBottom:mobile?56:80,itemSpacing:24,fills:fill('surface')}));
 root.append(col('Bibliothèque numérique',w,[label('Ressources numériques',inner),title('La Bibliothèque\nTaysiroul Hassir',mobile?40:56,{width:inner}),t('Un espace consacré aux ressources pédagogiques et aux lectures. Le catalogue sera présenté après validation des documents par le Daara.',18,'muted',{width:mobile?inner:720}),btn('Parcourir la bibliothèque',false,mobile?inner:undefined),ar('مَن سَلَكَ طَرِيقًا يَلتَمِسُ فِيهِ عِلمًا',mobile?29:36,{width:inner}),t('« Celui qui emprunte un chemin pour y chercher un savoir… »',16,'muted',{width:inner})],{paddingLeft:pad,paddingRight:pad,paddingTop:64,paddingBottom:64,itemSpacing:24}));
 root.append(col('La Daara à Touba',w,[label('Présence territoriale',inner),title('La Daara à Touba',mobile?40:52,{width:inner}),t('La Daara Taysiroul Hassir exerce à Touba, au Sénégal. Les coordonnées précises et les modalités de visite restent à confirmer auprès de l’établissement.',18,'muted',{width:inner})],{paddingLeft:pad,paddingRight:pad,paddingTop:56,paddingBottom:56,itemSpacing:20,fills:fill('surface')}));
 root.append(col('Rejoindre le Daara',w,[ar('بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',mobile?30:42,{width:inner,textAlignHorizontal:'CENTER'}),title('Rejoignez\nDaara Taysiroul Hassir',mobile?42:60,{width:inner,textAlignHorizontal:'CENTER'}),t('Choisissez votre section et transmettez une demande de préinscription. Le Daara vous appellera pour expliquer les étapes suivantes, sans délai fixe annoncé.',18,'muted',{width:mobile?inner:760,textAlignHorizontal:'CENTER'}),(mobile?col:row)('Commencer une démarche',mobile?inner:700,[btn('Me préinscrire',false,mobile?inner:undefined),btn('Découvrir les programmes',true,mobile?inner:undefined),btn('Nous contacter',true,mobile?inner:undefined)],{itemSpacing:16,primaryAxisAlignItems:'CENTER'})],{paddingLeft:pad,paddingRight:pad,paddingTop:72,paddingBottom:72,itemSpacing:28,counterAxisAlignItems:'CENTER'}));
 const footCols=[col('Marque',mobile?inner:300,[brand(mobile),ar('نُورٌ عَلَى نُور',28,{width:mobile?inner:300}),t('Préserver et transmettre la sagesse coranique dans la tradition islamique sénégalaise à Touba.',16,'muted',{width:mobile?inner:300})],{itemSpacing:12}),col('Formation',mobile?inner:250,[label('Formation',200),...['Tous les programmes','Section Coranique','Primaire accéléré','Primaire normal','Section Majaliss'].map(link)],{itemSpacing:4}),col('L’institution',mobile?inner:230,[label('L’institution',200),...['Notre mission','La Daara','Vie associative','Contact'].map(link)],{itemSpacing:4}),col('Nous rejoindre',mobile?inner:250,[label('Nous rejoindre',200),link('Préinscription'),link('Candidature avec pièces'),t('Touba · Sénégal',16,'cream',{width:mobile?inner:250}),t('Coordonnées officielles à confirmer',14,'muted',{width:mobile?inner:250})],{itemSpacing:12})];
 root.append(col('Pied de page',w,[(mobile?col:row)('Rubriques',inner,footCols,{counterAxisAlignItems:'MIN',itemSpacing:mobile?32:72}),line(inner),t('© Daara Taysiroul Hassir · Touba, Sénégal · Site de démonstration',12,'muted',{width:inner})],{paddingLeft:pad,paddingRight:pad,paddingTop:56,paddingBottom:32,itemSpacing:32,fills:fill('surface')}));
 return root;
}
const desktop=screen(false),mobile=screen(true);
$fig.get('0:1').set({name:'01 — Accueil et composants'});
$fig.get('4:2').set({name:'Référence temporaire du site',x:-1800,y:200});
const note=col('Présentation des maquettes',1930,[title('Daara Taysiroul Hassir — Accueil',48,{width:1900}),t('Maquettes éditables · Ordinateur et mobile · Formalisation du site existant · 6 décembre 2026',20,'muted',{width:1900})],{x:0,y:0,itemSpacing:12});
await $fig.done();
return {desktop:desktop.node.id,mobile:mobile.node.id,components:library.node.id,note:note.node.id};
