const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname);
const imgPath = path.resolve(__dirname, '..', 'images', 'ale.jpg');
const aleDataUri = fs.existsSync(imgPath)
  ? 'data:image/jpeg;base64,' + fs.readFileSync(imgPath).toString('base64')
  : '';

// Crisp, playful, bold vector illustrations (white-bg ink-friendly, zero text!)
const SVG = {
  star: (color = '#FFD166', stroke = '#E09F3E', size = 36) => `
    <svg width="${size}" height="${size}" viewBox="0 0 40 40">
      <polygon points="20,3 25,14 37,15.5 28,24 30.5,36 20,30 9.5,36 12,24 3,15.5 15,14"
        fill="${color}" stroke="${stroke}" stroke-width="2.6" stroke-linejoin="round"/>
    </svg>`,
  cloud: (size = 86) => `
    <svg width="${size}" height="${Math.round(size * 0.66)}" viewBox="0 0 80 54">
      <path d="M22,45 H60 A14,14 0 0,0 62,17 A18,18 0 0,0 28,13 A15,15 0 0,0 22,45 Z"
        fill="#BAE6FD" stroke="#0284C7" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="34" cy="29" r="2.8" fill="#0369A1"/>
      <circle cx="48" cy="29" r="2.8" fill="#0369A1"/>
      <circle cx="27" cy="34" r="3" fill="#FDA4AF" opacity="0.7"/>
      <circle cx="55" cy="34" r="3" fill="#FDA4AF" opacity="0.7"/>
      <path d="M37,35 Q41,40 45,35" fill="none" stroke="#0369A1" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
  flower: (petal = '#FB7185', size = 72) => `
    <svg width="${size}" height="${size}" viewBox="0 0 60 60">
      <circle cx="30" cy="13" r="10.5" fill="${petal}" stroke="#BE123C" stroke-width="2.2"/>
      <circle cx="46" cy="25" r="10.5" fill="${petal}" stroke="#BE123C" stroke-width="2.2"/>
      <circle cx="40" cy="44" r="10.5" fill="${petal}" stroke="#BE123C" stroke-width="2.2"/>
      <circle cx="20" cy="44" r="10.5" fill="${petal}" stroke="#BE123C" stroke-width="2.2"/>
      <circle cx="14" cy="25" r="10.5" fill="${petal}" stroke="#BE123C" stroke-width="2.2"/>
      <circle cx="30" cy="30" r="11" fill="#FDE047" stroke="#CA8A04" stroke-width="2.2"/>
      <circle cx="26.5" cy="28" r="2" fill="#713F12"/>
      <circle cx="33.5" cy="28" r="2" fill="#713F12"/>
      <path d="M26.5,33.5 Q30,37 33.5,33.5" fill="none" stroke="#713F12" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  umbrella: (color = '#A78BFA', size = 72) => `
    <svg width="${size}" height="${size}" viewBox="0 0 60 60">
      <path d="M7,30 A23,23 0 0,1 53,30 Z" fill="${color}" stroke="#5B21B6" stroke-width="2.6"/>
      <path d="M18,30 A12,23 0 0,1 30,7 A12,23 0 0,1 42,30" fill="none" stroke="#EDE9FE" stroke-width="2"/>
      <path d="M30,30 V48 A5,5 0 0,1 20,48" fill="none" stroke="#5B21B6" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="30" cy="6.5" r="3.2" fill="#5B21B6"/>
    </svg>`,
  car: (color = '#EF4444', size = 90) => `
    <svg width="${size}" height="${Math.round(size * 0.62)}" viewBox="0 0 90 56">
      <path d="M12,34 L18,16 Q21,11 28,11 H56 Q63,11 67,17 L76,28 H82 Q86,28 86,33 V42 H8 V37 Q8,34 12,34 Z"
        fill="${color}" stroke="#7F1D1D" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M24,26 L28,16 H44 V26 Z" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
      <path d="M48,26 V16 H57 L65,26 Z" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
      <circle cx="81" cy="34" r="3" fill="#FEF08A"/>
      <circle cx="24" cy="43" r="9" fill="#334155" stroke="#0F172A" stroke-width="2.5"/>
      <circle cx="24" cy="43" r="3.8" fill="#E2E8F0"/>
      <circle cx="66" cy="43" r="9" fill="#334155" stroke="#0F172A" stroke-width="2.5"/>
      <circle cx="66" cy="43" r="3.8" fill="#E2E8F0"/>
    </svg>`,
  house: (size = 78) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <polygon points="7,30 32,7 57,30" fill="#FB923C" stroke="#C2410C" stroke-width="2.8" stroke-linejoin="round"/>
      <rect x="13" y="30" width="38" height="27" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="2.8"/>
      <rect x="26" y="40" width="12" height="17" rx="2" fill="#92400E"/>
      <circle cx="35" cy="49" r="1.4" fill="#FDE047"/>
      <rect x="17" y="35" width="7.5" height="7.5" rx="1.5" fill="#7DD3FC" stroke="#0284C7" stroke-width="1.8"/>
      <rect x="39.5" y="35" width="7.5" height="7.5" rx="1.5" fill="#7DD3FC" stroke="#0284C7" stroke-width="1.8"/>
    </svg>`,
  bee: (size = 76) => `
    <svg width="${size}" height="${Math.round(size * 0.8)}" viewBox="0 0 70 56">
      <ellipse cx="32" cy="14" rx="10" ry="12" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2.2" transform="rotate(-15 32 14)"/>
      <ellipse cx="44" cy="14" rx="9" ry="11" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2.2" transform="rotate(15 44 14)"/>
      <ellipse cx="36" cy="34" rx="22" ry="15" fill="#FACC15" stroke="#854D0E" stroke-width="2.8"/>
      <path d="M27,20 V48 M38,19 V49" stroke="#1E293B" stroke-width="5"/>
      <circle cx="50" cy="31" r="2.6" fill="#1E293B"/>
      <path d="M48,38 Q52,42 56,37" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
      <polygon points="14,34 6,31 14,38" fill="#1E293B"/>
    </svg>`,
  rocket: (size = 76) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <path d="M32,6 C44,16 46,32 44,44 H20 C18,32 20,16 32,6 Z" fill="#F8FAFC" stroke="#334155" stroke-width="2.6"/>
      <path d="M32,6 C37,11 40,16 41,20 H23 C24,16 27,11 32,6 Z" fill="#EF4444"/>
      <polygon points="20,34 9,47 20,44" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="44,34 55,47 44,44" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="32" cy="29" r="6.5" fill="#7DD3FC" stroke="#0284C7" stroke-width="2.4"/>
      <path d="M25,44 L32,59 L39,44 Z" fill="#F97316"/>
      <path d="M29,44 L32,53 L35,44 Z" fill="#FDE047"/>
    </svg>`,
  plane: (size = 86) => `
    <svg width="${size}" height="${Math.round(size * 0.65)}" viewBox="0 0 80 52">
      <path d="M12,28 H56 Q72,28 74,23 Q74,18 58,18 H24 L14,8 H8 L14,20 H8 L6,24 L12,28 Z"
        fill="#38BDF8" stroke="#0369A1" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="34,26 24,44 36,44 48,26" fill="#0284C7" stroke="#075985" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="56" cy="23" r="3" fill="#FFF"/>
      <circle cx="46" cy="23" r="3" fill="#FFF"/>
      <circle cx="36" cy="23" r="3" fill="#FFF"/>
    </svg>`,
  boat: (size = 78) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <line x1="32" y1="9" x2="32" y2="42" stroke="#78350F" stroke-width="3.2"/>
      <polygon points="34,11 53,36 34,36" fill="#FB7185" stroke="#E11D48" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="30,15 15,36 30,36" fill="#FDE047" stroke="#CA8A04" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M9,42 H55 L47,55 H17 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.6" stroke-linejoin="round"/>
    </svg>`,
  dino: (size = 80) => `
    <svg width="${size}" height="${size}" viewBox="0 0 70 70">
      <path d="M18,52 C14,44 18,30 30,28 C34,18 42,10 52,12 C60,14 62,22 56,26 C50,28 46,28 44,34 C46,42 44,50 40,56 H32 V48 H26 V56 H18 Z"
        fill="#4ADE80" stroke="#15803D" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M18,46 L6,50 L16,54" fill="#4ADE80" stroke="#15803D" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="52" cy="18" r="2.8" fill="#14532D"/>
      <path d="M51,23 Q55,26 58,22" fill="none" stroke="#14532D" stroke-width="2" stroke-linecap="round"/>
      <circle cx="28" cy="38" r="3.2" fill="#86EFAC"/>
      <circle cx="36" cy="42" r="2.8" fill="#86EFAC"/>
    </svg>`,
  fish: (color = '#FB923C', size = 80) => `
    <svg width="${size}" height="${Math.round(size * 0.7)}" viewBox="0 0 72 50">
      <polygon points="16,25 4,11 4,39" fill="${color}" stroke="#C2410C" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="42" cy="25" rx="24" ry="16" fill="${color}" stroke="#C2410C" stroke-width="2.6"/>
      <circle cx="53" cy="21" r="3.2" fill="#1E293B"/>
      <circle cx="54" cy="20" r="1.2" fill="#FFF"/>
      <path d="M54,29 Q58,32 62,28" fill="none" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M36,15 Q32,25 36,35" fill="none" stroke="#FED7AA" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
  frog: (size = 76) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <circle cx="20" cy="18" r="9.5" fill="#4ADE80" stroke="#15803D" stroke-width="2.6"/>
      <circle cx="44" cy="18" r="9.5" fill="#4ADE80" stroke="#15803D" stroke-width="2.6"/>
      <circle cx="20" cy="18" r="4.5" fill="#FFF"/><circle cx="20" cy="18" r="2.4" fill="#0F172A"/>
      <circle cx="44" cy="18" r="4.5" fill="#FFF"/><circle cx="44" cy="18" r="2.4" fill="#0F172A"/>
      <ellipse cx="32" cy="36" rx="22" ry="16" fill="#4ADE80" stroke="#15803D" stroke-width="2.6"/>
      <ellipse cx="32" cy="40" rx="13" ry="8" fill="#BBF7D0"/>
      <circle cx="17" cy="35" r="3" fill="#FDA4AF" opacity="0.7"/>
      <circle cx="47" cy="35" r="3" fill="#FDA4AF" opacity="0.7"/>
      <path d="M22,34 Q32,43 42,34" fill="none" stroke="#14532D" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
  apple: (size = 74) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <path d="M32,18 C22,12 10,20 12,36 C14,50 24,56 32,54 C40,56 50,50 52,36 C54,20 42,12 32,18 Z"
        fill="#EF4444" stroke="#B91C1C" stroke-width="2.8"/>
      <path d="M32,18 Q34,8 40,6" fill="none" stroke="#78350F" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M34,12 Q44,6 46,14 Q38,18 34,12 Z" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/>
      <ellipse cx="22" cy="28" rx="3.8" ry="7.5" fill="#FCA5A5" transform="rotate(-20 22 28)"/>
    </svg>`,
  rabbit: (size = 82) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <ellipse cx="23" cy="18" rx="6.5" ry="15.5" fill="#F8FAFC" stroke="#64748B" stroke-width="2.6"/>
      <ellipse cx="41" cy="18" rx="6.5" ry="15.5" fill="#F8FAFC" stroke="#64748B" stroke-width="2.6"/>
      <ellipse cx="23" cy="18" rx="3.2" ry="9.5" fill="#FBCFE8"/>
      <ellipse cx="41" cy="18" rx="3.2" ry="9.5" fill="#FBCFE8"/>
      <circle cx="32" cy="40" r="18.5" fill="#F8FAFC" stroke="#64748B" stroke-width="2.6"/>
      <circle cx="25" cy="37" r="2.8" fill="#1E293B"/>
      <circle cx="39" cy="37" r="2.8" fill="#1E293B"/>
      <circle cx="19" cy="42" r="3" fill="#FBCFE8"/>
      <circle cx="45" cy="42" r="3" fill="#FBCFE8"/>
      <ellipse cx="32" cy="43" rx="3.8" ry="2.6" fill="#F472B6"/>
      <path d="M28,47.5 Q32,51 36,47.5" fill="none" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  carrot: (size = 76) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <path d="M32,18 Q22,5 27,5 Q32,12 37,5 Q42,5 32,18" fill="#22C55E" stroke="#15803D" stroke-width="2.4"/>
      <path d="M21,20 Q32,14 43,20 L34,56 Q32,60 30,56 Z" fill="#FB923C" stroke="#C2410C" stroke-width="2.6" stroke-linejoin="round"/>
      <line x1="26" y1="28" x2="36" y2="28" stroke="#EA580C" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="28" y1="38" x2="35" y2="38" stroke="#EA580C" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
  cat: (size = 82) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <polygon points="14,28 16,9 28,20" fill="#FDBA74" stroke="#C2410C" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="50,28 48,9 36,20" fill="#FDBA74" stroke="#C2410C" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="32" cy="37" r="19" fill="#FDBA74" stroke="#C2410C" stroke-width="2.6"/>
      <circle cx="25" cy="34" r="2.8" fill="#1E293B"/>
      <circle cx="39" cy="34" r="2.8" fill="#1E293B"/>
      <polygon points="29,40 35,40 32,44" fill="#FB7185"/>
      <line x1="11" y1="38" x2="21" y2="39" stroke="#9A3412" stroke-width="2"/>
      <line x1="11" y1="43" x2="21" y2="42" stroke="#9A3412" stroke-width="2"/>
      <line x1="53" y1="38" x2="43" y2="39" stroke="#9A3412" stroke-width="2"/>
      <line x1="53" y1="43" x2="43" y2="42" stroke="#9A3412" stroke-width="2"/>
    </svg>`,
  monkey: (size = 80) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <circle cx="13" cy="32" r="7.5" fill="#A16207" stroke="#713F12" stroke-width="2.4"/>
      <circle cx="51" cy="32" r="7.5" fill="#A16207" stroke="#713F12" stroke-width="2.4"/>
      <circle cx="32" cy="34" r="19" fill="#A16207" stroke="#713F12" stroke-width="2.6"/>
      <ellipse cx="32" cy="40" rx="13" ry="10.5" fill="#FDE68A"/>
      <circle cx="25" cy="31" r="2.8" fill="#1E293B"/>
      <circle cx="39" cy="31" r="2.8" fill="#1E293B"/>
      <path d="M26,42 Q32,48 38,42" fill="none" stroke="#713F12" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
  banana: (size = 76) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <path d="M15,46 C26,55 49,47 53,17 C53,13 48,13 46,17 C42,36 28,42 15,40 C11,40 11,44 15,46 Z"
        fill="#FACC15" stroke="#CA8A04" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="46" y="9" width="5.5" height="8" rx="2" fill="#78350F" transform="rotate(15 48 13)"/>
    </svg>`,
  bear: (size = 80) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <circle cx="17" cy="18" r="8.5" fill="#B45309" stroke="#78350F" stroke-width="2.6"/>
      <circle cx="47" cy="18" r="8.5" fill="#B45309" stroke="#78350F" stroke-width="2.6"/>
      <circle cx="32" cy="36" r="19" fill="#B45309" stroke="#78350F" stroke-width="2.6"/>
      <ellipse cx="32" cy="41" rx="9.5" ry="7.5" fill="#FDE68A"/>
      <circle cx="25" cy="32" r="2.8" fill="#1E293B"/>
      <circle cx="39" cy="32" r="2.8" fill="#1E293B"/>
      <ellipse cx="32" cy="38" rx="3.8" ry="2.6" fill="#451A03"/>
      <path d="M29,43 Q32,47 35,43" fill="none" stroke="#451A03" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  honey: (size = 76) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <rect x="14" y="20" width="36" height="36" rx="12" fill="#F59E0B" stroke="#B45309" stroke-width="2.6"/>
      <rect x="19" y="12" width="26" height="9" rx="3.5" fill="#FDE047" stroke="#CA8A04" stroke-width="2.4"/>
      <path d="M16,27 Q23,36 30,27 Q37,36 44,27 Q47,33 49,27" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
      <circle cx="32" cy="43" r="6" fill="#FEF08A" opacity="0.85"/>
    </svg>`,
  sun: (size = 76) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <g stroke="#F59E0B" stroke-width="4" stroke-linecap="round">
        <line x1="32" y1="3" x2="32" y2="11"/><line x1="32" y1="53" x2="32" y2="61"/>
        <line x1="3" y1="32" x2="11" y2="32"/><line x1="53" y1="32" x2="61" y2="32"/>
        <line x1="11" y1="11" x2="17" y2="17"/><line x1="47" y1="47" x2="53" y2="53"/>
        <line x1="53" y1="11" x2="47" y2="17"/><line x1="17" y1="47" x2="11" y2="53"/>
      </g>
      <circle cx="32" cy="32" r="16.5" fill="#FDE047" stroke="#D97706" stroke-width="2.6"/>
      <circle cx="27" cy="29" r="2.4" fill="#92400E"/><circle cx="37" cy="29" r="2.4" fill="#92400E"/>
      <path d="M27,36 Q32,42 37,36" fill="none" stroke="#92400E" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
  trophy: (size = 136) => `
    <svg width="${size}" height="${size}" viewBox="0 0 96 96">
      <path d="M24,20 H11 C11,39 20,47 28,47" fill="none" stroke="#D97706" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M72,20 H85 C85,39 76,47 68,47" fill="none" stroke="#D97706" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M23,13 H73 V36 C73,55 60,65 48,65 C36,65 23,55 23,36 Z" fill="#FACC15" stroke="#B45309" stroke-width="3.6"/>
      <rect x="42" y="65" width="12" height="14" fill="#F59E0B" stroke="#B45309" stroke-width="3.2"/>
      <rect x="27" y="77" width="42" height="11" rx="4.5" fill="#B45309"/>
      <polygon points="48,23 52,32 61,33 54,40 56,49 48,44 40,49 42,40 35,33 44,32" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
    </svg>`,
  pencil: (size = 64) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <g transform="rotate(-35 32 32)">
        <rect x="24" y="10" width="16" height="36" rx="2" fill="#FACC15" stroke="#B45309" stroke-width="2.6"/>
        <rect x="24" y="6" width="16" height="8" rx="3" fill="#FB7185" stroke="#BE123C" stroke-width="2.2"/>
        <polygon points="24,46 40,46 32,60" fill="#FED7AA" stroke="#B45309" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="29,54 35,54 32,60" fill="#334155"/>
      </g>
    </svg>`,
  rainbow: (size = 120) => `
    <svg width="${size}" height="${Math.round(size * 0.56)}" viewBox="0 0 120 68">
      <path d="M10,60 A50,50 0 0,1 110,60" fill="none" stroke="#EF4444" stroke-width="8" stroke-linecap="round"/>
      <path d="M18,60 A42,42 0 0,1 102,60" fill="none" stroke="#F97316" stroke-width="8" stroke-linecap="round"/>
      <path d="M26,60 A34,34 0 0,1 94,60" fill="none" stroke="#FACC15" stroke-width="8" stroke-linecap="round"/>
      <path d="M34,60 A26,26 0 0,1 86,60" fill="none" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>
      <path d="M42,60 A18,18 0 0,1 78,60" fill="none" stroke="#3B82F6" stroke-width="8" stroke-linecap="round"/>
    </svg>`,
  crown: (size = 70) => `
    <svg width="${size}" height="${Math.round(size * 0.72)}" viewBox="0 0 70 50">
      <polygon points="8,42 4,14 22,26 35,8 48,26 66,14 62,42" fill="#FACC15" stroke="#CA8A04" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="4" cy="13" r="4" fill="#FB7185"/>
      <circle cx="35" cy="7" r="4.5" fill="#38BDF8"/>
      <circle cx="66" cy="13" r="4" fill="#4ADE80"/>
      <rect x="8" y="39" width="54" height="7" rx="3" fill="#F59E0B" stroke="#CA8A04" stroke-width="2"/>
    </svg>`,
  palette: (size = 56) => `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <path d="M32,10 C18,10 8,20 8,34 C8,46 18,54 29,54 C34,54 37,51 37,47 C37,44 39,42 42,42 H47 C53,42 56,37 56,31 C56,19 45,10 32,10 Z"
        fill="#FEF3C7" stroke="#D97706" stroke-width="2.6"/>
      <circle cx="20" cy="27" r="4.5" fill="#EF4444"/>
      <circle cx="31" cy="20" r="4.5" fill="#FACC15"/>
      <circle cx="43" cy="24" r="4.5" fill="#22C55E"/>
      <circle cx="45" cy="34" r="4.5" fill="#3B82F6"/>
      <circle cx="21" cy="40" r="4.5" fill="#A855F7"/>
    </svg>`,
  magnifier: (size = 44) => `
    <svg width="${size}" height="${size}" viewBox="0 0 48 48">
      <circle cx="20" cy="20" r="13" fill="#E0F2FE" stroke="#0284C7" stroke-width="4"/>
      <line x1="30" y1="30" x2="42" y2="42" stroke="#0284C7" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`,
};

// Clean, visual-only page wrapper: NO sentences, NO parent tips, NO date/header clutter!
function pageWrap(pageNum, accentColor, bodyHtml) {
  return `
  <section class="page" data-page="${pageNum}" style="--accent:${accentColor}">
    <div class="page-frame">
      <div class="pg-corner-num">${pageNum}</div>
      <div class="pg-body">
        ${bodyHtml}
      </div>
      <footer class="pg-ftr">
        <div class="reward-stars">
          ${SVG.star('#FFF', '#F59E0B', 38)}
          ${SVG.star('#FFF', '#F59E0B', 44)}
          ${SVG.star('#FFF', '#F59E0B', 38)}
        </div>
      </footer>
    </div>
    <canvas class="draw-layer"></canvas>
  </section>`;
}

// Crisp single-stroke dashed tracing SVG paths (100x100 viewBox)
const TRACE_PATHS = {
  A: 'M50,14 L20,86 M50,14 L80,86 M30,62 H70',
  B: 'M24,14 V86 M24,14 H56 C74,14 74,48 54,48 H24 M24,48 H58 C78,48 78,86 56,86 H24',
  C: 'M76,26 C64,12 22,12 22,50 C22,88 64,88 76,74',
  D: 'M24,14 V86 M24,14 H50 C78,14 78,86 50,86 H24',
  E: 'M26,14 V86 M26,14 H74 M26,50 H66 M26,86 H74',
  F: 'M28,14 V86 M28,14 H74 M28,50 H66',
  G: 'M76,26 C64,12 22,12 22,50 C22,88 66,88 76,74 V52 H52',
  H: 'M24,14 V86 M76,14 V86 M24,50 H76',
  I: 'M50,14 V86',
  J: 'M66,14 V64 C66,88 30,88 26,70',
  K: 'M26,14 V86 M74,14 L26,52 L76,86',
  L: 'M28,14 V86 H74',
  M: 'M18,86 V14 L50,58 L82,14 V86',
  N: 'M24,86 V14 L76,86 V14',
  O: 'M50,14 C20,14 20,86 50,86 C80,86 80,14 50,14 Z',
  P: 'M26,14 V86 M26,14 H56 C78,14 78,52 56,52 H26',
  Q: 'M50,14 C20,14 20,86 50,86 C80,86 80,14 50,14 Z M58,66 L80,88',
  R: 'M26,14 V86 M26,14 H56 C78,14 78,50 56,50 H26 M52,50 L76,86',
  S: 'M72,24 C64,12 28,12 28,31 C28,48 74,48 74,69 C74,88 32,88 24,74',
  T: 'M20,14 H80 M50,14 V86',
  U: 'M24,14 V58 C24,88 76,88 76,58 V14',
  V: 'M20,14 L50,86 L80,14',
  W: 'M14,14 L30,86 L50,36 L70,86 L86,14',
  X: 'M22,14 L78,86 M78,14 L22,86',
  Y: 'M20,14 L50,50 L80,14 M50,50 V86',
  Z: 'M22,14 H78 L22,86 H78',
  '1': 'M36,28 L52,14 V86',
  '2': 'M26,32 C26,12 74,12 74,34 C74,52 26,72 26,86 H76',
  '3': 'M28,24 C36,12 72,12 72,30 C72,44 56,49 44,49 C58,49 74,55 74,70 C74,88 34,88 26,75',
  '4': 'M64,86 V14 L22,62 H78',
  '5': 'M72,14 H30 L28,46 C38,38 74,40 74,64 C74,88 34,88 26,76',
  '6': 'M68,20 C48,8 24,26 24,58 C24,88 74,88 74,62 C74,42 26,42 24,62',
  '7': 'M24,16 H76 L42,86',
  '8': 'M50,48 C26,48 26,14 50,14 C74,14 74,48 50,48 C22,48 22,86 50,86 C78,86 78,48 50,48',
  '9': 'M74,42 C72,14 26,14 26,38 C26,58 72,58 74,38 V54 C74,86 44,88 30,78',
  '10': 'M18,28 L34,14 V86 M84,14 C56,14 56,86 84,86 C112,86 112,14 84,14 Z',
};

function traceGlyphSvg(char) {
  const d = TRACE_PATHS[char];
  if (!d) return `<span class="trace-dots">${char}</span>`;
  const vb = char === '10' ? '0 0 124 100' : '0 0 100 100';
  return `
    <svg class="trace-svg-char" viewBox="${vb}">
      <path d="${d}" fill="none" stroke="#64748B" stroke-opacity="0.4" stroke-width="6.5" stroke-dasharray="9 9" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}

