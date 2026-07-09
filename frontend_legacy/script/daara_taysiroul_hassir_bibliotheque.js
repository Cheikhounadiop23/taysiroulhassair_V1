// --- HADITHS DU JOUR ---
const HADITHS = [
  {ar:'???? ?????? ???????? ????????? ????? ??????? ??????? ??????? ???? ???? ???????? ????? ????????',fr:'« Celui qui emprunte un chemin pour y chercher un savoir, Allah lui facilite par cela un chemin vers le Paradis. »',ref:'Sahih Muslim · Hadith 2699 · Rapporté par Abu Hurayra ??? ???? ???'},
  {ar:'???????? ??? ????????? ???????? ??????????',fr:'« Le meilleur d\'entre vous est celui qui apprend le Coran et l\'enseigne. »',ref:'Sahih Al-Bukhari · Hadith 5027 · Rapporté par Uthman ibn Affan ??? ???? ???'},
  {ar:'??????????? ???????? ???????????',fr:'« Les savants sont les héritiers des prophètes. »',ref:'Sunan Abu Dawud · Hadith 3641 · Rapporté par Abu Al-Darda ??? ???? ???'},
  {ar:'???????? ?????????? ?????????????? ?????????? ??????? ?????? ??? ?????',fr:'« En vérité les actes ne valent que par les intentions, et chacun n\'obtiendra que ce qu\'il a eu l\'intention de faire. »',ref:'Sahih Al-Bukhari · Hadith 1 · Rapporté par Umar ibn Al-Khattab ??? ???? ???'},
  {ar:'??? ??????? ????????? ?????? ??????? ????????? ??? ??????? ????????',fr:'« L\'un d\'entre vous n\'est pas (vraiment) croyant tant qu\'il n\'aime pas pour son frère ce qu\'il aime pour lui-même. »',ref:'Sahih Al-Bukhari · Hadith 13 · Rapporté par Anas ibn Malik ??? ???? ???'}
];
let currentHadith = 0;

function goHadith(n) {
  currentHadith = n;
  document.getElementById('h-ar').style.opacity = '0';
  document.getElementById('h-fr').style.opacity = '0';
  setTimeout(() => {
    document.getElementById('h-ar').textContent = HADITHS[n].ar;
    document.getElementById('h-fr').textContent = HADITHS[n].fr;
    document.getElementById('h-ref').textContent = HADITHS[n].ref;
    document.getElementById('h-ar').style.opacity = '1';
    document.getElementById('h-fr').style.opacity = '1';
    document.querySelectorAll('.h-dot').forEach((d,i) => d.classList.toggle('active', i===n));
  }, 220);
}
function nextHadith(){ goHadith((currentHadith+1)%HADITHS.length); }
function prevHadith(){ goHadith((currentHadith-1+HADITHS.length)%HADITHS.length); }
// Auto-rotation
setInterval(nextHadith, 8000);
document.querySelectorAll('#h-ar,#h-fr').forEach(el => el.style.transition = 'opacity 0.22s ease');

// --- FILTRES CATALOGUE ---
function setFilter(cat, btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  filterBooks(cat);
}
function filterBooks(cat) {
  const q = document.getElementById('search-input').value.toLowerCase();
  const activeChip = document.querySelector('.chip.active');
  const activeCat = cat || (activeChip ? activeChip.textContent.trim().replace(/[????????????]/g,'').trim().toLowerCase() : 'tout');
  document.querySelectorAll('.book-card').forEach(card => {
    const cardCat = card.dataset.cat || '';
    const titleEl = card.querySelector('.bi-title');
    const title = titleEl ? titleEl.textContent.toLowerCase() : '';
    const descEl = card.querySelector('.bi-desc');
    const desc = descEl ? descEl.textContent.toLowerCase() : '';
    const matchCat = activeCat === 'all' || activeCat === 'tout' || activeCat === '' || cardCat === activeCat;
    const matchQ = !q || title.includes(q) || desc.includes(q);
    card.style.display = matchCat && matchQ ? '' : 'none';
    card.style.opacity = matchCat && matchQ ? '1' : '';
  });
}

function setCat(el, cat) {
  document.querySelectorAll('.cat-item').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.chip').forEach(c => { c.classList.remove('active'); if(c.textContent.trim().includes('Tout')) c.classList.add('active'); });
  document.querySelectorAll('.book-card').forEach(card => {
    const visible = cat === 'all' || card.dataset.cat === cat;
    card.style.display = visible ? '' : 'none';
  });
}

function setAccess(el, type) {
  document.querySelectorAll('.acc-item').forEach(a => a.classList.remove('active'));
  el.classList.add('active');
}

// --- VUE GRILLE / LISTE ---
function setView(mode) {
  const grid = document.getElementById('books-grid');
  document.getElementById('btn-grid').classList.toggle('active', mode === 'grid');
  document.getElementById('btn-list').classList.toggle('active', mode === 'list');
  if (mode === 'list') {
    grid.classList.add('view-list');
    document.querySelectorAll('.book-card').forEach(c => c.classList.add('list-view'));
  } else {
    grid.classList.remove('view-list');
    document.querySelectorAll('.book-card').forEach(c => c.classList.remove('list-view'));
  }
}

function sortBooks(val) { /* Tri simulé */ }

