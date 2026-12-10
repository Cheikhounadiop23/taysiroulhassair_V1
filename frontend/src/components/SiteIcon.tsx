// Catalogue d’icônes Lucide. Résout une clé ou un symbole historique vers un composant SVG afin d’unifier l’affichage des icônes utilisées dans les pages.

import {
  Award,
  Activity,
  Archive,
  ArrowDown,
  ArrowUpRight,
  Atom,
  Bird,
  Bed,
  Bookmark,
  BookMarked,
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  CheckCircle2,
  Circle,
  CircleDollarSign,
  ClipboardList,
  Copyright,
  Bot,
  Building2,
  Camera,
  Clock3,
  Coffee,
  Eye,
  FileText,
  Globe2,
  GraduationCap,
  Handshake,
  HandHeart,
  Hospital,
  House,
  Landmark,
  Mail,
  Laptop,
  LibraryBig,
  Lightbulb,
  LockKeyhole,
  MapPin,
  Mic,
  Image,
  Microscope,
  Palette,
  Paintbrush,
  Pencil,
  Phone,
  Radio,
  Rocket,
  Ruler,
  Satellite,
  Scale,
  Shield,
  SkipBack,
  SkipForward,
  Sun,
  Moon,
  PenLine,
  Repeat2,
  School,
  ScrollText,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  Star,
  Sunrise,
  Trees,
  Trophy,
  UsersRound,
  Utensils,
  Waves,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { createElement } from 'react';

const icons: Record<string, LucideIcon> = {
  Activity, Archive, ArrowDown, ArrowUpRight, Atom, Award, Bed, Bird, Bookmark, BookMarked, BookOpen,
  Bot, Building2, CalendarDays, Camera, ChartNoAxesColumn, CheckCircle2, Circle,
  CircleDollarSign, ClipboardList, Clock3, Coffee, Copyright, Eye, FileText, Globe2,
  GraduationCap, Handshake, HandHeart, Hospital, House, Image, Landmark, Laptop,
  LibraryBig, Lightbulb, LockKeyhole, Mail, MapPin, Mic, Microscope, Moon, Palette,
  Paintbrush, PenLine, Pencil, Phone, Radio, Repeat2, Rocket, Ruler, Satellite, Scale,
  School, ScrollText, Search, Shield, ShieldCheck, SkipBack, SkipForward, Smartphone,
  Sparkles, Sprout, Star, Sun, Sunrise, Trees, Trophy, UsersRound, Utensils, Waves, Zap,
};

const emojiIcons: Record<string, LucideIcon> = {
  '📖': BookOpen, '📗': BookOpen, '📚': LibraryBig, '📿': BookMarked, '📜': ScrollText,
  '🕌': Moon, '🌙': Moon, '🏛': Landmark, '🏦': Landmark, '🏫': School, '🎓': GraduationCap,
  '⚡': Zap, '🤖': Bot, '🏆': Trophy, '🏅': Award, '🤝': Handshake, '🌍': Globe2, '🌐': Globe2,
  '📱': Smartphone, '💻': Laptop, '🎤': Mic, '✍': PenLine, '🔍': Search, '👁': Eye,
  '📸': Camera, '📍': MapPin, '⏱': Clock3, '👥': UsersRound, '👨': UsersRound, '👩': UsersRound,
  '👧': UsersRound, '👦': UsersRound, '💡': Lightbulb, '☕': Coffee, '🔁': Repeat2,
  '🌅': Sunrise, '🛏': Bed, '🍽': Utensils, '🔒': LockKeyhole, '🏥': Hospital, '🏠': House,
  '🌿': Sprout, '🌳': Trees, '🌊': Waves, '✨': Sparkles, '🌱': Sprout, '🤲': HandHeart,
  '🔐': ShieldCheck, '🛡': ShieldCheck, '🔬': Microscope, '🐍': Zap, '💬': UsersRound,
  '🍚': Utensils, '🕐': Clock3, '🔄': Repeat2, '🌄': Sunrise, '🏘': Building2,
  '📄': FileText, '⭐': Star, '🟢': CheckCircle2, '🔵': Circle, '🌟': Star,
  '💫': Sparkles, '☀': Sun, '🕊': Bird, '🦁': Award, '⚔': Shield, '🏰': Landmark,
  '🗺': MapPin, '🛰': Satellite, '📊': ChartNoAxesColumn, '✏': Pencil, '⬇': ArrowDown,
  '⏮': SkipBack, '⏭': SkipForward, '🔖': Bookmark, '⚖': Scale, '⚛': Atom,
  '🗄': Archive, '🐧': Laptop, '👳': UsersRound,
  '⚽': Activity, '🎨': Palette, '📅': CalendarDays, '🥇': Award, '🥈': Award,
  '📻': Radio, '📝': ClipboardList, '💰': CircleDollarSign, '🍱': Utensils,
  '🎙': Mic, '🏊': Waves, '🏃': Activity, '🤸': Activity, '🎖': Award,
  '🖼': Image, '🖌': Paintbrush, '📐': Ruler, '🚀': Rocket, '📞': Phone,
  '✉': Mail, '©': Copyright, '↗': ArrowUpRight, '✒': PenLine,
  '🗣': UsersRound, '📋': ClipboardList,
};

type SiteIconProps = {
  name?: string;
  symbol?: string;
  className?: string;
};

export default function SiteIcon({ name, symbol, className = '' }: SiteIconProps) {
  const normalizedSymbol = symbol?.replace(/[\uFE0E\uFE0F\u200D]|\p{Emoji_Modifier}/gu, '');
  const symbolKey = normalizedSymbol ? Array.from(normalizedSymbol)[0] : undefined;
  const Icon = (normalizedSymbol && (emojiIcons[normalizedSymbol] || emojiIcons[symbolKey!])) || (name && icons[name]) || Sparkles;
  return (
    <span className={`site-icon ${className}`.trim()} aria-hidden="true">
      {createElement(Icon)}
    </span>
  );
}