function traceWordSvg(word, strokeWidth = 6.2, dash = '9 9') {
  const letters = [...word];
  const step = 104;
  const totalW = letters.length * step;
  return `
    <svg class="trace-svg-word" viewBox="0 0 ${totalW} 100">
      ${letters.map((ch, idx) => `
        <g transform="translate(${idx * step}, 0)">
          <path d="${TRACE_PATHS[ch] || ''}" fill="none" stroke="#64748B" stroke-opacity="0.4" stroke-width="${strokeWidth}" stroke-dasharray="${dash}" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      `).join('')}
    </svg>`;
}

// Jumbo dotted tracing cells (5 spacious boxes by default instead of 6 cramped ones!)
function traceRow(char, count = 5, color = '#64748B', showGuide = true) {
  let cells = '';
  for (let i = 0; i < count; i++) {
    const isSolid = i === 0 && showGuide;
    const isFree = i === count - 1;
    cells += `
      <div class="trace-cell ${isSolid ? 'solid' : ''} ${isFree ? 'free' : ''}">
        <div class="guide-mid"></div>
        ${isSolid ? `<span class="trace-glyph" style="color:${color}">${char}</span>` : ''}
        ${!isSolid && !isFree ? traceGlyphSvg(char) : ''}
        ${i <= 1 ? '<span class="start-dot"></span>' : ''}
      </div>`;
  }
  return `<div class="trace-row cols-${count}">${cells}</div>`;
}