// --- LECTEUR ---
const BOOKS_DATA = {
  'muwatta':      {title:"Al-Muwatta? d'Imam Malik", author:'Imam Malik ibn Anas', pages:380, pct:15, chapterAr:'?????? · ?????? ????', free:true, stat1:'1 894 hadiths', color:'var(--c-isl)',
    toc:[{ch:'Introduction',name:'Avant-propos — Contexte historique',p:'1–8'},{ch:'Chapitre 1',name:'La Pureté — Kitab Al-Tahara',p:'9–42'},{ch:'Chapitre 2',name:'La Prière — Kitab Al-Salat',p:'43–112'},{ch:'Chapitre 3',name:'Le Jeûne — Kitab Al-Siyam',p:'113–148'},{ch:'Chapitre 4',name:'La Zakat — Kitab Al-Zakat',p:'149–198'},{ch:'Chapitre 5',name:'Le Pèlerinage — Kitab Al-Hajj',p:'199–280'},{ch:'Chapitre 6',name:'Le Mariage — Kitab Al-Nikah',p:'281–340'},{ch:'Annexes',name:'Glossaire & Index des hadiths',p:'341–380'}],
    pages_content:[
      {chapterAr:'?????? · ????????????', pnum:'Page 1 · Introduction', ar:'?????? ??????? ??????????? ??????????\n\n????? ????????? ??????? ??? ?????? ???????? ???????:\n????? ??? ????????? ??? ??????? ?????????? ? ?????????? ?????????? ????? ????????.', fr:'Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux.\n\nVoici ce que l\'Imam Malik a compilé des hadiths du Prophète ? et des avis jurisprudentiels de ses Compagnons et des juristes de Médine qui leur ont succédé. Le Muwatta? est le premier grand ouvrage de jurisprudence islamique systématisée.', note:'Cette édition bilingue arabe-français a été réalisée par l\'équipe académique de Daara Taysiroul Hassir sous la supervision de Cheikh Abdou Aziz Mbaye.'},
      {chapterAr:'?????? · ??????? ???????????', pnum:'Page 9 · La Pureté', ar:'?????????? ??????? ??? ?????? ??? ?????? ???????????? ??? ??????? ??????? ?????:\n??? ??????? ????? ??? ??? ?????? ?????? ??? ????? ??????.', fr:'Malik m\'a rapporté, d\'après Amr ibn Yahya Al-Mazini, d\'après son père, qu\'il a dit :\n« L\'ablution n\'est pas obligatoire pour celui qui n\'entend pas de son ou ne perçoit pas d\'odeur. » — Cette règle établit le principe de certitude en matière de pureté rituelle.', note:'Règle fondamentale : le doute ne rompt pas la pureté. On reste dans l\'état de pureté tant qu\'on n\'est pas certain de l\'avoir rompue — principe appliqué en Mazhab Maliki, Shafi\'i et Hanbali.'},
      {chapterAr:'?????? · ??????? ?????????', pnum:'Page 43 · La Prière', ar:'??? ??????? ??? ??????? ??? ????? ??????? ??? ?????? ?????? ??????? ???????? ????? ??????? ??????? ? ?????:\n?????? ?????????? ????? ?????.', fr:'D\'après Malik, d\'après Nafi\', d\'après Abdullah ibn Umar ??? ???? ????? : le Messager d\'Allah ? a dit :\n« L\'Islam est bâti sur cinq piliers. » — Ce hadith fondamental, transmis par la chaîne d\'or Malik-Nafi\'-Ibn Umar, est l\'un des plus authentiques de la tradition islamique.', note:'La chaîne Malik ? Nafi\' ? Ibn Umar est appelée "Silsilat Al-Dhahab" (la chaîne d\'or) par Imam Ahmad ibn Hanbal, car chaque transmetteur est d\'une fiabilité exemplaire.'}
    ]},
  'bukhari':      {title:'Sahih Al-Bukhari — Sélection commentée', author:'Imam Al-Bukhari', pages:280, pct:8, chapterAr:'??????? ???????????', free:true, stat1:'500 hadiths', color:'var(--c-hadith)',
    toc:[{ch:'Introduction',name:'Al-Bukhari et son œuvre',p:'1–12'},{ch:'Kitab 1',name:'La Révélation — Bad\' Al-Wahy',p:'13–28'},{ch:'Kitab 2',name:'La Foi — Kitab Al-Iman',p:'29–68'},{ch:'Kitab 3',name:'La Connaissance — Kitab Al-Ilm',p:'69–110'},{ch:'Kitab 4',name:'Les Ablutions — Kitab Al-Wudu',p:'111–150'},{ch:'Kitab 5',name:'La Prière — Kitab Al-Salat',p:'151–220'},{ch:'Annexes',name:'Glossaire & Index thématique',p:'221–280'}],
    pages_content:[
      {chapterAr:'??????? ??????????? · ????????????', pnum:'Page 1 · Introduction', ar:'????? ????????? ???????????? ???????? ???????:\n???????? ????? ????????? ??? ??????????? ????? ???????.', fr:'L\'Imam Al-Bukhari (810–870) a passé 16 ans à compiler son Sahih à partir de 600 000 hadiths examinés. Il n\'en retint que 7 275 (avec répétitions) — environ 2 600 sans. Chaque hadith fut soumis aux critères d\'authenticité les plus stricts de son époque.', note:'Muhammad ibn Ismail Al-Bukhari a commencé à mémoriser les hadiths dès l\'âge de 10 ans. À 16 ans, il connaissait par cœur 70 000 hadiths avec leurs chaînes de transmission.'},
      {chapterAr:'??????? ??????????? · ????? ??????', pnum:'Page 13 · La Révélation', ar:'???????? ?????????? ?????????????? ?????????? ??????? ?????? ??? ?????.\n????? ?????? ????????? ????? ??????? ???????????? ??????????? ????? ??????? ???????????.', fr:'« Les actes ne valent que par les intentions, et chacun n\'obtiendra que ce qu\'il a eu l\'intention de faire. Celui dont l\'émigration est pour Allah et Son messager, son émigration est pour Allah et Son messager. »\n\nRapporté par Umar ibn Al-Khattab ??? ???? ???. C\'est le premier hadith du Sahih — choisi intentionnellement pour rappeler que tout acte commence par l\'intention.', note:'Imam Al-Shafi\'i a dit de ce hadith qu\'il représente "le tiers de la science islamique" — car l\'intention détermine la valeur de tout acte religieux, académique et mondain.'}
    ]},
  'python-intro': {title:"Python pour l'IslamTech", author:'M. Ibrahima Sow', pages:380, pct:42, chapterAr:'?????? ????????????? ?????????????', free:false, stat1:'380 pages', color:'var(--c-cours)',
    toc:[{ch:'Introduction',name:'Philosophie de l\'IslamTech',p:'1–14'},{ch:'Module 1',name:'Bases Python — Variables et types',p:'15–60'},{ch:'Module 2',name:'Fonctions et structures de données',p:'61–110'},{ch:'Module 3',name:'Projet 1 — Calculateur de Zakat',p:'111–160'},{ch:'Module 4',name:'Projet 2 — Calendrier Hijri',p:'161–220'},{ch:'Module 5',name:'Projet 3 — Application Coran',p:'221–290'},{ch:'Module 6',name:'APIs et déploiement',p:'291–340'},{ch:'Annexes',name:'Corrigés & Ressources',p:'341–380'}],
    pages_content:[
      {chapterAr:'?????? · ????????????', pnum:'Page 1 · Introduction', ar:'', fr:'Pourquoi "IslamTech" ? L\'Islam nous enseigne que la connaissance (ilm) est une obligation. Aujourd\'hui, maîtriser l\'informatique, c\'est avoir accès aux outils du monde. Ce livre vous apprend Python non pas comme une fin en soi, mais comme un moyen — pour servir votre communauté, résoudre de vrais problèmes, et glorifier Allah par l\'excellence de votre travail.', note:'Ce manuel est utilisé dans le cursus BTS Développement Web & Mobile de Daara Taysiroul Hassir depuis 2022. Aucun prérequis en programmation n\'est nécessaire.'},
      {chapterAr:'?????? · ???????? ????????', pnum:'Page 15 · Module 1 — Variables', ar:'', fr:'# Votre premier programme Python\n\nprenom = "Ibrahim"\nnom = "Sow"\nage = 19\n\nprint(f"Assalamu Alaykum, {prenom} {nom} !")\nprint(f"Tu as {age} ans.")\n\n# Résultat :\n# Assalamu Alaykum, Ibrahim Sow !\n# Tu as 19 ans.', note:'Les variables sont des "contenants" pour stocker des informations. En Python, pas besoin de déclarer le type — Python le détecte automatiquement. C\'est ce qu\'on appelle le typage dynamique.'}
    ]},
  'ia-maqasid':   {title:'IA & Maqasid Al-Sharia', author:'Dr. Aminata Diallo', pages:290, pct:5, chapterAr:'?????????? ?????????????? ??????????? ???????????', free:false, stat1:'290 pages', color:'var(--c-tech)',
    toc:[{ch:'Préface',name:'L\'ingénieur musulman au XXIe siècle',p:'1–16'},{ch:'Partie 1',name:'Intelligence artificielle — état des lieux',p:'17–80'},{ch:'Partie 2',name:'Les Maqasid Al-Sharia — cadre éthique',p:'81–140'},{ch:'Partie 3',name:'Convergences et tensions',p:'141–200'},{ch:'Partie 4',name:'Applications et recommandations',p:'201–260'},{ch:'Conclusion',name:'Vers une IA islamiquement éthique',p:'261–290'}],
    pages_content:[
      {chapterAr:'IA ??????????? ??????????? · ??????????', pnum:'Page 1 · Préface', ar:'????? ????????? ????? ??????? ?????? ????????', fr:'« Vous n\'avez reçu du savoir qu\'une infime part. » (Al-Isra 17:85)\n\nCe livre est né d\'une question simple : comment un ingénieur en intelligence artificielle peut-il exercer son métier en conscience islamique ? Les algorithmes ne sont pas neutres. Ils reflètent les valeurs — et les biais — de ceux qui les conçoivent. Ce livre propose un cadre pour concevoir une IA au service de la dignité humaine.', note:'Dr. Aminata Diallo est membre du Comité consultatif de l\'ONU sur l\'éthique de l\'IA et cofondatrice de HalalAI, premier label de certification éthique islamique pour les systèmes d\'IA.'}
    ]},
  'ihya':         {title:"Ihya? Ulum Al-Din", author:'Imam Abu Hamid Al-Ghazali', pages:2240, pct:3, chapterAr:'???????? ??????? ???????', free:true, stat1:'4 volumes', color:'var(--c-isl)',
    toc:[{ch:'Volume 1',name:'Actes d\'adoration — Rub\' Al-Ibadat',p:'1–560'},{ch:'Volume 2',name:'Usages courants — Rub\' Al-Adat',p:'561–1080'},{ch:'Volume 3',name:'Les choses qui perdent — Rub\' Al-Muhlikat',p:'1081–1680'},{ch:'Volume 4',name:'Les choses qui sauvent — Rub\' Al-Munjiyat',p:'1681–2240'}],
    pages_content:[
      {chapterAr:'???????? ??????? ??????? · ????????????', pnum:'Page 1 · Introduction générale', ar:'??????? ??????? ??????? ??????? ????????? ???????? ???????? ?????????', fr:'Louange à Allah qui a anobli les sciences et élevé leurs détenteurs en degrés.\n\nCet ouvrage est une revivification. Revivification des sciences de la religion qui s\'étaient ossifiées en ritualisme vide. Al-Ghazali ne réfutait pas la jurisprudence — il cherchait à lui redonner son âme. L\'Ihya est une invitation à l\'action intérieure autant qu\'extérieure.', note:'Écrit après la crise spirituelle d\'Al-Ghazali (1095–1106), l\'Ihya est le fruit de dix ans de retraite, de méditation et d\'enseignement. Imam Al-Nawawi a dit : "Presque (aussi important que le Coran)".'}
    ]},
  'tafsir-fatiha':{title:'Tafsir Al-Fatiha — Exégèse complète', author:'Sh. Abdou Aziz Mbaye', pages:148, pct:0, chapterAr:'???????? ??????????', free:true, stat1:'148 pages', color:'var(--c-tafsir)',
    toc:[{ch:'Introduction',name:'Al-Fatiha — La Mère du Livre',p:'1–12'},{ch:'V.1',name:'??????? — La Basmala',p:'13–28'},{ch:'V.2',name:'????? ??? ?? ????????',p:'29–52'},{ch:'V.3-4',name:'?????? ?????? · ???? ??? ?????',p:'53–82'},{ch:'V.5',name:'???? ???? ????? ??????',p:'83–110'},{ch:'V.6-7',name:'????? ?????? · ????? ?????',p:'111–148'}],
    pages_content:[
      {chapterAr:'???????? ?????????? · ????????????', pnum:'Page 1 · La Mère du Livre', ar:'??????? ??????? ????? ????????????', fr:'Al-Fatiha est appelée "Umm Al-Quran" — la Mère du Coran — car elle en résume les thèmes fondamentaux : la louange, l\'Unicité divine, la relation entre le serviteur et son Seigneur, et la supplication pour la guidance.\n\nCette sourate est récitée au minimum 17 fois par jour dans les prières obligatoires. Chaque récitation est une conversation directe avec Allah, comme l\'établit le hadith Qudsi dans Sahih Muslim.', note:'Le Prophète ? a dit : "Al-Fatiha est une guérison pour tout, sauf la mort." (Musannaf Ibn Abi Shayba). Cheikh Mbaye recommande de méditer chaque verset séparément avant d\'apprendre le tafsir complet.'}
    ]},
  'sirah':        {title:'La Sirah du Prophète ?', author:"D'après Ibn Hisham · Daara Taysiroul Hassir", pages:520, pct:0, chapterAr:'?????????? ?????????????', free:true, stat1:'520 pages', color:'var(--c-hist)',
    toc:[{ch:'Partie 1',name:'L\'Arabie avant l\'Islam — Jahiliyya',p:'1–60'},{ch:'Partie 2',name:'La naissance et l\'enfance du Prophète ?',p:'61–120'},{ch:'Partie 3',name:'La Révélation et la mission à La Mecque',p:'121–220'},{ch:'Partie 4',name:'L\'Hégire — Migration vers Médine',p:'221–320'},{ch:'Partie 5',name:'La construction de l\'État islamique',p:'321–420'},{ch:'Partie 6',name:'La conquête de La Mecque et le décès',p:'421–520'}],
    pages_content:[
      {chapterAr:'?????????? · ??????????', pnum:'Page 1 · Introduction', ar:'?????? ??????? ????? ?????????? ????????? ??????? ????? ?????????', fr:'Cette Sirah est une adaptation destinée aux jeunes générations africaines. Elle s\'appuie sur les sources classiques — Ibn Hisham, Al-Tabari, Ibn Kathir — tout en adoptant un langage contemporain et en mettant en lumière les parallèles avec l\'histoire de l\'Islam en Afrique de l\'Ouest.\n\nLire la vie du Prophète ?, c\'est lire le mode d\'emploi de l\'humanité.', note:'Cette édition pédagogique de Daara Taysiroul Hassir a été révisée par un comité de cinq scholars et est utilisée dans tous les cursus Sciences islamiques de la daara depuis 2019.'}
    ]},
  'usul-fiqh':    {title:'Usul Al-Fiqh — Introduction', author:'Dr. Moustapha Kane', pages:220, pct:0, chapterAr:'??????? ??????', free:true, stat1:'220 pages', color:'var(--c-hadith)',
    toc:[{ch:'Introduction',name:'Qu\'est-ce que l\'Usul Al-Fiqh ?',p:'1–18'},{ch:'Ch.1',name:'Les sources du droit islamique — Al-Adilla',p:'19–68'},{ch:'Ch.2',name:'Le Coran comme source juridique',p:'69–108'},{ch:'Ch.3',name:'La Sunnah et sa classification',p:'109–152'},{ch:'Ch.4',name:'Al-Ijma\' et Al-Qiyas',p:'153–190'},{ch:'Conclusion',name:'Usul et défis contemporains',p:'191–220'}],
    pages_content:[
      {chapterAr:'??????? ?????? · ??????????', pnum:'Page 1 · Introduction', ar:'??????? ??????? ???? ??????????? ??????? ??????????? ????? ????? ?????????? ?????????? ????????????', fr:'L\'Usul Al-Fiqh est la science des principes permettant de déduire les règles juridiques islamiques (ahkam) à partir des sources. C\'est la "grammaire" du droit islamique — sans elle, même une maîtrise du Coran et du Hadith ne suffit pas pour émettre des fatwas valides.\n\nCe manuel s\'adresse aux étudiants du niveau Licence Sciences islamiques, mais sa rigueur en fait aussi une référence pour les professionnels cherchant à appliquer la Sharia dans des contextes contemporains.', note:'Dr. Kane recommande de lire ce livre en parallèle avec un recueil de Fiqh pratique (Maliki de préférence) afin d\'ancrer les abstractions d\'Usul dans des cas concrets.'}
    ]},
  'arabe-intermediaire':{title:'Grammaire Arabe — Niveau Intermédiaire', author:'Ustaza Khadija Mbaye', pages:248, pct:0, chapterAr:'???????? ?????????', free:false, stat1:'248 pages', color:'var(--c-isl)',
    toc:[{ch:'Révision',name:'Rappels du niveau débutant',p:'1–20'},{ch:'Nahw 1',name:'Les états d\'un nom — Al-I\'rab',p:'21–68'},{ch:'Nahw 2',name:'Les types de phrases — Jumal',p:'69–120'},{ch:'Sarf 1',name:'Conjugaison et dérivation — Tasrif',p:'121–180'},{ch:'Textes',name:'Lectures de textes coraniques commentés',p:'181–220'},{ch:'Exercices',name:'Corrigés et dictionnaires',p:'221–248'}],
    pages_content:[
      {chapterAr:'???????? · ????????????', pnum:'Page 1 · Rappels', ar:'????????? ????????? ??????????? ???: ???? ??????? ??????', fr:'La phrase arabe complète est composée de trois types de mots : le nom (ism), le verbe (fi\'l) et la particule (harf). Rappel clé : en arabe, le verbe peut constituer à lui seul une phrase complète — "??????" (il est parti) est une phrase valide sans sujet explicite, car le sujet est inclus dans la désinence verbale.', note:'Ustaza Khadija recommande de revoir la table des pronoms personnels avant d\'entamer ce chapitre. La maîtrise de la désinence verbale est la clé de voûte de tout le niveau intermédiaire.'}
    ]},
  'linux-daara':  {title:'Linux & Réseaux — Guide pratique', author:'Dr. Ibrahima Cissé', pages:412, pct:0, chapterAr:'???????? ?????????????', free:false, stat1:'412 pages', color:'var(--c-tech)',
    toc:[{ch:'Module 1',name:'Introduction à Linux — Histoire et philosophie',p:'1–40'},{ch:'Module 2',name:'La ligne de commande — Bash essentiel',p:'41–100'},{ch:'Module 3',name:'Système de fichiers et permissions',p:'101–160'},{ch:'Module 4',name:'Réseaux — TCP/IP, DNS, DHCP',p:'161–240'},{ch:'Module 5',name:'Sécurité — Firewall, SSH, cryptographie',p:'241–320'},{ch:'Module 6',name:'Serveurs Web et déploiement',p:'321–380'},{ch:'Labs',name:'Travaux pratiques corrigés',p:'381–412'}],
    pages_content:[
      {chapterAr:'???????? · ?????????? ????????????', pnum:'Page 1 · Introduction', ar:'', fr:'Linux est plus qu\'un système d\'exploitation — c\'est une philosophie : la liberté, la transparence et la collaboration. Créé par Linus Torvalds en 1991, le noyau Linux est aujourd\'hui le cœur de 96% des serveurs web mondiaux, de l\'ensemble des superordinateurs, et d\'Android.\n\nPour l\'ingénieur musulman, le logiciel libre résonne avec nos valeurs : partage du savoir, transparence des outils, service à la communauté. Ce livre vous formera au niveau professionnel.', note:'Ce manuel correspond aux objectifs du BTS Informatique Daara Taysiroul Hassir et prépare aux certifications LPIC-1 et CompTIA Linux+. Les labs pratiques sont conçus pour fonctionner sur VirtualBox ou directement sur Ubuntu Desktop.'}
    ]},
  'react-halal':  {title:"React.js pour l'IslamTech", author:'M. Ousmane Ba', pages:340, pct:0, chapterAr:'?????? ????????????? ?????????????', free:false, stat1:'340 pages', color:'var(--c-tech)',
    toc:[{ch:'Introduction',name:'React et l\'écosystème JavaScript',p:'1–20'},{ch:'Ch.1',name:'Composants et JSX',p:'21–70'},{ch:'Ch.2',name:'State et props',p:'71–130'},{ch:'Ch.3',name:'Hooks — useState, useEffect',p:'131–190'},{ch:'Ch.4',name:'Projet — App de récitation Coran',p:'191–270'},{ch:'Ch.5',name:'Déploiement sur Vercel / Netlify',p:'271–340'}],
    pages_content:[
      {chapterAr:'?????? · ????????????', pnum:'Page 1 · Introduction', ar:'', fr:'React.js est la bibliothèque JavaScript la plus utilisée au monde pour construire des interfaces utilisateur. Créé par Facebook en 2013, il est utilisé par Meta, Airbnb, Netflix, Twitter — et désormais par de nombreuses startups islamiques comme Muslim Pro et Quran.com.\n\nCe livre vous apprend React à travers des projets concrets à impact islamique : une application de récitation Coran avec audio intégré, un dashboard de suivi de Hifz, et un générateur de calendrier de ramadan.', note:'Prérequis : maîtrise des bases HTML/CSS et JavaScript. Ce livre fait suite au manuel "Python pour l\'IslamTech" du même auteur dans la collection Daara Taysiroul Hassir IslamTech.'}
    ]},
  'tajwid-complet':{title:'Tajwid Complet — Règles et exercices', author:'Sh. Abdou Aziz Mbaye', pages:190, pct:0, chapterAr:'???????? ??????????', free:true, stat1:'190 pages', color:'var(--c-tafsir)',
    toc:[{ch:'Introduction',name:'Importance du Tajwid — obligation ou recommandation ?',p:'1–14'},{ch:'Ch.1',name:'Makharij Al-Huruf — Points d\'articulation',p:'15–44'},{ch:'Ch.2',name:'Sifat Al-Huruf — Caractéristiques des lettres',p:'45–80'},{ch:'Ch.3',name:'Ahkam Al-Nun Al-Sakina — Règles du Nun',p:'81–114'},{ch:'Ch.4',name:'Ahkam Al-Madd — Les prolongations',p:'115–150'},{ch:'Ch.5',name:'Al-Waqf wa Al-Ibtida — Pause et reprise',p:'151–190'}],
    pages_content:[
      {chapterAr:'???????? ?????????? · ????????', pnum:'Page 1 · Introduction', ar:'????????? ???????? ?????????', fr:'« Et récite le Coran lentement et distinctement. » (Al-Muzzammil 73:4)\n\nLe Tajwid est-il obligatoire (wajib) ou seulement recommandé (mustahabb) ? La majorité des scholars s\'accordent : le Tajwid est obligatoire (fard kifaya) pour la communauté — pas de telle façon que chaque individu doive l\'enseigner, mais de façon à ce qu\'il existe des maîtres. Pour l\'étudiant qui apprend, le corriger est obligatoire.', note:'Ce manuel accompagne le cours "Maîtriser le Tajwid" disponible sur la plateforme e-learning de Daara Taysiroul Hassir. Cheikh Mbaye recommande de l\'utiliser avec les fichiers audio de correction téléchargeables depuis l\'espace étudiant.'}
    ]},
  'histoire-dakar':{title:"Histoire de l'Islam au Sénégal", author:'Pr. Fatou Diallo', pages:480, pct:0, chapterAr:'?????????? ??? ????????????', free:true, stat1:'480 pages', color:'var(--c-hist)',
    toc:[{ch:'Partie 1',name:'Les premières traces islamiques au Sénégal (VIIe–XIe siècles)',p:'1–80'},{ch:'Partie 2',name:'L\'Empire du Mali et la diffusion de l\'Islam',p:'81–160'},{ch:'Partie 3',name:'Les confréries soufies — Mouridisme, Tijaniyya',p:'161–260'},{ch:'Partie 4',name:'Islam et colonisation (XIXe–XXe siècles)',p:'261–360'},{ch:'Partie 5',name:'L\'Islam sénégalais contemporain',p:'361–480'}],
    pages_content:[
      {chapterAr:'?????????? ??? ???????????? · ????????????', pnum:'Page 1 · Introduction', ar:'', fr:'Le Sénégal est aujourd\'hui l\'un des pays africains où l\'Islam est le plus profondément ancré dans la culture, l\'art, l\'architecture et la vie quotidienne. 95% de la population est musulmane — mais comment cela s\'est-il construit sur mille ans ?\n\nCe livre retrace l\'histoire de cette islamisation progressive, pacifique pour l\'essentiel, portée par des commerçants, des savants itinérants, et des marabouts fondateurs de confréries qui ont su intégrer l\'Islam dans les structures sociales préexistantes.', note:'Pr. Fatou Diallo est professeure d\'Histoire à l\'Université Cheikh Anta Diop de Dakar. Ce livre est son œuvre principale, primée par l\'Institut du Monde Arabe en 2021.'}
    ]},
  'default': {title:'Ressource bibliothèque', author:'Daara Taysiroul Hassir', pages:200, pct:0, chapterAr:'??????????', free:true, stat1:'—', color:'var(--gold)',
    toc:[{ch:'Chapitre 1',name:'Introduction',p:'1–20'},{ch:'Chapitre 2',name:'Contenu principal',p:'21–100'},{ch:'Chapitre 3',name:'Approfondissement',p:'101–180'},{ch:'Annexes',name:'Ressources complémentaires',p:'181–200'}],
    pages_content:[{chapterAr:'?????????? · ????????????', pnum:'Page 1', ar:'', fr:'Contenu de la ressource.', note:''}]}
};
let readerPage = 1;
let readerKey = 'muwatta';

