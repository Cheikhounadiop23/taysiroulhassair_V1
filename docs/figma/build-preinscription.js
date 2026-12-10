if(figma.currentPage.children.some(n=>n.name==='Préinscription — Choix — Ordinateur'))throw new Error('Parcours déjà construit.');
const library=$fig.get('22:525');
const interactionVars=$fig.varCollection({name:'Prototype · Préinscription',modes:['Défaut']});
const chosen=interactionVars.stringVar({name:'Section choisie',values:{'Défaut':'Section Coranique'},scopes:['TEXT_CONTENT']});
const check=$fig.svgComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#060c08" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',{name:'Icône / Check',width:20,height:20});
library.append(check);
const field=$fig.component({name:'Formulaire / Champ prérempli',layoutMode:'VERTICAL',width:400,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',itemSpacing:12,fills:[]},[
 t('NOM COMPLET',400,12,'gold',undefined,'Medium',{layoutSizingHorizontal:'FILL'}).textProp('Libellé'),
 col('Saisie',400,[t('Candidat Test',366,17,'text',undefined,'Regular',{layoutSizingHorizontal:'FILL'}).textProp('Valeur')],{layoutSizingHorizontal:'FILL',paddingLeft:18,paddingRight:18,paddingTop:16,paddingBottom:16,cornerRadius:6,fills:fill('card'),strokes:fill('border')})
]);
const textarea=$fig.component({name:'Formulaire / Message',layoutMode:'VERTICAL',width:820,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',itemSpacing:12,fills:[]},[
 t('VOTRE MESSAGE OU VOTRE DÉMARCHE',820,12,'gold',undefined,'Medium',{layoutSizingHorizontal:'FILL'}),
 col('Zone de texte',820,[t('Message',784,17,'text',undefined,'Regular',{layoutSizingHorizontal:'FILL'}).textProp('Valeur')],{layoutSizingHorizontal:'FILL',paddingLeft:18,paddingRight:18,paddingTop:20,paddingBottom:20,minHeight:220,cornerRadius:6,fills:fill('card'),strokes:fill('border')})
]);
const tick=$fig.component({name:'Formulaire / Case',width:24,height:24,fills:fill('gold'),cornerRadius:4},[$fig.instance(check,{x:2,y:2}).booleanProp('Coché')]);
const source=$fig.component({name:'Formulaire / Canal de découverte',layoutMode:'HORIZONTAL',width:400,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',paddingLeft:16,paddingRight:16,paddingTop:16,paddingBottom:16,itemSpacing:16,cornerRadius:6,fills:fill('card'),strokes:fill('border')},[$fig.instance(tick,{props:{'Coché':true}}),t('WhatsApp',330,16,'text',undefined,'Regular',{layoutSizingHorizontal:'FILL'}).textProp('Libellé')]);
const info=$fig.component({name:'Formulaire / Information',layoutMode:'VERTICAL',width:820,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',paddingLeft:24,paddingRight:24,paddingTop:24,paddingBottom:24,itemSpacing:12,cornerRadius:6,fills:fill('surface'),strokes:fill('border')},[t('À savoir',772,16,'lightGold',undefined,'Medium',{layoutSizingHorizontal:'FILL'}).textProp('Titre'),t('Information',772,16,'muted',undefined,'Regular',{layoutSizingHorizontal:'FILL'}).textProp('Texte')]);
const recap=$fig.component({name:'Formulaire / Valeur récapitulative',layoutMode:'VERTICAL',width:360,layoutSizingHorizontal:'FIXED',layoutSizingVertical:'HUG',itemSpacing:5,fills:[]},[t('Nom complet',360,13,'muted',undefined,'Regular',{layoutSizingHorizontal:'FILL'}).textProp('Libellé'),t('Candidat Test',360,17,'text',undefined,'Regular',{layoutSizingHorizontal:'FILL'}).textProp('Valeur')]);
library.append(field,textarea,tick,source,info,recap);
await $fig.done();
const ids=['choice','identity','project','discovery','documents','recap','consent','success'];
const titles=['Choix','Identité','Projet','Découverte','Documents','Récapitulatif','Consentement','Confirmation'];
const message='Bonjour, je souhaite obtenir des renseignements sur la section choisie et connaître les conditions d’admission. Merci de m’indiquer les prochaines étapes de ma démarche.';
const data=[['Nom complet','Candidat Test Mémoire'],['Date de naissance','22/09/2003'],['Nationalité','Sénégalaise'],['Pays de résidence','Sénégal'],['E-mail','memoire-test@example.com'],['Numéro de téléphone','00 000 00 00']];
const bindings=[];
function selection(width){const n=t(chosen,width,18,'lightGold');bindings.push(n);return n;}
function infobox(width,title,text){return $fig.instance(info,{width,layoutSizingHorizontal:'FIXED',props:{Titre:title,Texte:text}});}
for(const mobile of [false,true]){
 const mode=mobile?'mobile':'desktop',w=mobile?390:1440,cw=mobile?342:820,pad=(w-cw)/2;
 const f=(label,value,width=cw)=>$fig.instance(field,{width,layoutSizingHorizontal:'FIXED',props:{'Libellé':label.toUpperCase(),'Valeur':value}});
 const r=(label,value,width=cw-48)=>$fig.instance(recap,{width,layoutSizingHorizontal:'FIXED',props:{'Libellé':label,'Valeur':value}});
 for(let step=0;step<ids.length;step++){
  const id=ids[step],body=[];
  if(step===0){
   const cards=sections.map(s=>tag($fig.instance('7:145',{name:'Choisir '+s.name,width:mobile?cw:398,layoutSizingHorizontal:'FIXED',props:{Titre:s.name,Description:s.short,Repère:s.duration==='Durée à confirmer'?'Choisir cette section':s.duration,Icône:s.icon}}),mode+'-identity',s.name));
   body.push(t('VOTRE PROCHAINE ÉTAPE COMMENCE ICI',cw,12,'gold'),h('Quelle section souhaitez-vous rejoindre ?',cw,mobile?42:60),t('Choisissez l’une de nos quatre sections. Cette préinscription est un premier contact, sans dépôt de pièces. Elle ne vaut pas admission définitive.',cw,17,'muted'),mobile?col('Choix des sections',cw,cards):col('Choix des sections',cw,[row('Sections 1 et 2',cw,cards.slice(0,2),{counterAxisAlignItems:'MIN'}),row('Sections 3 et 4',cw,cards.slice(2),{counterAxisAlignItems:'MIN'})]),tag(btn('Consulter les programmes',mobile?cw:280,true),mode+'-catalog-all'));
  }else if(step===7){
   body.push(row('Confirmation visuelle',cw,[$fig.instance(tick,{props:{'Coché':true},width:48,height:48})],{primaryAxisAlignItems:'CENTER'}),h('Préinscription reçue !',cw,mobile?44:64),t('Votre préinscription a été transmise au Daara. L’équipe vous appellera pour vous expliquer les étapes suivantes. Aucun délai précis de rappel n’est annoncé.',cw,18,'muted'),infobox(cw,'Et ensuite ?','L’inscription définitive s’effectue sur place, après échange avec le Daara.'),tag(btn('Retour à l’accueil',mobile?cw:260),mobile?'home-mobile':'home-desktop'),tag(btn('Voir les programmes',mobile?cw:260,true),mode+'-catalog-all'));
  }else{
   const number=Math.min(step,5);
   body.push(t('ÉTAPE '+number+' SUR 5',cw,12,'gold'),row('Progression',cw,Array.from({length:5},(_,i)=>$fig.rectangle({name:'Étape '+(i+1),width:(cw-32)/5,height:3,fills:fill(i<number?'gold':'border')})),{itemSpacing:8}),h(['','Votre identité','Votre projet','Comment nous avez-vous connus ?','Vos documents','Vérifiez votre dossier','Vérifiez votre dossier'][step],cw,mobile?42:60));
   if(step===1){
    body.push(col('Section sélectionnée',cw,[t('SECTION CHOISIE',cw,12,'gold'),selection(cw),tag(t('Changer de section',cw,14,'muted'),mode+'-choice')],{itemSpacing:8}));
    body.push(f(data[0][0],data[0][1]));
    const rest=data.slice(1).map(([l,val])=>f(l,val,mobile?cw:398));
    body.push(mobile?col('Coordonnées',cw,rest):col('Coordonnées',cw,[row('Naissance et nationalité',cw,rest.slice(0,2)),row('Pays et e-mail',cw,rest.slice(2,4)),rest[4]]));
   }
   if(step===2)body.push(f('Dernier diplôme ou niveau d’étude','Baccalauréat'),$fig.instance(textarea,{width:cw,layoutSizingHorizontal:'FIXED',props:{Valeur:message}}),t('Décrivez brièvement votre demande ou les renseignements que vous souhaitez obtenir.',cw,14,'muted'));
   if(step===3){
    body.push(t('Vous pouvez indiquer plusieurs moyens de découverte. Cette information est facultative.',cw,17,'muted'));
    const options=['Site internet','Téléphone','WhatsApp','Recommandation','Autre'].map((label,i)=>{
     const n=$fig.instance(source,{name:'Canal · '+label,width:mobile?cw:398,layoutSizingHorizontal:'FIXED',props:{'Libellé':label}});
     return {node:n,on:i===2||i===3};
    });
    body.push(mobile?col('Canaux de découverte',cw,options.map(o=>o.node)):col('Canaux de découverte',cw,[row('Canaux 1',cw,options.slice(0,2).map(o=>o.node)),row('Canaux 2',cw,options.slice(2,4).map(o=>o.node)),options[4].node]));
    // Instance overrides are applied after materialization below.
    for(const o of options)if(!o.on)bindings.push({off:o.node});
   }
   if(step===4)body.push(t('Aucune pièce n’est demandée à cette étape.',cw,18,'text'),infobox(cw,'Aucun document à téléverser','Si des documents sont nécessaires, le Daara vous précisera lesquels et comment les transmettre lors de la suite de votre démarche.'));
   if(step===5||step===6){
    body.push(t('Relisez les informations avant d’envoyer votre demande. Les liens « Modifier » permettent de revenir aux étapes précédentes.',cw,16,'muted'));
    function panel(title,kids,dest){return col(title,cw,[row('Titre et modification',cw-48,[t(title.toUpperCase(),mobile?180:600,12,'gold'),tag(t('Modifier',mobile?66:100,14,'lightGold'),dest)],{primaryAxisAlignItems:'SPACE_BETWEEN',itemSpacing:12}),...kids],{paddingLeft:24,paddingRight:24,paddingTop:24,paddingBottom:24,itemSpacing:18,fills:fill('card'),strokes:fill('border'),cornerRadius:6});}
    body.push(panel('Identité et coordonnées',mobile?data.map(([l,val])=>r(l,val)):Array.from({length:3},(_,i)=>row('Coordonnées '+i,cw-48,data.slice(i*2,i*2+2).map(([l,val])=>r(l,val,374)))),mode+'-identity'));
    body.push(panel('Projet et message',[r('Dernier diplôme ou niveau','Baccalauréat'),r('Votre message',message)],mode+'-project'));
    body.push(panel('Section choisie',[selection(cw-48)],mode+'-choice'));
    body.push(panel('Comment nous avez-vous connus ?',[r('Moyens de découverte','WhatsApp, Recommandation')],mode+'-discovery'));
    body.push(panel('Documents',[t('Aucune pièce n’est jointe à cette préinscription. Le Daara précisera, le cas échéant, les documents à fournir.',cw-48,16,'muted')],mode+'-documents'));
    const consent=tag(row('Consentement · '+(step===6?'accepté':'à cocher'),cw,[$fig.instance(tick,{props:{'Coché':step===6}}),t('J’accepte que Daara Taysiroul Hassir traite mes données personnelles pour ma demande de préinscription, conformément à sa politique de confidentialité.',cw-88,15,'text')],{paddingLeft:24,paddingRight:24,paddingTop:24,paddingBottom:24,itemSpacing:16,counterAxisAlignItems:'MIN',fills:fill('card'),strokes:fill('border'),cornerRadius:6}),mode+(step===6?'-recap':'-consent'));
    body.push(consent,infobox(cw,'Et ensuite ?','Après l’envoi, le Daara vous appellera pour vous expliquer les étapes suivantes. Aucun délai précis de rappel n’est annoncé.'));
   }
   const back=tag(btn('Retour',mobile?cw:160,true),mode+'-'+(step===6?'documents':ids[step-1]));
   const nextText=step===4?'Vérifier mon dossier':step>=5?'Envoyer ma préinscription':'Étape suivante';
   const next=btn(nextText,mobile?cw:280);
   if(step===5)next.set({opacity:0.4,name:'Envoi désactivé — consentement requis'});else tag(next,mode+'-'+(step===6?'success':ids[step+1]));
   body.push(divider(cw),(mobile?col:row)('Navigation des étapes',cw,[back,next],{primaryAxisAlignItems:'SPACE_BETWEEN',itemSpacing:12}));
  }
  body.push(t('Démonstration avec des données fictives préremplies.',cw,12,'muted'));
  shell(mode+'-'+id,'Préinscription — '+titles[step]+' — '+(mobile?'Mobile':'Ordinateur'),mobile,step*2100+(mobile?1540:0),15200,[col('Formulaire',w,body,{paddingLeft:pad,paddingRight:pad,paddingTop:mobile?32:48,paddingBottom:64,itemSpacing:28,minHeight:mobile?650:680})],false);
 }
}
for(const id of ['22:913','22:1006','22:1099','22:1193','22:1636','22:1720','22:1804','22:1889'])$fig.get(id).set({y:11600});
await $fig.done();
for(const b of bindings.filter(b=>b.off)){
 const inst=b.off.node;
 const checkbox=inst.findAll(n=>n.type==='INSTANCE'&&n.componentProperties&&Object.keys(n.componentProperties).some(k=>k.startsWith('Coché')))[0];
 if(checkbox)$fig.get(checkbox.id).set({props:{'Coché':false},fills:[],strokes:fill('border')});
}
await $fig.done();
return {frames:Object.fromEntries(Object.entries(frames).map(([k,n])=>[k,n.node.id])),links:links.map(l=>({id:l.node.node.id,dest:l.dest,value:l.value})),variableId:chosen.id,components:{field:field.node.id,textarea:textarea.node.id,tick:tick.node.id,source:source.node.id,info:info.node.id,recap:recap.node.id},sectionTextNodes:bindings.filter(b=>!b.off).map(n=>n.node.id)};