// Visual-only Jumbo Letter Card: GIANT letter + GIANT cute icon + GIANT tracing row (ZERO text hints!)
function letterBlock(letter, emojiSvg, accent, count = 5, extraRow = false) {
  return `
    <div class="letter-card" style="--card-accent:${accent}">
      <div class="lc-left">
        <span class="lc-big">${letter}</span>
        <div class="lc-art">${emojiSvg}</div>
      </div>
      <div class="lc-lines">
        ${traceRow(letter, count, accent, true)}
        ${extraRow ? traceRow(letter, count, accent, false) : ''}
      </div>
    </div>`;
}

// Build all 20 pages
const pages = [];

// ============================================================
// PAGE 1: PLAYFUL PICTURE-BOOK COVER (ZERO PARENT TIPS!)
// ============================================================
pages.push(`
<section class="page cover-page" data-page="1">
  <div class="cover-frame">
    <div class="cover-top-decor">
      ${SVG.sun(84)}
      ${SVG.rainbow(150)}
      ${SVG.rocket(82)}
    </div>

    <div class="cover-hero">
      <div class="cover-crown">${SVG.crown(76)}</div>
      <div class="cover-photo-ring">
        ${aleDataUri ? `<img src="${aleDataUri}" alt="Ale" class="cover-photo">` : SVG.star('#FDE047', '#D97706', 160)}
      </div>
      <div class="cover-name-big">
        <span style="color:#EF4444">A</span>
        <span style="color:#3B82F6">L</span>
        <span style="color:#22C55E">E</span>
      </div>
    </div>

    <div class="cover-trace-box">
      <div class="ctb-pencil">${SVG.pencil(52)}</div>
      <div class="cnb-trace-wrap">${traceWordSvg('ALE', 5.8, '9 9')}</div>
    </div>

    <div class="cover-icons-strip">
      ${SVG.dino(74)} ${SVG.car('#EF4444', 82)} ${SVG.bee(66)} ${SVG.frog(68)} ${SVG.fish('#FB923C', 74)}
    </div>
  </div>
  <canvas class="draw-layer"></canvas>
</section>
`);

// ============================================================
// PAGE 2: VERTICAL LINES — GIANT RAIN CLOUDS TO FLOWERS
// ============================================================
pages.push(pageWrap(
  2, '#0284C7',
  `
  <div class="rain-grid">
    ${[0, 1, 2, 3, 4].map((i) => `
      <div class="rain-col">
        <div class="rain-top">${SVG.cloud(96)}</div>
        <svg class="rain-svg" viewBox="0 0 90 560">
          <path d="M45,30 V528" stroke="#94A3B8" stroke-width="7.5" stroke-dasharray="16 14" stroke-linecap="round"/>
          <circle cx="45" cy="22" r="14" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
          <polygon points="45,28 39,19 51,19" fill="#FFF"/>
          <polygon points="45,548 33,524 57,524" fill="#38BDF8"/>
          <circle cx="22" cy="${140 + (i % 2) * 55}" r="4.5" fill="#BAE6FD"/>
          <circle cx="68" cy="${320 + (i % 2) * 45}" r="4.5" fill="#BAE6FD"/>
        </svg>
        <div class="rain-bot">${i % 2 === 0 ? SVG.flower(['#FB7185', '#F472B6', '#C084FC'][i % 3], 78) : SVG.umbrella(['#A78BFA', '#34D399'][i % 2], 78)}</div>
      </div>
    `).join('')}
  </div>
  `
));

// ============================================================
// PAGE 3: HORIZONTAL LINES — GIANT VEHICLES & FRIENDS
// ============================================================
pages.push(pageWrap(
  3, '#EA580C',
  `
  <div class="horiz-list">
    ${[
      { left: SVG.car('#EF4444', 94), right: SVG.house(80), color: '#EF4444', bg: '#FFF5F5' },
      { left: SVG.bee(78), right: SVG.flower('#FB7185', 76), color: '#EAB308', bg: '#FEFCE8' },
      { left: SVG.plane(92), right: SVG.cloud(86), color: '#0284C7', bg: '#F0F9FF' },
      { left: SVG.boat(80), right: SVG.sun(78), color: '#2563EB', bg: '#EFF6FF' },
      { left: SVG.car('#22C55E', 94), right: SVG.house(80), color: '#16A34A', bg: '#F0FDF4' },
    ].map((item) => `
      <div class="horiz-row" style="background:${item.bg}">
        <div class="h-ico">${item.left}</div>
        <svg class="h-svg" viewBox="0 0 420 74">
          <line x1="28" y1="37" x2="392" y2="37" stroke="#94A3B8" stroke-width="7.5" stroke-dasharray="16 14" stroke-linecap="round"/>
          <circle cx="20" cy="37" r="14" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
          <polygon points="25,37 16,31 16,43" fill="#FFF"/>
          <polygon points="410,37 386,24 386,50" fill="${item.color}"/>
        </svg>
        <div class="h-ico">${item.right}</div>
      </div>
    `).join('')}
  </div>
  `
));

