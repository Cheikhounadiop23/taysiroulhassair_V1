const fs = require('fs');
const file = 'frontend/src/app/contact/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const replacements = {
  '📞': '<Phone className="w-5 h-5" />',
  '💬': '<MessageCircle className="w-5 h-5" />',
  '✉️': '<Mail className="w-5 h-5" />',
  '✉': '<Mail className="w-5 h-5" />',
  '🎓': '<GraduationCap className="w-5 h-5" />',
  '🤝': '<Handshake className="w-5 h-5" />',
  '👨‍👩‍👧': '<Users className="w-5 h-5" />',
  '📰': '<Newspaper className="w-5 h-5" />',
  '✓': '<Check className="w-5 h-5" />',
  '📋': '<ClipboardList className="w-5 h-5" />',
  '🏛️': '<Landmark className="w-5 h-5" />',
  '🏛': '<Landmark className="w-5 h-5" />',
  '💰': '<Coins className="w-5 h-5" />',
  '📖': '<BookOpen className="w-5 h-5 inline-block mr-1" />',
  '🖥️': '<Monitor className="w-5 h-5" />',
  '🖥': '<Monitor className="w-5 h-5" />',
  '🤖': '<Bot className="w-5 h-5" />',
  '🗺️': '<MapIcon className="w-5 h-5" />',
  '🗺': '<MapIcon className="w-5 h-5" />',
  '☪': '<Moon className="w-5 h-5" />',
  '✦': '<Sparkles className="w-8 h-8" />',
  '📍': '<MapPin className="w-5 h-5 inline-block mr-1" />',
  '🌐': '<Globe className="w-5 h-5" />',
  '★': '<Star className="w-4 h-4 inline-block text-yellow-500" />',
  '🚌': '<Bus className="w-5 h-5 inline-block mr-1" />',
  '📘': '<Facebook className="w-5 h-5" />',
  '📸': '<Instagram className="w-5 h-5" />',
  '💼': '<Linkedin className="w-5 h-5" />',
  '💻': '<Laptop className="w-4 h-4 inline-block mr-1" />',
  '🌍': '<Globe className="w-4 h-4 inline-block mr-1" />'
};

for (const [emoji, replacement] of Object.entries(replacements)) {
  content = content.split(emoji).join(replacement);
}

// Add imports
const importStatement = `import { Phone, MessageCircle, Mail, GraduationCap, Handshake, Users, Newspaper, Check, ClipboardList, Landmark, Coins, BookOpen, Monitor, Bot, Map as MapIcon, Moon, Sparkles, MapPin, Globe, Star, Bus, Facebook, Instagram, Linkedin, Laptop } from 'lucide-react';\n`;

// Find where to inject import (after the first import)
if (!content.includes('lucide-react')) {
    content = content.replace(/import Link from 'next\/link';/, `import Link from 'next/link';\n${importStatement}`);
}

fs.writeFileSync(file, content);
console.log('Emojis replaced with Lucide icons!');