function openReader(key, title, author) {
  readerKey = key;
  const d = BOOKS_DATA[key] || {...BOOKS_DATA['default'], title, author};
  document.getElementById('reader-title').textContent = d.title;
  document.getElementById('reader-author').textContent = d.author;
  document.getElementById('ra-title').textContent = d.title;
  document.getElementById('ra-meta').textContent = d.author + ' · ' + d.pages + ' pages · ' + (d.free ? 'Accès libre ??' : 'Inscrits ?');
  document.getElementById('rf-total').textContent = '/ ' + d.pages;
  readerPage = 1;
  document.getElementById('rf-page-input').value = 1;
  // Mettre à jour les stats du panneau latéral
  const statNums = document.querySelectorAll('.rbi-stat-n');
  if (statNums[0]) statNums[0].textContent = d.stat1 || d.pages + ' p.';
  if (statNums[2]) statNums[2].textContent = d.free ? '4.9?' : '4.8?';
  // Construire la table des matières dynamique
  const toc = document.querySelector('.reader-toc');
  const tocHead = toc.querySelector('.rtoc-head');
  toc.querySelectorAll('.rtoc-item').forEach(i => i.remove());
  (d.toc || []).forEach((ch, idx) => {
    const item = document.createElement('div');
    item.className = 'rtoc-item' + (idx === 0 ? ' active' : '');
    item.innerHTML = `<div class="rtoc-ch">${ch.ch}</div><div class="rtoc-name">${ch.name}</div><div class="rtoc-pg">p. ${ch.p}</div>`;
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');

    const activateTocItem = () => {
      toc.querySelectorAll('.rtoc-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      toc.querySelectorAll('.rtoc-item').forEach(i => i.setAttribute('aria-pressed', 'false'));
      item.setAttribute('aria-pressed', 'true');
      renderPage(key, idx);
    };

    item.addEventListener('click', activateTocItem);
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activateTocItem();
      }
    });
    toc.appendChild(item);
  });
  // Afficher la première page
  renderPage(key, 0);
  updateReaderProgress(d.pct);
  document.getElementById('reader-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderPage(key, pageIdx) {
  const d = BOOKS_DATA[key] || BOOKS_DATA['default'];
  const pages = d.pages_content || [];
  const p = pages[pageIdx] || pages[0] || {chapterAr: d.chapterAr, pnum: 'Page 1', ar: '', fr: 'Contenu disponible pour les inscrits.', note: ''};
  document.getElementById('pdf-chapter-ar').textContent = p.chapterAr;
  document.getElementById('pdf-page-num').textContent = p.pnum;
  // Construire le contenu de la page
  let html = '';
  if (p.ar) {
    html += `<div class="pdf-ar-text" dir="rtl">${p.ar.replace(/\n/g,'<br>')}</div>`;
  }
  if (p.fr) {
    html += `<div class="pdf-fr-text">${p.fr.replace(/\n/g,'<br><br>')}</div>`;
  }
  if (p.note) {
    html += `<div class="pdf-note"><strong>Note : </strong>${p.note}</div>`;
  }
  // Animer le changement
  const content = document.getElementById('pdf-content');
  content.style.opacity = '0';
  setTimeout(() => {
    content.innerHTML = html;
    content.style.opacity = '1';
  }, 180);
  content.style.transition = 'opacity 0.18s ease';
}
function closeReader() {
  document.getElementById('reader-overlay').classList.remove('open');
  document.body.style.overflow = '';
}
function updateReaderProgress(pct) {
  document.getElementById('rf-pfill').style.width = pct + '%';
  document.getElementById('rf-pct').textContent = pct + '%';
  document.getElementById('reader-prog').style.width = pct + '%';
  const statNums = document.querySelectorAll('.rbi-stat-n');
  if (statNums[1]) statNums[1].textContent = pct + '%';
}
function readerNext() {
  const d = BOOKS_DATA[readerKey] || BOOKS_DATA['default'];
  readerPage = Math.min(readerPage + 1, d.pages);
  document.getElementById('rf-page-input').value = readerPage;
  updateReaderProgress(Math.round(readerPage / d.pages * 100));
  // Naviguer dans les pages du lecteur si dispo
  const pages = d.pages_content || [];
  const idx = Math.min(readerPage - 1, pages.length - 1);
  if (pages.length > 1) renderPage(readerKey, idx);
  // Mettre à jour la TOC active
  const tocItems = document.querySelectorAll('.rtoc-item');
  const tocIdx = Math.min(idx, tocItems.length - 1);
  tocItems.forEach((i,n) => i.classList.toggle('active', n === tocIdx));
}
function readerPrev() {
  readerPage = Math.max(1, readerPage - 1);
  document.getElementById('rf-page-input').value = readerPage;
  const d = BOOKS_DATA[readerKey] || BOOKS_DATA['default'];
  updateReaderProgress(Math.round(readerPage / d.pages * 100));
  const pages = d.pages_content || [];
  const idx = Math.max(0, readerPage - 1);
  if (pages.length > 1) renderPage(readerKey, Math.min(idx, pages.length - 1));
}
function jumpToPage(p) {
  const d = BOOKS_DATA[readerKey] || BOOKS_DATA['default'];
  readerPage = Math.min(Math.max(1, parseInt(p)||1), d.pages);
  document.getElementById('rf-page-input').value = readerPage;
  updateReaderProgress(Math.round(readerPage / d.pages * 100));
}
function seekReader(e, bar) {
  const r = bar.getBoundingClientRect();
  const pct = Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100));
  const d = BOOKS_DATA[readerKey] || BOOKS_DATA['default'];
  readerPage = Math.round(pct / 100 * d.pages) || 1;
  document.getElementById('rf-page-input').value = readerPage;
  updateReaderProgress(Math.round(pct));
}
function changePage(n, el) {
  document.querySelectorAll('.rtoc-item').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('pdf-page-num').textContent = 'Chapitre ' + n;
}
function setReaderMode(mode, btn) {
  document.querySelectorAll('.rc-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}
function updateTocActive(page) {
  const d = BOOKS_DATA[readerKey] || BOOKS_DATA['default'];
  if (!d.toc) return;
}

function bindReaderNoticeButton(container, message) {
  const button = container.querySelector('.ra-add-note');
  if (!button) return;
  button.setAttribute('type', 'button');
  button.addEventListener('click', () => {
    alert(message);
  });
}

// Notes dynamiques par livre
function raTab(tab, btn) {
  document.querySelectorAll('.ra-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const content = document.getElementById('ra-content');
  const d = BOOKS_DATA[readerKey] || BOOKS_DATA['default'];
  if (tab === 'signets') {
    content.innerHTML = '<div style="padding:16px;text-align:center;font-size:0.78rem;color:var(--tm3)">Aucun signet.<br><br><button class="ra-add-note">+ Ajouter un signet</button></div>';
    bindReaderNoticeButton(content, 'Signets disponibles pour les inscrits');
  } else if (tab === 'infos') {
    const infoMap = {
      'muwatta':'Mazhab : Maliki · Langue : AR+FR · Période : 750 EC · Éd. DAN 2023',
      'bukhari':'Recueil : Sahih · Langue : AR+FR · Période : 846 EC · Éd. DAN 2022',
      'python-intro':'Niveau : Débutant ? Intermédiaire · Python 3.11 · Mise à jour 2024',
      'ia-maqasid':'Niveau : Avancé · Bac+3 requis · Révisé par comité scholars',
      'ihya':'4 volumes · Niveau : Intermédiaire-Avancé · Classique du Xe siècle',
      'tafsir-fatiha':'Bilingue AR-FR · Niveau : Tous · Illustré · Audio disponible',
      'sirah':'Adapté jeunes adultes · Illustré · Validé scholars · Prix IMA 2021',
    };
    content.innerHTML = `<div style="font-size:0.78rem;color:var(--tm2);line-height:1.8;padding:4px 0">
      <strong style="color:var(--gold-l)">${d.title}</strong><br>
      <em style="color:var(--tm3)">${d.author}</em><br><br>
      ${infoMap[readerKey] || 'Ressource Daara Taysiroul Hassir · Accès ' + (d.free ? 'libre ??' : 'inscrits ?')}<br><br>
      <strong style="color:var(--gold-l)">Pages :</strong> ${d.pages}<br>
      <strong style="color:var(--gold-l)">Accès :</strong> ${d.free ? 'Libre ??' : 'Inscrits ?'}
    </div>`;
  } else {
    const notesMap = {
      'muwatta': [['Concept clé : ?amal ahl al-Madina (pratique médinoise) comme source juridique unique au Mazhab Maliki.','p. 1'],['Silsilat Al-Dhahab : chaîne Malik ? Nafi\' ? Ibn Umar, la plus fiable de l\'Islam.','p. 9']],
      'bukhari': [['Premier hadith du Bukhari = hadith de l\'intention. Choisi délibérément pour rappeler la pureté de l\'acte.','p. 13'],['Al-Bukhari a examiné 600 000 hadiths pour en retenir 2 600 sans répétitions.','p. 1']],
      'python-intro': [['Différence clé : Python = typage dynamique. Pas besoin de déclarer int/str.','p. 15'],['Projet Zakat : f-string pour formater les montants. Attention aux float !','p. 111']],
      'ia-maqasid': [['Maqasid = 5 nécessités : Dîn, Nafs, Aql, Nasl, Mal. L\'IA doit les protéger, jamais les menacer.','p. 1']],
    };
    const notes = notesMap[readerKey] || [['Commencez à prendre des notes en lisant ce livre.','—']];
    content.innerHTML = notes.map(([txt, pg]) => `<div class="ra-note"><div class="ra-note-text">${txt}</div><div class="ra-note-meta"><span>Note</span><span>${pg}</span></div></div>`).join('') +
      `<button class="ra-add-note">+ Ajouter une note</button>`;
    bindReaderNoticeButton(content, 'Ajout de notes disponible pour les inscrits');
  }
}
// Fermer avec Escape
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeReader(); });