// ============================================================
// PAGE 4: ZIG-ZAG LINES — GIANT HILLS
// ============================================================
pages.push(pageWrap(
  4, '#16A34A',
  `
  <div class="zigzag-wrap">
    ${[
      { ico: SVG.dino(84), path: 'M24,116 L96,24 L168,116 L240,24 L312,116 L384,24 L436,104', fill: '#DCFCE7', end: SVG.star('#FACC15', '#CA8A04', 66) },
      { ico: SVG.rocket(76), path: 'M24,28 L108,116 L192,28 L276,116 L360,28 L436,108', fill: '#E0F2FE', end: SVG.sun(70) },
      { ico: SVG.car('#F97316', 86), path: 'M24,112 L84,26 L144,112 L204,26 L264,112 L324,26 L384,112 L436,34', fill: '#FEF3C7', end: SVG.house(72) },
      { ico: SVG.bee(76), path: 'M24,70 L96,22 L168,118 L240,22 L312,118 L384,22 L436,70', fill: '#FCE7F3', end: SVG.flower('#A855F7', 70) },
    ].map((z) => {
      const sy = z.path.split(' ')[0].split(',')[1];
      return `
      <div class="zz-row">
        <div class="h-ico">${z.ico}</div>
        <svg class="zz-svg" viewBox="0 0 460 140">
          <path d="${z.path} L436,136 L24,136 Z" fill="${z.fill}" opacity="0.55"/>
          <path d="${z.path}" fill="none" stroke="#94A3B8" stroke-width="7.5" stroke-dasharray="14 13" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="24" cy="${sy}" r="13" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
          <polygon points="29,${sy} 20,${Number(sy) - 5} 20,${Number(sy) + 5}" fill="#FFF"/>
        </svg>
        <div class="h-ico">${z.end}</div>
      </div>`;
    }).join('')}
  </div>
  `
));

// ============================================================
// PAGE 5: CURVES & WAVES — GIANT HOP & SWIM
// ============================================================
pages.push(pageWrap(
  5, '#0D9488',
  `
  <div class="zigzag-wrap">
    ${[
      { ico: SVG.frog(80), d: 'M24,110 Q80,10 136,110 Q192,10 248,110 Q304,10 360,110 Q400,24 438,110', sy: 110, end: SVG.flower('#F472B6', 72), bg: '#F0FDF4' },
      { ico: SVG.fish('#FB923C', 86), d: 'M24,70 Q74,16 124,70 T224,70 T324,70 T438,70', sy: 70, end: SVG.star('#38BDF8', '#0284C7', 66), bg: '#F0F9FF' },
      { ico: SVG.bee(78), d: 'M24,32 Q80,124 136,32 Q192,124 248,32 Q304,124 360,32 Q402,118 438,40', sy: 32, end: SVG.honey(72), bg: '#FEFCE8' },
      { ico: SVG.boat(80), d: 'M24,74 C66,14 108,132 150,74 C192,14 234,132 276,74 C318,14 360,132 402,74 C420,48 430,58 438,74', sy: 74, end: SVG.sun(72), bg: '#EFF6FF' },
    ].map((w) => `
      <div class="zz-row" style="background:${w.bg}">
        <div class="h-ico">${w.ico}</div>
        <svg class="zz-svg" viewBox="0 0 460 140">
          <path d="${w.d}" fill="none" stroke="#94A3B8" stroke-width="7.5" stroke-dasharray="14 13" stroke-linecap="round"/>
          <circle cx="24" cy="${w.sy}" r="13" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
          <polygon points="29,${w.sy} 20,${w.sy - 5} 20,${w.sy + 5}" fill="#FFF"/>
        </svg>
        <div class="h-ico">${w.end}</div>
      </div>
    `).join('')}
  </div>
  `
));

// ============================================================
// PAGE 6: GIANT BUBBLES, SNAIL SPIRAL & SMILEY CIRCLES
// ============================================================
pages.push(pageWrap(
  6, '#9333EA',
  `
  <div class="shapes-grid-2">
    <div class="shape-box">
      <svg viewBox="0 0 300 340" class="shape-svg">
        <circle cx="105" cy="108" r="84" fill="#FAF5FF" stroke="#94A3B8" stroke-width="6.5" stroke-dasharray="14 12"/>
        <circle cx="105" cy="24" r="11" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
        <path d="M60,72 Q72,56 90,52" fill="none" stroke="#E9D5FF" stroke-width="6" stroke-linecap="round"/>

        <circle cx="228" cy="96" r="54" fill="#EFF6FF" stroke="#94A3B8" stroke-width="6" stroke-dasharray="12 10"/>
        <circle cx="228" cy="42" r="9.5" fill="#22C55E" stroke="#15803D" stroke-width="2"/>

        <circle cx="204" cy="248" r="68" fill="#FEFCE8" stroke="#94A3B8" stroke-width="6" stroke-dasharray="13 11"/>
        <circle cx="204" cy="180" r="10" fill="#22C55E" stroke="#15803D" stroke-width="2"/>

        <circle cx="76" cy="264" r="46" fill="#FFF1F2" stroke="#94A3B8" stroke-width="5.5" stroke-dasharray="11 9"/>
        <circle cx="76" cy="218" r="9" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
      </svg>
    </div>
    <div class="shape-box">
      <svg viewBox="0 0 300 340" class="shape-svg">
        <!-- Giant Cute Snail -->
        <path d="M36,274 Q64,236 122,250 H232 Q266,250 272,216 Q278,196 260,196 Q246,196 240,224 H186"
          fill="#BBF7D0" stroke="#16A34A" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="258" cy="211" r="4" fill="#14532D"/>
        <path d="M254,225 Q261,230 267,223" fill="none" stroke="#14532D" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="262" y1="196" x2="274" y2="170" stroke="#16A34A" stroke-width="4" stroke-linecap="round"/>
        <circle cx="274" cy="168" r="6" fill="#16A34A"/>
        <line x1="252" y1="196" x2="256" y2="174" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="256" cy="172" r="5" fill="#16A34A"/>
        <!-- Giant Spiral Shell -->
        <path d="M142,158
          C142,140 166,140 166,160
          C166,188 122,190 120,158
          C117,116 188,110 192,160
          C197,214 98,222 90,158
          C82,86 216,78 224,160
          C232,244 76,256 62,168"
          fill="none" stroke="#94A3B8" stroke-width="7" stroke-dasharray="13 11" stroke-linecap="round"/>
        <circle cx="142" cy="158" r="11" fill="#22C55E" stroke="#15803D" stroke-width="2.2"/>
      </svg>
    </div>
  </div>
  <div class="mini-circles-row">
    <svg viewBox="0 0 600 175" style="width:100%;height:195px">
      ${[84, 228, 372, 516].map((cx) => `
        <circle cx="${cx}" cy="92" r="60" fill="#FFF" stroke="#94A3B8" stroke-width="6" stroke-dasharray="13 11"/>
        <circle cx="${cx}" cy="32" r="10" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
        <circle cx="${cx - 19}" cy="80" r="4.5" fill="#94A3B8"/>
        <circle cx="${cx + 19}" cy="80" r="4.5" fill="#94A3B8"/>
        <circle cx="${cx - 30}" cy="96" r="6" fill="#FBCFE8"/>
        <circle cx="${cx + 30}" cy="96" r="6" fill="#FBCFE8"/>
        <path d="M${cx - 20},104 Q${cx},122 ${cx + 20},104" fill="none" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
      `).join('')}
    </svg>
  </div>
  `
));

// ============================================================
// PAGE 7: GIANT GEOMETRIC SHAPES & DREAM HOUSE SCENE
// ============================================================
pages.push(pageWrap(
  7, '#E11D48',
  `
  <div class="geo-top">
    <div class="geo-card">
      <svg viewBox="0 0 160 155" class="geo-svg">
        <rect x="26" y="22" width="108" height="108" rx="10" fill="#EFF6FF" stroke="#94A3B8" stroke-width="6.5" stroke-dasharray="13 11"/>
        <circle cx="26" cy="22" r="10" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
        <circle cx="62" cy="70" r="4" fill="#93C5FD"/><circle cx="98" cy="70" r="4" fill="#93C5FD"/>
        <path d="M64,88 Q80,102 96,88" fill="none" stroke="#93C5FD" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    </div>
    <div class="geo-card">
      <svg viewBox="0 0 160 155" class="geo-svg">
        <polygon points="80,18 140,132 20,132" fill="#FEF3C7" stroke="#94A3B8" stroke-width="6.5" stroke-dasharray="13 11" stroke-linejoin="round"/>
        <circle cx="80" cy="18" r="10" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
        <circle cx="66" cy="92" r="4" fill="#F59E0B"/><circle cx="94" cy="92" r="4" fill="#F59E0B"/>
        <path d="M68,108 Q80,118 92,108" fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    </div>
    <div class="geo-card">
      <svg viewBox="0 0 160 155" class="geo-svg">
        <polygon points="80,14 97,55 142,59 107,88 118,133 80,109 42,133 53,88 18,59 63,55"
          fill="#FEF9C3" stroke="#94A3B8" stroke-width="6" stroke-dasharray="12 10" stroke-linejoin="round"/>
        <circle cx="80" cy="14" r="10" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
        <circle cx="68" cy="74" r="3.8" fill="#EAB308"/><circle cx="92" cy="74" r="3.8" fill="#EAB308"/>
        <path d="M70,88 Q80,97 90,88" fill="none" stroke="#EAB308" stroke-width="3.2" stroke-linecap="round"/>
      </svg>
    </div>
  </div>

  <div class="house-trace-box">
    <svg viewBox="0 0 580 420" style="width:100%;height:100%">
      <!-- Sun -->
      <circle cx="495" cy="74" r="46" fill="#FEF9C3" stroke="#94A3B8" stroke-width="5.5" stroke-dasharray="12 10"/>
      <circle cx="495" cy="28" r="8" fill="#22C55E"/>
      <!-- Cloud -->
      <path d="M46,96 H124 A20,20 0 0,0 126,56 A26,26 0 0,0 74,48 A22,22 0 0,0 46,96 Z" fill="#F0F9FF" stroke="#94A3B8" stroke-width="4.5" stroke-dasharray="10 9"/>
      <!-- Roof -->
      <polygon points="74,192 248,46 422,192" fill="#FFF7ED" stroke="#94A3B8" stroke-width="7" stroke-dasharray="14 12" stroke-linejoin="round"/>
      <circle cx="248" cy="46" r="11" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
      <!-- House body -->
      <rect x="112" y="192" width="272" height="196" fill="#FFFFFF" stroke="#94A3B8" stroke-width="7" stroke-dasharray="14 12"/>
      <!-- Door -->
      <rect x="210" y="274" width="76" height="114" rx="10" fill="#FEF3C7" stroke="#94A3B8" stroke-width="5.5" stroke-dasharray="12 10"/>
      <circle cx="272" cy="332" r="5.5" fill="#94A3B8"/>
      <!-- Windows -->
      <rect x="136" y="226" width="54" height="54" rx="6" fill="#E0F2FE" stroke="#94A3B8" stroke-width="5" stroke-dasharray="10 8"/>
      <rect x="306" y="226" width="54" height="54" rx="6" fill="#E0F2FE" stroke="#94A3B8" stroke-width="5" stroke-dasharray="10 8"/>
      <!-- Tree -->
      <rect x="478" y="290" width="30" height="98" rx="4" fill="#FED7AA" stroke="#94A3B8" stroke-width="4.5" stroke-dasharray="10 8"/>
      <circle cx="493" cy="242" r="58" fill="#DCFCE7" stroke="#94A3B8" stroke-width="6" stroke-dasharray="12 10"/>
      <!-- Ground line -->
      <line x1="20" y1="388" x2="560" y2="388" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
    </svg>
  </div>
  `
));

