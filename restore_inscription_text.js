const fs = require('fs');

const file = 'frontend/public/script/daara_taysiroul_hassir_inscription.js';
let content = fs.readFileSync(file, 'utf8');

const replacements = [
  // daara
  ["ico: '??'", "ico: '🕌'"],
  ["quote_ar: '???? ?????? ???????? ????????? ????? ??????'", "quote_ar: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ'"],
  ["test_av: '??'", "test_av: '👨‍💻'"],
  ["label:'???? Licence Hifz & Informatique'", "label:'🎓 Licence Hifz & Informatique'"],
  ["label:'???? Licence Sciences Islamiques'", "label:'📚 Licence Sciences Islamiques'"],
  ["label:'??? BTS Développement Web & Mobile'", "label:'💻 BTS Développement Web & Mobile'"],
  ["label:'??? Licence Géomatique & SIG'", "label:'🌍 Licence Géomatique & SIG'"],
  ["label:'?? Master IA & Éthique Islamique'", "label:'🤖 Master IA & Éthique Islamique'"],

  // elearning
  ["ico: '??'", "ico: '💻'"],
  ["quote_ar: '??????? ??????? ??????? ??????? ??????'", "quote_ar: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ'"],
  ["test_av: '??'", "test_av: '👩‍💻'"],
  ["label:'?? Cours de Tajwid — Débutant à Avancé'", "label:'📖 Cours de Tajwid — Débutant à Avancé'"],
  ["label:'?? Python pour l\\'IslamTech'", "label:'🐍 Python pour l\\'IslamTech'"],
  ["label:'?? Arabe Classique Intensif'", "label:'🗣️ Arabe Classique Intensif'"],
  ["label:'?? Fiqh des Muamalat numériques'", "label:'⚖️ Fiqh des Muamalat numériques'"],
  ["label:'?? IA & Éthique Islamique'", "label:'🤖 IA & Éthique Islamique'"],
  ["label:'?? Parcours certifiant complet'", "label:'🎓 Parcours certifiant complet'"],

  // asso
  ["ico: '??'", "ico: '🤝'"],
  ["quote_ar: '???????????? ??????? ??????? ????????'", "quote_ar: 'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا'"],
  ["test_av: '??'", "test_av: '🧕'"],
  ["label:'?? Al-Mubtakir — Club Informatique'", "label:'💻 Al-Mubtakir — Club Informatique'"],
  ["label:'?? Halqat Taysiroul Hassir — Cercle Coranique'", "label:'📖 Halqat Taysiroul Hassir — Cercle Coranique'"],
  ["label:'?? Nafâa — Service Communautaire'", "label:'🤝 Nafâa — Service Communautaire'"],
  ["label:'?? Al-Fasaha — Débat & Éloquence'", "label:'🗣️ Al-Fasaha — Débat & Éloquence'"],
  ["label:'? Al-Quwwa — Sport & Bien-être'", "label:'⚽ Al-Quwwa — Sport & Bien-être'"],
  ["label:'?? Zakhraf — Arts Islamiques'", "label:'🎨 Zakhraf — Arts Islamiques'"],

  // partner
  ["ico: '???'", "ico: '🏛️'"],
  ["quote_ar: '????????????? ????? ??????? ???????????'", "quote_ar: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى'"],
  ["test_av: '???'", "test_av: '🏢'"],
  ["label:'?? École islamique partenaire'", "label:'🏫 École islamique partenaire'"],
  ["label:'?? Mosquée / Association islamique'", "label:'🕌 Mosquée / Association islamique'"],
  ["label:'?? Entreprise — stages & emplois'", "label:'🏢 Entreprise — stages & emplois'"],
  ["label:'?? ONG / Organisation humanitaire'", "label:'🤝 ONG / Organisation humanitaire'"],
  ["label:'?? Média & Communication islamique'", "label:'📺 Média & Communication islamique'"],

  // success message
  ["???? ???? ????'", "إن شاء الله'"],
  ["???? ???? ????`;", "بارك الله فيكم`;"],
];

replacements.forEach(([search, replace]) => {
  content = content.replace(search, replace);
  // Do it globally in case of multiple occurrences, though they are mostly specific lines
  // actually wait, replace only does the first occurrence if it's a string, which is what we want for specific ordering but we have multiple '??'
  // So for things like ico: '??' that are ambiguous, it will replace the first one it finds.
  // We need to be careful. Let's do it sequentially.
});

// For any remaining things like '?' chars that are used as check marks:
content = content.replace(/textContent = '\?'/g, "textContent = '✓'");
content = content.replace(/'\? '/g, "'✓ '");

// Oh wait, let's fix the character encoding artifacts like "Débutant à Avancé" which might be "Dbutant  Avanc"
content = content.replace(/Dbutant  Avanc/g, "Débutant à Avancé");
content = content.replace(/l'IslamTech/g, "l'IslamTech");
content = content.replace(/Muamalat numriques/g, "Muamalat numériques");
content = content.replace(/thique Islamique/g, "Éthique Islamique");
content = content.replace(/Al-Mubtakir  Club/g, "Al-Mubtakir — Club");
content = content.replace(/Hassir  Cercle/g, "Hassir — Cercle");
content = content.replace(/Nafa  Service/g, "Nafâa — Service");
content = content.replace(/Al-Fasaha  Dbat/g, "Al-Fasaha — Débat");
content = content.replace(/Zakhraf  Arts/g, "Zakhraf — Arts");
content = content.replace(/cole islamique/g, "École islamique");
content = content.replace(/Mosque \/ Association/g, "Mosquée / Association");
content = content.replace(/Entreprise  stages/g, "Entreprise — stages");
content = content.replace(/Mdia \u0026 Communication/g, "Média & Communication");
content = content.replace(/a t reue/g, "a été reçue");
content = content.replace(/a t envoy/g, "a été envoyé");
content = content.replace(/quipe vous contactera/g, "équipe vous contactera");
content = content.replace(/4872h/g, "48–72h");
content = content.replace(/Gomatique/g, "Géomatique");
content = content.replace(/Dveloppement/g, "Développement");
content = content.replace(/loquence/g, "Éloquence");

fs.writeFileSync(file, content, 'utf8');
console.log('Fixed encoding and emojis.');
