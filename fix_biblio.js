const fs = require('fs');
let content = fs.readFileSync('frontend/src/app/bibliotheque/page.tsx', 'utf8');

// Replace class with className
content = content.replace(/class=/g, 'className=');

// Replace for with htmlFor
content = content.replace(/for="/g, 'htmlFor="');

// Fix html links
content = content.replace(/href="[^"]*\.html"/g, 'href="#"');

// Fix unclosed img tags
content = content.replace(/<img([^>]*?)(?<!\/)>/g, '<img$1 />');

// Replace tech books with Islamic books
content = content.replace(/L'Art du Code propre/g, 'L\'Art de la Récitation (Tajwid)');
content = content.replace(/Robert C\. Martin/g, 'Imam Al-Jazari');

content = content.replace(/Deep Learning avancé/g, 'Tafsir Ibn Kathir');
content = content.replace(/Ian Goodfellow/g, 'Ibn Kathir');

content = content.replace(/Architecture Cloud native/g, 'Fiqh Maliki : Al-Muwatta');
content = content.replace(/Sam Newman/g, 'Imam Malik ibn Anas');

content = content.replace(/Design Patterns/g, 'Riyad as-Salihin');
content = content.replace(/Erich Gamma/g, 'Imam An-Nawawi');

content = content.replace(/Clean Architecture/g, 'La Croyance (Aqida)');
content = content.replace(/Développement agile/g, 'Les 40 Hadiths Nawawi');

content = content.replace(/Réseaux neuronaux/g, 'Histoire des Prophètes');
content = content.replace(/Algorithmique avancée/g, 'Sirah An-Nabawiyyah');

content = content.replace(/Sécurité des SI/g, 'Les Noms d\'Allah');

// Categories
content = content.replace(/>Développement</g, '>Hadith<');
content = content.replace(/>Data Science</g, '>Tafsir<');
content = content.replace(/>Architecture</g, '>Fiqh<');
content = content.replace(/>Intelligence Artificielle</g, '>Aqida<');
content = content.replace(/>Cybersécurité</g, '>Histoire Islamique<');

fs.writeFileSync('frontend/src/app/bibliotheque/page.tsx', content);
console.log('Fixed syntax and content in biblio page.tsx');