// ============================================================
// PAGE 8: 2 MASSIVE PLAYFUL MAZES
// ============================================================
pages.push(pageWrap(
  8, '#D97706',
  `
  <div class="maze-stack">
    <div class="maze-card" style="border-color:#FCD34D;background:#FFFDF5">
      <div class="maze-body">
        <div class="maze-end">${SVG.rabbit(92)}</div>
        <svg viewBox="0 0 420 260" class="maze-svg">
          <path d="M18,54 H152 V206 H280 V58 H402" fill="none" stroke="#FEF3C7" stroke-width="62" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M18,23 H183 V175 H249 V27 H402" fill="none" stroke="#F59E0B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M18,85 H121 V237 H311 V89 H402" fill="none" stroke="#F59E0B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="24" cy="54" r="13" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
          <polygon points="29,54 20,48 20,60" fill="#FFF"/>
          <path d="M84,54 H108" stroke="#F59E0B" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round" opacity="0.5"/>
          <path d="M152,115 V145" stroke="#F59E0B" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round" opacity="0.5"/>
          <path d="M204,206 H232" stroke="#F59E0B" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round" opacity="0.5"/>
          <path d="M280,145 V115" stroke="#F59E0B" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round" opacity="0.5"/>
        </svg>
        <div class="maze-end">${SVG.carrot(86)}</div>
      </div>
    </div>

    <div class="maze-card" style="border-color:#93C5FD;background:#F8FAFF">
      <div class="maze-body">
        <div class="maze-end">${SVG.cat(92)}</div>
        <svg viewBox="0 0 420 260" class="maze-svg">
          <path d="M18,202 H112 V56 H222 V202 H324 V66 H402" fill="none" stroke="#E0F2FE" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M18,174 H84 V28 H250 V174 H296 V38 H402" fill="none" stroke="#0284C7" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M18,230 H140 V84 H194 V230 H352 V94 H402" fill="none" stroke="#0284C7" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="24" cy="202" r="13" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
          <polygon points="29,202 20,196 20,208" fill="#FFF"/>
          <path d="M112,145 V115" stroke="#0284C7" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round" opacity="0.45"/>
          <path d="M222,115 V145" stroke="#0284C7" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round" opacity="0.45"/>
          <path d="M324,145 V115" stroke="#0284C7" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round" opacity="0.45"/>
        </svg>
        <div class="maze-end">${SVG.fish('#FB923C', 92)}</div>
      </div>
    </div>
  </div>
  `
));

// ============================================================
// PAGE 9: VISUAL MATCHING (ZERO TEXT LABELS!)
// ============================================================
pages.push(pageWrap(
  9, '#059669',
  `
  <div class="match-grid">
    <div class="match-col">
      ${[
        SVG.monkey(92),
        SVG.rabbit(92),
        SVG.cat(92),
        SVG.bee(88),
        SVG.bear(92),
      ].map((ico) => `
        <div class="match-item left">
          <div class="mi-art">${ico}</div>
          <span class="match-dot green"></span>
        </div>
      `).join('')}
    </div>
    <div class="match-space"></div>
    <div class="match-col">
      ${[
        SVG.carrot(86),
        SVG.honey(86),
        SVG.banana(86),
        SVG.fish('#FB923C', 92),
        SVG.flower('#FB7185', 86),
      ].map((ico) => `
        <div class="match-item right">
          <span class="match-dot orange"></span>
          <div class="mi-art">${ico}</div>
        </div>
      `).join('')}
    </div>
  </div>
  `
));

// ============================================================
// PAGE 10: SPECIAL PAGE — ALE!
// ============================================================
pages.push(pageWrap(
  10, '#EA580C',
  `
  <div class="ale-hero-banner">
    <div class="ale-mini-pic">
      ${aleDataUri ? `<img src="${aleDataUri}" alt="Ale">` : SVG.star('#FACC15', '#CA8A04', 90)}
    </div>
    <div class="ale-jumbo-word">
      <span style="color:#EF4444">A</span>
      <span style="color:#2563EB">L</span>
      <span style="color:#16A34A">E</span>
    </div>
    <div class="ale-hero-star">${SVG.star('#FACC15', '#CA8A04', 64)}</div>
  </div>

  <div class="ale-rows">
    <div class="ale-letter-line">
      <div class="all-badge" style="background:#FEE2E2;color:#DC2626">A</div>
      ${traceRow('A', 5, '#DC2626', true)}
    </div>
    <div class="ale-letter-line">
      <div class="all-badge" style="background:#DBEAFE;color:#2563EB">L</div>
      ${traceRow('L', 5, '#2563EB', true)}
    </div>
    <div class="ale-letter-line">
      <div class="all-badge" style="background:#DCFCE7;color:#16A34A">E</div>
      ${traceRow('E', 5, '#16A34A', true)}
    </div>
  </div>

  <div class="ale-full-practice">
    <div class="afp-grid">
      <div class="afp-box">${traceWordSvg('ALE', 6.5, '9 9')}</div>
      <div class="afp-box">${traceWordSvg('ALE', 6.5, '9 9')}</div>
      <div class="afp-box free">${SVG.pencil(44)}</div>
    </div>
  </div>
  `
));

// ============================================================
// PAGES 11 - 17: COMPLETE ALPHABET A - Z (IN ORDER!)
// ============================================================
const ballSvg = `<svg width="66" height="66" viewBox="0 0 64 64"><circle cx="32" cy="32" r="21" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.8"/><polygon points="32,19 43,27 39,40 25,40 21,27" fill="#1E293B"/></svg>`;
const cherrySvg = `<svg width="68" height="68" viewBox="0 0 64 64"><path d="M24,42 Q30,15 44,11 M44,44 Q40,21 44,11" fill="none" stroke="#15803D" stroke-width="3"/><circle cx="22" cy="45" r="11.5" fill="#EF4444" stroke="#B91C1C" stroke-width="2.6"/><circle cx="44" cy="47" r="11.5" fill="#EF4444" stroke="#B91C1C" stroke-width="2.6"/></svg>`;
const iceCreamSvg = `<svg width="68" height="68" viewBox="0 0 64 64"><polygon points="21,32 43,32 32,59" fill="#FDBA74" stroke="#C2410C" stroke-width="2.6" stroke-linejoin="round"/><circle cx="32" cy="23" r="14" fill="#F472B6" stroke="#BE185D" stroke-width="2.6"/><circle cx="24" cy="28" r="7.5" fill="#FDE047" stroke="#CA8A04" stroke-width="2.2"/><circle cx="40" cy="28" r="7.5" fill="#7DD3FC" stroke="#0284C7" stroke-width="2.2"/></svg>`;
const camSvg = `<svg width="68" height="68" viewBox="0 0 64 64"><rect x="9" y="20" width="46" height="31" rx="7" fill="#A78BFA" stroke="#5B21B6" stroke-width="2.6"/><rect x="22" y="12" width="15" height="8" rx="2.5" fill="#C4B5FD" stroke="#5B21B6" stroke-width="2.2"/><circle cx="32" cy="35" r="9.5" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.6"/></svg>`;
const elephantSvg = `<svg width="70" height="68" viewBox="0 0 64 64"><circle cx="15" cy="30" r="12.5" fill="#94A3B8" stroke="#475569" stroke-width="2.4"/><circle cx="49" cy="30" r="12.5" fill="#94A3B8" stroke="#475569" stroke-width="2.4"/><circle cx="32" cy="32" r="16.5" fill="#CBD5E1" stroke="#475569" stroke-width="2.6"/><path d="M32,36 V53 Q32,57 39,55" fill="none" stroke="#94A3B8" stroke-width="7.5" stroke-linecap="round"/><circle cx="26" cy="28" r="2.6" fill="#0F172A"/><circle cx="38" cy="28" r="2.6" fill="#0F172A"/></svg>`;
const tigerSvg = `<svg width="68" height="68" viewBox="0 0 64 64"><circle cx="16" cy="18" r="7.5" fill="#FB923C" stroke="#C2410C" stroke-width="2.4"/><circle cx="48" cy="18" r="7.5" fill="#FB923C" stroke="#C2410C" stroke-width="2.4"/><circle cx="32" cy="35" r="19.5" fill="#FB923C" stroke="#C2410C" stroke-width="2.6"/><circle cx="25" cy="32" r="2.8" fill="#1E293B"/><circle cx="39" cy="32" r="2.8" fill="#1E293B"/><polygon points="29,38 35,38 32,42" fill="#1E293B"/><line x1="28" y1="18" x2="28" y2="24" stroke="#1E293B" stroke-width="2.8"/><line x1="36" y1="18" x2="36" y2="24" stroke="#1E293B" stroke-width="2.8"/></svg>`;
const orangeSvg = `<svg width="66" height="66" viewBox="0 0 64 64"><circle cx="32" cy="36" r="18.5" fill="#FB923C" stroke="#C2410C" stroke-width="2.6"/><path d="M32,17 Q41,7 47,15 Q38,20 32,17 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.2"/></svg>`;
const lampSvg = `<svg width="68" height="68" viewBox="0 0 64 64"><circle cx="32" cy="26" r="17" fill="#FEF08A" stroke="#CA8A04" stroke-width="2.6"/><rect x="24" y="43" width="16" height="11" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="2.2"/></svg>`;
const pineappleSvg = `<svg width="66" height="66" viewBox="0 0 64 64"><path d="M23,20 L32,5 L41,20" fill="#22C55E" stroke="#15803D" stroke-width="2.4"/><ellipse cx="32" cy="40" rx="16" ry="18.5" fill="#FACC15" stroke="#CA8A04" stroke-width="2.6"/><line x1="21" y1="30" x2="43" y2="49" stroke="#D97706" stroke-width="2.2"/><line x1="43" y1="30" x2="21" y2="49" stroke="#D97706" stroke-width="2.2"/></svg>`;
const waveSvg = `<svg width="68" height="68" viewBox="0 0 64 64"><path d="M6,38 Q18,16 32,34 T58,34 V53 H6 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2.6"/><path d="M12,25 Q22,10 34,23" fill="none" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round"/></svg>`;
const melonSvg = `<svg width="68" height="68" viewBox="0 0 64 64"><path d="M7,36 A25,25 0 0,0 57,36 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.6"/><path d="M12,36 A20,20 0 0,0 52,36 Z" fill="#FB7185"/><circle cx="25" cy="43" r="2.3" fill="#1E293B"/><circle cx="34" cy="46" r="2.3" fill="#1E293B"/><circle cx="41" cy="42" r="2.3" fill="#1E293B"/></svg>`;
const hatSvg = `<svg width="70" height="68" viewBox="0 0 64 64"><path d="M15,38 A17,17 0 0,1 49,38 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.6"/><rect x="7" y="38" width="50" height="9" rx="4.5" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.4"/></svg>`;
const caterpillarSvg = `<svg width="76" height="56" viewBox="0 0 80 54"><circle cx="15" cy="34" r="10.5" fill="#86EFAC" stroke="#15803D" stroke-width="2.4"/><circle cx="31" cy="30" r="11.5" fill="#4ADE80" stroke="#15803D" stroke-width="2.4"/><circle cx="48" cy="34" r="11.5" fill="#86EFAC" stroke="#15803D" stroke-width="2.4"/><circle cx="64" cy="26" r="13.5" fill="#22C55E" stroke="#15803D" stroke-width="2.6"/><circle cx="68" cy="23" r="2.8" fill="#0F172A"/><path d="M64,31 Q68,35 72,30" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const vaseSvg = `<svg width="66" height="66" viewBox="0 0 64 64"><path d="M21,18 H43 L49,50 Q49,57 40,57 H24 Q15,57 15,50 Z" fill="#F472B6" stroke="#BE185D" stroke-width="2.6"/><rect x="19" y="11" width="26" height="7" rx="3.5" fill="#FBCFE8" stroke="#BE185D" stroke-width="2.2"/></svg>`;
const xylophoneSvg = `<svg width="74" height="62" viewBox="0 0 76 60"><rect x="6" y="10" width="11" height="42" rx="4" fill="#EF4444" stroke="#B91C1C" stroke-width="2.2"/><rect x="20" y="14" width="11" height="36" rx="4" fill="#F97316" stroke="#C2410C" stroke-width="2.2"/><rect x="34" y="18" width="11" height="30" rx="4" fill="#FACC15" stroke="#CA8A04" stroke-width="2.2"/><rect x="48" y="21" width="11" height="25" rx="4" fill="#22C55E" stroke="#15803D" stroke-width="2.2"/><rect x="62" y="24" width="10" height="20" rx="4" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.2"/><circle cx="11.5" cy="18" r="2" fill="#FFF"/><circle cx="25.5" cy="21" r="2" fill="#FFF"/><circle cx="39.5" cy="24" r="2" fill="#FFF"/><circle cx="53.5" cy="27" r="2" fill="#FFF"/><circle cx="67" cy="30" r="2" fill="#FFF"/></svg>`;
const yoyoSvg = `<svg width="76" height="76" viewBox="0 0 64 64"><path d="M32,6 C46,6 52,18 44,28" fill="none" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="38" r="19" fill="#FB7185" stroke="#BE123C" stroke-width="2.8"/><circle cx="30" cy="38" r="11" fill="#FDE047" stroke="#CA8A04" stroke-width="2.4"/><polygon points="30,30 32.5,35.5 38,36 34,39.5 35,45 30,42 25,45 26,39.5 22,36 27.5,35.5" fill="#EF4444"/></svg>`;
const zebraSvg = `<svg width="78" height="78" viewBox="0 0 64 64"><ellipse cx="20" cy="16" rx="5.5" ry="10" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.5" transform="rotate(-18 20 16)"/><ellipse cx="44" cy="16" rx="5.5" ry="10" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.5" transform="rotate(18 44 16)"/><circle cx="32" cy="36" r="19.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.6"/><path d="M22,19 L26,27 M32,16 V26 M42,19 L38,27 M14,34 L21,35 M50,34 L43,35" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="32" cy="46" rx="11" ry="8" fill="#E2E8F0" stroke="#475569" stroke-width="2"/><circle cx="24" cy="33" r="2.8" fill="#0F172A"/><circle cx="40" cy="33" r="2.8" fill="#0F172A"/><circle cx="28" cy="45" r="2" fill="#334155"/><circle cx="36" cy="45" r="2" fill="#334155"/></svg>`;

