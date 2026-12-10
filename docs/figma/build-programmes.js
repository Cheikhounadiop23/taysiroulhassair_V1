if(figma.currentPage.children.some(n=>n.name==='Programmes — Ordinateur'))throw new Error('Programmes déjà construits.');
const library=col('Composants — Programmes et formulaires',640,[],{x:2120,y:2400,paddingLeft:32,paddingRight:32,paddingTop:32,paddingBottom:32,fills:fill('surface')});
library.append(h('Programmes et parcours',576,34));
const chip=$fig.component({name:'Filtre / Inactif',layoutMode:'HORIZONTAL',layoutSizingHorizontal:'HUG',layoutSizingVertical:'HUG',paddingLeft:18,paddingRight:18,paddingTop:12,paddingBottom:12,cornerRadius:4,fills:fill('card'),strokes:fill('border')},[t('Toutes les sections',160,14,'muted',undefined,'Medium',{textAutoResize:'WIDTH_AND_HEIGHT'}).textProp('Texte')]);
const selected=$fig.component({name:'Filtre / Actif',layoutMode:'HORIZONTAL',layoutSizingHorizontal:'HUG',layoutSizingVertical:'HUG',paddingLeft:18,paddingRight:18,paddingTop:12,paddingBottom:12,cornerRadius:4,fills:fill('gold')},[t('Toutes les sections',160,14,'background',undefined,'Medium',{textAutoResize:'WIDTH_AND_HEIGHT'}).textProp('Texte')]);
const module=$fig.component({name:'Programme / Matière',layoutMode:'HORIZONTAL',width:550,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',paddingTop:16,paddingBottom:16,itemSpacing:16,strokes:fill('border'),strokeBottomWeight:1,strokeTopWeight:0,strokeLeftWeight:0,strokeRightWeight:0,fills:[]},[icon('7:113'),t('Mémorisation du Coran',500,16,'text',undefined,'Regular',{layoutSizingHorizontal:'FILL'}).textProp('Texte')]);
library.append(chip,selected,module);
await $fig.done();
const filters=[{id:'all',label:'Toutes les sections · 4',ids:sections.map(s=>s.id)},{id:'coranique',label:'Coranique · 1',ids:['coranique']},{id:'primaire',label:'Primaire · 2',ids:['accelere','normal']},{id:'majaliss',label:'Majaliss · 1',ids:['majaliss']}];
for(const mobile of [false,true]){
 const mode=mobile?'mobile':'desktop',w=mobile?390:1440,pad=mobile?24:88,inner=w-pad*2;
 for(const [fi,f]of filters.entries()){
  const chips=filters.map(k=>tag($fig.instance(k.id===f.id?selected:chip,{props:{Texte:k.label}}),mode+'-catalog-'+k.id));
  const filterBar=mobile?col('Filtres',inner,[row('Première ligne',inner,chips.slice(0,2),{itemSpacing:8}),row('Deuxième ligne',inner,chips.slice(2),{itemSpacing:8})],{itemSpacing:8}):row('Filtres',inner,chips,{itemSpacing:12});
  const cards=sections.filter(s=>f.ids.includes(s.id)).map(s=>tag($fig.instance('7:145',{name:'Découvrir '+s.name,width:mobile?inner:620,layoutSizingHorizontal:'FIXED',props:{Titre:s.name,Description:s.short,Repère:s.duration==='Durée à confirmer'?'Découvrir cette section':s.duration+' · Découvrir cette section',Icône:s.icon}}),mode+'-detail-'+s.id));
  const grid=mobile?col('Sections proposées',inner,cards):col('Sections proposées',inner,[row('Rangée 1',inner,cards.slice(0,2),{counterAxisAlignItems:'MIN'}),...(cards.length>2?[row('Rangée 2',inner,cards.slice(2),{counterAxisAlignItems:'MIN'})]:[])]);
  shell(mode+'-catalog-'+f.id,'Programmes — '+(mobile?'Mobile':'Ordinateur')+(fi?' · '+f.label:''),mobile,fi*2100+(mobile?1540:0),7400,[
   col('Introduction programmes',w,[tag(t('Accueil / Programmes',inner,14,'muted'),mobile?'home-mobile':'home-desktop'),ar('اَلبَرَامِج',inner,mobile?32:42),h('Nos Programmes',inner,mobile?48:72),t('Éducation islamique & excellence pédagogique',inner,mobile?20:24,'lightGold','Cormorant Garamond','SemiBold'),t('Découvrez les quatre sections de Daara Taysiroul Hassir et choisissez le parcours qui correspond à votre projet.',mobile?inner:780,18,'muted')],{paddingLeft:pad,paddingRight:pad,paddingTop:mobile?32:56,paddingBottom:48,itemSpacing:16,fills:fill('surface')}),
   col('Catalogue des formations',w,[h('Les 4 Piliers de l’Institut',inner,mobile?36:48),filterBar,grid],{paddingLeft:pad,paddingRight:pad,paddingTop:48,paddingBottom:56,itemSpacing:32}),
   col('Votre prochaine étape',w,[h('Commencez votre préinscription',inner,mobile?36:48),t('Un premier contact en ligne, puis un appel du Daara pour vous guider. L’inscription définitive s’effectue sur place.',mobile?inner:800,17,'muted'),tag(btn('Choisir ma section',mobile?inner:260),mode+'-choice')],{paddingLeft:pad,paddingRight:pad,paddingTop:48,paddingBottom:48,fills:fill('surface')})
  ]);
 }
 for(const [i,s]of sections.entries()){
  const cw=mobile?inner:760,sw=mobile?inner:440;
  const content=col('Présentation et enseignements',cw,[h('Présentation',cw,mobile?32:40),t(s.desc,cw,17,'muted'),h('Enseignements',cw,mobile?32:40),...(s.example?[t('Exemples de contenus à confirmer',cw,13,'gold')]:[]),...s.modules.map(m=>$fig.instance(module,{width:cw,layoutSizingHorizontal:'FIXED',props:{Texte:m}}))],{itemSpacing:20});
  const summary=col('Repères et démarche',sw,[t('REPÈRES DU PARCOURS',sw-48,12,'gold'),h(s.duration,sw-48,40),divider(sw-48),t('Public concerné',sw-48,13,'gold'),t(s.public,sw-48,17),divider(sw-48),t('Conditions d’admission, pièces et frais : à confirmer auprès du Daara.',sw-48,16,'muted'),tag(btn('Me préinscrire',sw-48),mode+'-identity',s.name),t('La préinscription est une prise de contact. Elle ne vaut pas admission définitive.',sw-48,14,'muted')],{paddingLeft:24,paddingRight:24,paddingTop:28,paddingBottom:28,fills:fill('card'),strokes:fill('border'),cornerRadius:8});
  shell(mode+'-detail-'+s.id,s.name+' — '+(mobile?'Mobile':'Ordinateur'),mobile,i*2100+(mobile?1540:0),mobile?10400:10400,[
   col('Introduction de la section',w,[tag(btn('Retour aux programmes',mobile?inner:250,true),mode+'-catalog-all'),icon(s.icon),ar(s.ar,inner,mobile?30:42),h(s.name,inner,mobile?46:68),t(s.subtitle,inner,20,'lightGold')],{paddingLeft:pad,paddingRight:pad,paddingTop:40,paddingBottom:48,itemSpacing:18,fills:fill('surface')}),
   (mobile?col:row)('Fiche détaillée',w,[content,summary],{paddingLeft:pad,paddingRight:pad,paddingTop:48,paddingBottom:64,itemSpacing:mobile?40:64,counterAxisAlignItems:'MIN'})
  ]);
 }
}
$fig.get('0:1').set({name:'Maquettes — Accueil, programmes et préinscription'});
await $fig.done();
return {frames:Object.fromEntries(Object.entries(frames).map(([k,n])=>[k,n.node.id])),links:links.map(l=>({id:l.node.node.id,dest:l.dest,value:l.value})),components:{chip:chip.node.id,selected:selected.node.id,module:module.node.id,library:library.node.id}};