// PAGE 11: A, B, C, D
pages.push(pageWrap(
  11, '#EF4444',
  `
  <div class="four-letters">
    ${letterBlock('A', SVG.apple(68), '#EF4444', 5)}
    ${letterBlock('B', ballSvg, '#2563EB', 5)}
    ${letterBlock('C', cherrySvg, '#DC2626', 5)}
    ${letterBlock('D', SVG.dino(68), '#16A34A', 5)}
  </div>
  `
));

// PAGE 12: E, F, G, H
pages.push(pageWrap(
  12, '#EC4899',
  `
  <div class="four-letters">
    ${letterBlock('E', iceCreamSvg, '#EC4899', 5)}
    ${letterBlock('F', camSvg, '#7C3AED', 5)}
    ${letterBlock('G', elephantSvg, '#475569', 5)}
    ${letterBlock('H', tigerSvg, '#EA580C', 5)}
  </div>
  `
));

// PAGE 13: I, J, K, L
pages.push(pageWrap(
  13, '#0284C7',
  `
  <div class="four-letters">
    ${letterBlock('I', SVG.fish('#3B82F6', 74), '#0284C7', 5)}
    ${letterBlock('J', orangeSvg, '#F97316', 5)}
    ${letterBlock('K', SVG.cat(68), '#D97706', 5)}
    ${letterBlock('L', lampSvg, '#CA8A04', 5)}
  </div>
  `
));

// PAGE 14: M, N, O, P
pages.push(pageWrap(
  14, '#16A34A',
  `
  <div class="four-letters">
    ${letterBlock('M', SVG.sun(68), '#D97706', 5)}
    ${letterBlock('N', pineappleSvg, '#16A34A', 5)}
    ${letterBlock('O', waveSvg, '#0284C7', 5)}
    ${letterBlock('P', SVG.plane(74), '#2563EB', 5)}
  </div>
  `
));

// PAGE 15: Q, R, S, T
pages.push(pageWrap(
  15, '#9333EA',
  `
  <div class="four-letters">
    ${letterBlock('Q', SVG.crown(68), '#9333EA', 5)}
    ${letterBlock('R', SVG.rocket(68), '#EF4444', 5)}
    ${letterBlock('S', melonSvg, '#16A34A', 5)}
    ${letterBlock('T', hatSvg, '#2563EB', 5)}
  </div>
  `
));

// PAGE 16: U, V, W, X
pages.push(pageWrap(
  16, '#0D9488',
  `
  <div class="four-letters">
    ${letterBlock('U', caterpillarSvg, '#10B981', 5)}
    ${letterBlock('V', vaseSvg, '#DB2777', 5)}
    ${letterBlock('W', SVG.carrot(66), '#EA580C', 5)}
    ${letterBlock('X', xylophoneSvg, '#6366F1', 5)}
  </div>
  `
));

// PAGE 17: Y, Z (2 EXTRA-JUMBO CARDS WITH 2 TRACING ROWS EACH!)
pages.push(pageWrap(
  17, '#E11D48',
  `
  <div class="two-letters">
    ${letterBlock('Y', yoyoSvg, '#E11D48', 5, true)}
    ${letterBlock('Z', zebraSvg, '#334155', 5, true)}
  </div>
  `
));

// ============================================================
// PAGES 18 & 19: GIANT NUMBERS 1-5 & 6-10 (ZERO TEXT!)
// ============================================================
function numRow(num, accent, countIcon) {
  let icons = '';
  for (let i = 0; i < num; i++) icons += countIcon;
  return `
    <div class="num-row" style="--n-accent:${accent}">
      <div class="nr-big">${num}</div>
      <div class="nr-trace">
        ${traceRow(String(num), 4, accent, true)}
      </div>
      <div class="nr-count">
        <div class="nrc-icons">${icons}</div>
      </div>
    </div>`;
}

const miniStarOutline = `<svg width="32" height="32" viewBox="0 0 40 40"><polygon points="20,3 25,14 37,15.5 28,24 30.5,36 20,30 9.5,36 12,24 3,15.5 15,14" fill="#FFF" stroke="#F59E0B" stroke-width="3.2" stroke-linejoin="round"/></svg>`;
const miniHeartOutline = `<svg width="30" height="30" viewBox="0 0 40 40"><path d="M20,34 C10,26 4,20 4,13 A8,8 0 0,1 20,10 A8,8 0 0,1 36,13 C36,20 30,26 20,34 Z" fill="#FFF" stroke="#EC4899" stroke-width="3.2"/></svg>`;

pages.push(pageWrap(
  18, '#F59E0B',
  `
  <div class="num-stack">
    ${numRow(1, '#EF4444', miniStarOutline)}
    ${numRow(2, '#F97316', miniStarOutline)}
    ${numRow(3, '#EAB308', miniStarOutline)}
    ${numRow(4, '#22C55E', miniStarOutline)}
    ${numRow(5, '#3B82F6', miniStarOutline)}
  </div>
  `
));

pages.push(pageWrap(
  19, '#EC4899',
  `
  <div class="num-stack">
    ${numRow(6, '#8B5CF6', miniHeartOutline)}
    ${numRow(7, '#EC4899', miniHeartOutline)}
    ${numRow(8, '#06B6D4', miniHeartOutline)}
    ${numRow(9, '#10B981', miniHeartOutline)}
    ${numRow(10, '#F59E0B', miniHeartOutline)}
  </div>
  `
));

// ============================================================
// PAGE 20: GIANT DOT-TO-DOT (1-10) & FREE DRAW FRAME
// ============================================================
const starDots = [
  [150, 32], [186, 114], [272, 122], [206, 180], [226, 266],
  [150, 220], [74, 266], [94, 180], [28, 122], [114, 114]
];
const rocketDots = [
  [150, 26], [204, 90], [210, 194], [254, 242], [198, 240],
  [150, 282], [102, 240], [46, 242], [90, 194], [96, 90]
];

function dotToDotSvg(dots, centerHintSvg) {
  const [x1, y1] = dots[0];
  const [x2, y2] = dots[1];
  const mx = Math.round(x1 + (x2 - x1) * 0.55);
  const my = Math.round(y1 + (y2 - y1) * 0.55);
  return `
    <svg viewBox="0 0 300 310" class="dtd-svg">
      ${centerHintSvg}
      <!-- Subtle dotted starter guide from 1 -> 2 -->
      <line x1="${x1}" y1="${y1}" x2="${mx}" y2="${my}" stroke="#22C55E" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round" opacity="0.65"/>
      ${dots.map(([x, y], idx) => `
        <circle cx="${x}" cy="${y}" r="${idx === 0 ? 12 : 10}" fill="${idx === 0 ? '#22C55E' : '#3B82F6'}" stroke="#FFF" stroke-width="2.5"/>
        <text x="${x + (x >= 150 ? 18 : -18)}" y="${y + 7}" text-anchor="middle" font-size="21" font-weight="700" fill="#1E293B">${idx + 1}</text>
      `).join('')}
    </svg>`;
}

pages.push(pageWrap(
  20, '#6366F1',
  `
  <div class="dtd-grid">
    <div class="dtd-card">
      ${dotToDotSvg(starDots, `
        <circle cx="130" cy="154" r="5.5" fill="#CBD5E1"/>
        <circle cx="170" cy="154" r="5.5" fill="#CBD5E1"/>
        <path d="M132,176 Q150,194 168,176" fill="none" stroke="#CBD5E1" stroke-width="4.5" stroke-linecap="round"/>
      `)}
    </div>

    <div class="dtd-card">
      ${dotToDotSvg(rocketDots, `
        <circle cx="150" cy="144" r="28" fill="#E0F2FE" stroke="#94A3B8" stroke-width="4" stroke-dasharray="8 6"/>
      `)}
    </div>
  </div>

  <div class="free-draw-box">
    <div class="fd-icons">
      ${SVG.palette(54)}
      ${SVG.pencil(52)}
    </div>
  </div>
  `
));

// ============================================================
// PAGE 21: JOYFUL VISUAL CELEBRATION AWARD (ZERO PARAGRAPHS!)
// ============================================================
pages.push(`
<section class="page cert-page" data-page="21">
  <div class="cert-outer">
    <div class="cert-inner">
      <div class="cert-stars-top">
        ${SVG.star('#FACC15', '#CA8A04', 52)}
        ${SVG.crown(86)}
        ${SVG.star('#38BDF8', '#0284C7', 52)}
      </div>

      <div class="cert-hero">
        <div class="cert-photo-ring">
          ${aleDataUri ? `<img src="${aleDataUri}" alt="Ale" class="cert-photo">` : SVG.star('#FACC15', '#CA8A04', 120)}
        </div>
        <div class="cert-name">
          <span style="color:#EF4444">A</span>
          <span style="color:#2563EB">L</span>
          <span style="color:#16A34A">E</span>
        </div>
      </div>

      <div class="cert-trophy-row">
        ${SVG.star('#FB7185', '#E11D48', 46)}
        ${SVG.trophy(156)}
        ${SVG.star('#4ADE80', '#16A34A', 46)}
      </div>

      <div class="cert-sign-grid">
        <div class="cert-sign-box">
          <div class="csb-ico">${SVG.pencil(46)}</div>
        </div>
        <div class="cert-sign-box">
          <div class="csb-ico">${SVG.star('#FACC15', '#CA8A04', 46)}</div>
        </div>
      </div>
    </div>
  </div>
  <canvas class="draw-layer"></canvas>
</section>
`);

const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ale Menulis</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&display=swap" rel="stylesheet">
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    font-family: 'Fredoka', 'Arial Rounded MT Bold', 'Comic Sans MS', sans-serif;
    background: #F1F5F9;
    color: #1E293B;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* Playful, icon-only floating crayon toolbar (screen only, hidden on print!) */
  .play-bar {
    position: sticky; top: 10px; z-index: 200;
    width: fit-content; margin: 12px auto 6px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border: 3px solid #E2E8F0;
    border-radius: 999px;
    padding: 8px 14px;
    display: flex; align-items: center; gap: 10px;
    box-shadow: 0 10px 28px rgba(15, 23, 42, 0.12);
  }
  .crayon {
    width: 34px; height: 34px; border-radius: 50%;
    border: 3px solid #FFF;
    box-shadow: 0 2px 6px rgba(0,0,0,0.18);
    cursor: pointer; transition: transform .15s ease;
  }
  .crayon:hover { transform: scale(1.14); }
  .crayon.active { transform: scale(1.22); outline: 3px solid #0F172A; }
  .crayon.rainbow {
    background: conic-gradient(#EF4444, #F97316, #FACC15, #22C55E, #3B82F6, #A855F7, #EF4444);
  }
  .bar-sep { width: 2px; height: 26px; background: #E2E8F0; border-radius: 2px; }
  .bar-btn {
    border: none; background: #F8FAFC; border-radius: 999px;
    width: 40px; height: 40px; font-size: 20px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 2px 5px rgba(0,0,0,0.08);
    transition: transform .12s ease, background .12s ease;
  }
  .bar-btn:hover { transform: scale(1.1); background: #E2E8F0; }
  .bar-btn.print-btn { background: #22C55E; color: #FFF; }
  .bar-btn.print-btn:hover { background: #16A34A; }

  .draw-layer {
    position: absolute; inset: 0; width: 100%; height: 100%;
    z-index: 20; touch-action: none; cursor: crosshair;
  }

  @media print {
    body { background: #FFF; }
    .play-bar, .draw-layer { display: none !important; }
    .page { margin: 0 !important; box-shadow: none !important; }
  }

  /* Exact A4 Single-Sided Page (15mm left binding margin, 9mm others) */
  .page {
    width: 210mm;
    height: 297mm;
    background: #FFFFFF;
    margin: 14px auto;
    padding: 9mm 9mm 9mm 15mm;
    page-break-after: always;
    break-after: page;
    overflow: hidden;
    position: relative;
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.13);
  }
  .page:last-of-type {
    page-break-after: auto;
    break-after: auto;
  }

  .page-frame {
    width: 100%;
    height: 100%;
    border: 3.5px solid #E2E8F0;
    border-radius: 22px;
    padding: 16px 18px 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
  }

  /* Tiny playful page number badge */
  .pg-corner-num {
    position: absolute; top: 10px; right: 12px; z-index: 5;
    width: 30px; height: 30px; border-radius: 50%;
    background: #F1F5F9; color: #64748B;
    font-size: 14px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
  }

  .pg-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 14px;
    overflow: hidden;
    padding-top: 6px;
  }

  /* Clean visual-only 3-star reward footer */
  .pg-ftr {
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 10px;
    margin-top: 8px;
  }
  .reward-stars { display: flex; align-items: center; gap: 14px; }

  /* ================= COVER ================= */
  .cover-frame {
    width: 100%; height: 100%;
    border: 5px solid #F59E0B;
    border-radius: 26px;
    padding: 24px 24px 22px;
    background: linear-gradient(180deg, #FFFBEB 0%, #FFFFFF 38%, #FFFFFF 74%, #F0F9FF 100%);
    display: flex; flex-direction: column; justify-content: space-between; align-items: center;
  }
  .cover-top-decor { width: 100%; display: flex; align-items: center; justify-content: space-between; }
  .cover-hero { display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .cover-crown { margin-bottom: -14px; z-index: 2; }
  .cover-photo-ring {
    width: 245px; height: 245px; border-radius: 50%;
    border: 8px solid #FACC15; padding: 6px; background: #FFF;
    box-shadow: 0 12px 28px rgba(234, 88, 12, 0.2);
    overflow: hidden; display: flex; align-items: center; justify-content: center;
  }
  .cover-photo { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
  .cover-name-big {
    font-size: 98px; font-weight: 700; letter-spacing: 14px; line-height: 1;
    margin-top: 6px;
  }
  .cover-trace-box {
    width: 94%; background: #FFFFFF; border: 4px dashed #38BDF8;
    border-radius: 24px; padding: 18px 20px;
    display: flex; align-items: center; justify-content: center; gap: 18px;
  }
  .ctb-pencil { flex-shrink: 0; }
  /* Global 40% opacity for all dashed hint strokes so Ale's pencil stands out cleanly */
  svg [stroke-dasharray] {
    stroke-opacity: 0.4;
  }

  .cnb-trace-wrap {
    height: 112px;
    display: flex;
    align-items: center;
  }
  .cnb-trace-wrap .trace-svg-word {
    height: 100%;
    width: auto;
  }
  .afp-box .trace-svg-word {
    width: 88%;
    height: 76px;
  }
  .trace-svg-char {
    width: 82%;
    height: 82%;
    z-index: 2;
  }
  .cover-icons-strip { width: 96%; display: flex; justify-content: space-around; align-items: center; }

  /* ================= PAGE 2: RAIN ================= */
  .rain-grid {
    flex: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px;
    align-items: stretch; padding: 10px 4px 4px;
  }
  .rain-col { display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: space-between; gap: 8px; }
  .rain-svg { width: 100%; flex: 1; min-height: 0; }

  /* ================= PAGE 3: HORIZONTAL ================= */
  .horiz-list { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; padding-top: 12px; }
  .horiz-row {
    flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 10px;
    border: 2.5px solid #E2E8F0; border-radius: 20px; padding: 12px 16px;
  }
  .h-ico { width: 98px; display: flex; justify-content: center; align-items: center; flex-shrink: 0; }
  .h-svg { flex: 1; height: 82px; }

  /* ================= PAGE 4 & 5: ZIGZAG / WAVES ================= */
  .zigzag-wrap { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 16px; padding-top: 12px; }
  .zz-row {
    flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 10px;
    background: #FFFFFF; border: 2.5px solid #E2E8F0; border-radius: 20px; padding: 12px 14px;
  }
  .zz-svg { flex: 1; height: 158px; }

  /* ================= PAGE 6 & 7: SHAPES ================= */
  .shapes-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; flex: 1; padding-top: 12px; }
  .shape-box, .house-trace-box, .mini-circles-row {
    border: 2.5px solid #E2E8F0; border-radius: 20px; padding: 12px; background: #FFF;
    display: flex; align-items: center; justify-content: center;
  }
  .shape-svg { width: 100%; height: 100%; max-height: 490px; }
  .mini-circles-row { padding: 8px 12px; }

  .geo-top { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; padding-top: 12px; }
  .geo-card {
    border: 2.5px solid #E2E8F0; border-radius: 18px; padding: 10px; background: #FFF;
    display: flex; align-items: center; justify-content: center;
  }
  .geo-svg { width: 100%; height: 168px; }
  .house-trace-box { flex: 1; padding: 14px; }

  /* ================= PAGE 8: MAZE ================= */
  .maze-stack { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 20px; padding-top: 14px; }
  .maze-card {
    flex: 1; border: 3.5px solid #FCD34D; border-radius: 24px; padding: 18px 16px;
    display: flex; align-items: center;
  }
  .maze-body { width: 100%; display: flex; align-items: center; gap: 10px; }
  .maze-end { width: 96px; display: flex; justify-content: center; align-items: center; flex-shrink: 0; }
  .maze-svg { flex: 1; height: 310px; }

  /* ================= PAGE 9: MATCHING ================= */
  .match-grid {
    flex: 1; display: grid; grid-template-columns: 185px 1fr 185px; align-items: stretch; gap: 10px; padding-top: 14px;
  }
  .match-col { display: flex; flex-direction: column; justify-content: space-between; gap: 14px; }
  .match-item {
    flex: 1; display: flex; align-items: center; justify-content: space-between;
    border: 2.5px solid #E2E8F0; border-radius: 20px; padding: 10px 14px; background: #FFF;
  }
  .mi-art { flex: 1; display: flex; align-items: center; justify-content: center; }
  .match-dot { width: 26px; height: 26px; border-radius: 50%; flex-shrink: 0; }
  .match-dot.green { background: #22C55E; border: 4px solid #BBF7D0; }
  .match-dot.orange { background: #F97316; border: 4px solid #FED7AA; }

  /* ================= PAGE 10: ALE SPECIAL ================= */
  .ale-hero-banner {
    display: flex; align-items: center; justify-content: space-around; gap: 16px;
    background: linear-gradient(90deg, #FFF7ED, #FEFCE8, #F0FDF4);
    border: 3px solid #FED7AA; border-radius: 24px; padding: 16px 20px; margin-top: 10px;
  }
  .ale-mini-pic { width: 112px; height: 112px; border-radius: 50%; overflow: hidden; border: 5px solid #FB923C; flex-shrink: 0; }
  .ale-mini-pic img { width: 100%; height: 100%; object-fit: cover; }
  .ale-jumbo-word { font-size: 92px; font-weight: 700; letter-spacing: 14px; line-height: 1; }
  .ale-rows { flex: 1; display: flex; flex-direction: column; justify-content: space-around; gap: 14px; }
  .ale-letter-line { display: flex; align-items: center; gap: 12px; }
  .all-badge {
    width: 68px; height: 104px; border-radius: 18px; display: flex; align-items: center; justify-content: center;
    font-size: 48px; font-weight: 700; flex-shrink: 0;
  }
  .ale-rows .trace-cell { height: 104px; }
  .ale-rows .trace-glyph, .ale-rows .trace-dots { font-size: 74px; }

  .ale-full-practice {
    border: 3px dashed #FDBA74; border-radius: 20px; padding: 14px; background: #FFFBEB;
  }
  .afp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .afp-box {
    height: 112px; background: #FFF; border: 2.5px solid #CBD5E1; border-radius: 16px;
    display: flex; align-items: center; justify-content: center;
  }
  .afp-box.free { border-style: dashed; border-color: #FB923C; }
  .trace-dots-lg {
    font-size: 66px; font-weight: 700; letter-spacing: 8px;
    color: transparent; -webkit-text-stroke: 2.4px #94A3B8;
  }

  /* ================= TRACING CELLS & LETTERS ================= */
  .trace-row { display: grid; gap: 10px; flex: 1; width: 100%; }
  .trace-row.cols-5 { grid-template-columns: repeat(5, 1fr); }
  .trace-row.cols-4 { grid-template-columns: repeat(4, 1fr); }

  .trace-cell {
    position: relative; height: 104px;
    border: 2.5px solid #CBD5E1; border-radius: 16px; background: #FFF;
    display: flex; align-items: center; justify-content: center; overflow: hidden;
  }
  .trace-cell.solid { background: #F8FAFC; border-color: #94A3B8; }
  .trace-cell.free { border-style: dashed; background: #FFFFFF; }
  .guide-mid {
    position: absolute; left: 0; right: 0; top: 50%;
    border-top: 2px dashed #E2E8F0; z-index: 1;
  }
  .trace-glyph {
    font-size: 72px; font-weight: 700; line-height: 1; z-index: 2;
  }
  .trace-dots {
    position: absolute; font-size: 72px; font-weight: 700; line-height: 1; z-index: 2;
    color: transparent; -webkit-text-stroke: 2.4px #94A3B8;
  }
  .start-dot {
    position: absolute; top: 8px; left: 8px; width: 12px; height: 12px;
    border-radius: 50%; background: #22C55E; z-index: 3;
  }

  .two-letters { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 22px; padding-top: 14px; }
  .three-letters { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; padding-top: 14px; }
  .four-letters { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; padding-top: 14px; }

  .letter-card {
    border: 2.5px solid #E2E8F0; border-left: 9px solid var(--card-accent);
    border-radius: 20px; padding: 14px 16px; background: #FFF;
    display: flex; flex-direction: column; gap: 12px;
  }
  .lc-lines { display: flex; flex-direction: column; gap: 12px; }
  .two-letters .letter-card { flex: 1; justify-content: space-around; padding: 18px 18px; }
  .two-letters .trace-cell { height: 122px; }
  .two-letters .trace-glyph { font-size: 84px; }
  .lc-left { display: flex; align-items: center; justify-content: space-between; padding: 0 6px; }
  .lc-big { font-size: 74px; font-weight: 700; color: var(--card-accent); line-height: 1; }
  .lc-art { display: flex; align-items: center; justify-content: center; }

  .three-letters .letter-card { flex: 1; justify-content: space-around; }
  .three-letters .trace-cell { height: 118px; }
  .three-letters .trace-glyph, .three-letters .trace-dots { font-size: 82px; }

  .four-letters .letter-card { flex: 1; justify-content: space-around; padding: 10px 14px; gap: 8px; }
  .four-letters .lc-big { font-size: 58px; }
  .four-letters .trace-cell { height: 92px; }
  .four-letters .trace-glyph, .four-letters .trace-dots { font-size: 66px; }

  /* Find & circle bubbles (Page 11) */
  .find-box {
    flex: 1; border: 3px dashed #FCA5A5; border-radius: 22px; padding: 16px 18px; background: #FFF5F5;
    display: flex; flex-direction: column; justify-content: space-around; gap: 12px;
  }
  .fb-visual-hdr { display: flex; align-items: center; justify-content: center; gap: 18px; }
  .fb-target {
    width: 56px; height: 56px; border-radius: 50%; background: #FFF;
    border: 4px solid; display: flex; align-items: center; justify-content: center;
    font-size: 32px; font-weight: 700;
  }
  .bubble-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px; }
  .letter-bubble {
    width: 72px; height: 72px; margin: 0 auto; border-radius: 50%; background: #FFF; border: 3px solid #CBD5E1;
    display: flex; align-items: center; justify-content: center;
    font-size: 36px; font-weight: 700; color: #334155;
  }

  /* ================= NUMBERS ================= */
  .num-stack { flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; padding-top: 14px; }
  .num-row {
    flex: 1; display: grid; grid-template-columns: 74px 1fr 168px; align-items: center; gap: 12px;
    border: 2.5px solid #E2E8F0; border-left: 9px solid var(--n-accent);
    border-radius: 20px; padding: 10px 14px; background: #FFF;
  }
  .nr-big { font-size: 64px; font-weight: 700; color: var(--n-accent); text-align: center; line-height: 1; }
  .nr-trace .trace-cell { height: 108px; }
  .nr-trace .trace-glyph, .nr-trace .trace-dots { font-size: 72px; }
  .nr-count { display: flex; align-items: center; justify-content: center; }
  .nrc-icons { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; max-width: 162px; }

  /* ================= DOT TO DOT ================= */
  .dtd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding-top: 12px; }
  .dtd-card {
    border: 3px solid #C7D2FE; border-radius: 22px; padding: 12px; background: #FFF;
    display: flex; align-items: center; justify-content: center;
  }
  .dtd-svg { width: 100%; height: 390px; }
  .free-draw-box {
    flex: 1; border: 3.5px dashed #CBD5E1; border-radius: 22px; padding: 16px;
    background: #FFFFFF; position: relative;
  }
  .fd-icons { position: absolute; top: 14px; right: 18px; display: flex; gap: 8px; opacity: 0.9; }

  /* ================= CERTIFICATE ================= */
  .cert-outer {
    width: 100%; height: 100%;
    border: 7px solid #F59E0B; border-radius: 26px; padding: 12px;
    background: #FFFBEB;
  }
  .cert-inner {
    width: 100%; height: 100%;
    border: 4px dashed #F59E0B; border-radius: 20px; padding: 28px 28px 24px;
    background: #FFFFFF;
    display: flex; flex-direction: column; align-items: center; justify-content: space-between;
  }
  .cert-stars-top { display: flex; gap: 28px; align-items: center; }
  .cert-hero { display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .cert-photo-ring {
    width: 180px; height: 180px; border-radius: 50%;
    border: 7px solid #FACC15; padding: 5px; background: #FFF;
    overflow: hidden; display: flex; align-items: center; justify-content: center;
  }
  .cert-photo { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
  .cert-name {
    font-size: 96px; font-weight: 700; letter-spacing: 14px;
    border-bottom: 6px solid #FDE047; padding: 0 24px; line-height: 1.05;
  }
  .cert-trophy-row { display: flex; align-items: center; gap: 28px; }
  .cert-sign-grid { width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .cert-sign-box {
    height: 140px; border: 3px dashed #CBD5E1; border-radius: 20px; padding: 12px;
    background: #F8FAFC; position: relative;
  }
  .csb-ico { position: absolute; top: 10px; left: 12px; opacity: 0.75; }
</style>
</head>
<body>
  <div class="play-bar" aria-label="Crayon">
    <button class="crayon active" data-col="#EF4444" style="background:#EF4444" aria-label="Merah"></button>
    <button class="crayon" data-col="#F97316" style="background:#F97316" aria-label="Oranye"></button>
    <button class="crayon" data-col="#22C55E" style="background:#22C55E" aria-label="Hijau"></button>
    <button class="crayon" data-col="#3B82F6" style="background:#3B82F6" aria-label="Biru"></button>
    <button class="crayon" data-col="#A855F7" style="background:#A855F7" aria-label="Ungu"></button>
    <button class="crayon rainbow" data-col="rainbow" aria-label="Pelangi"></button>
    <span class="bar-sep"></span>
    <button class="bar-btn" id="clearAllBtn" title="Hapus" aria-label="Hapus">🧽</button>
    <button class="bar-btn print-btn" onclick="window.print()" title="Cetak / PDF" aria-label="Cetak">🖨️</button>
  </div>

  ${pages.join('\n')}

  <script>
    (function () {
      let curColor = '#EF4444';
      let hue = 0;
      const crayons = document.querySelectorAll('.crayon');
      crayons.forEach((btn) => {
        btn.addEventListener('click', () => {
          crayons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          curColor = btn.dataset.col;
        });
      });

      const canvases = [];
      document.querySelectorAll('.page').forEach((page) => {
        const cv = page.querySelector('.draw-layer');
        if (!cv) return;
        const ctx = cv.getContext('2d');
        const resize = () => {
          const r = page.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          cv.width = Math.round(r.width * dpr);
          cv.height = Math.round(r.height * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        canvases.push({ cv, ctx, resize });

        let drawing = false;
        let last = null;
        const pt = (e) => {
          const r = cv.getBoundingClientRect();
          return [e.clientX - r.left, e.clientY - r.top];
        };
        const seg = (a, b) => {
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.lineWidth = 10;
          ctx.strokeStyle = curColor === 'rainbow' ? 'hsl(' + (hue = (hue + 5) % 360) + ', 90%, 55%)' : curColor;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0] + 0.01, b[1]);
          ctx.stroke();
        };
        cv.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          try { cv.setPointerCapture(e.pointerId); } catch (_) {}
          drawing = true;
          last = pt(e);
          seg(last, last);
        });
        cv.addEventListener('pointermove', (e) => {
          if (!drawing) return;
          const p = pt(e);
          seg(last, p);
          last = p;
        });
        const stop = () => { drawing = false; last = null; };
        cv.addEventListener('pointerup', stop);
        cv.addEventListener('pointercancel', stop);
      });

      document.getElementById('clearAllBtn').addEventListener('click', () => {
        canvases.forEach(({ cv, ctx }) => ctx.clearRect(0, 0, cv.width, cv.height));
      });
    })();
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
console.log('Generated index.html with', pages.length, 'pages');
