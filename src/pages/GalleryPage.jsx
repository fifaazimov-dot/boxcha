import React, { useState, useEffect, useId, useMemo } from 'react';
import { translations, translateCategory } from '../data/translations';

const EXTRA_TEXT = {
  uz: {
    noGalleryTitle: 'Galereyada hozircha rasmlar yo‘q',
    noGalleryText: 'Rasmlar Admin paneldan yoki galleryImages.js faylidan qo‘shilgach, bu yerda ko‘rinadi.',
    emptyFilterText: 'Bu bo‘limda hozircha rasmlar yo‘q.',
    prevLabel: 'Oldingi',
    nextLabel: 'Keyingi',
  },
  ru: {
    noGalleryTitle: 'В галерее пока нет фотографий',
    noGalleryText: 'Фотографии появятся здесь после добавления в админ-панели.',
    emptyFilterText: 'В этой категории пока нет фотографий.',
    prevLabel: 'Назад',
    nextLabel: 'Далее',
  },
  en: {
    noGalleryTitle: 'No photos in the gallery yet',
    noGalleryText: 'Photos will appear here once added in the admin panel.',
    emptyFilterText: 'There are no photos in this category yet.',
    prevLabel: 'Previous',
    nextLabel: 'Next',
  },
};

const VALID_SCENES = new Set([
  'classroom',
  'crafts',
  'playground',
  'events',
  'reading',
  'music',
]);

function resolveScene(item) {
  if (item?.scene && VALID_SCENES.has(item.scene)) return item.scene;
  const text = `${item?.title || ''} ${item?.category || ''}`.toLowerCase();
  if (text.includes('ijod') || text.includes('rasm') || text.includes('craft')) return 'crafts';
  if (text.includes('maydon') || text.includes('hovli') || text.includes('sport')) return 'playground';
  if (text.includes('bayram') || text.includes('tadbir') || text.includes('zal')) return 'events';
  if (text.includes('kitob') || text.includes('mutolaa') || text.includes('dam')) return 'reading';
  if (text.includes('musiqa') || text.includes('gitara') || text.includes('music')) return 'music';
  if (text.includes('xona')) return 'classroom';
  return 'generic';
}

function buildCandidateUrls(src) {
  if (!src || typeof src !== 'string') return [];
  const trimmed = src.trim();
  if (!trimmed || trimmed.includes('1587654780291')) return [];

  const match = trimmed.match(/^(\/gallery\/[^?#]+)\.(jpg|jpeg|png|webp)([?#].*)?$/i);
  if (!match) return [trimmed];

  const [, basePath, origExt, suffix = ''] = match;
  const exts = [origExt.toLowerCase(), 'jpg', 'jpeg', 'png', 'webp'];
  return [...new Set(exts)].map((ext) => `${basePath}.${ext}${suffix}`);
}

function RoomIllustration({ scene }) {
  const uid = useId().replace(/:/g, '');

  if (scene === 'classroom') {
    return (
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} role="img" aria-label="Yorug‘ mashg‘ulot xonasi">
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff8eb" />
            <stop offset="100%" stopColor="#f5e6cc" />
          </linearGradient>
          <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#bg-${uid})`} />
        <rect y="285" width="640" height="115" fill="#e6c8a0" />
        <line x1="0" y1="285" x2="640" y2="285" stroke="#d4b083" strokeWidth="3" />
        {/* Katta deraza */}
        <rect x="64" y="42" width="230" height="205" rx="10" fill={`url(#sky-${uid})`} stroke="#d6c3a5" strokeWidth="10" />
        <circle cx="118" cy="96" r="24" fill="#fbbf24" fillOpacity="0.9" />
        <circle cx="220" cy="215" r="52" fill="#86efac" />
        <circle cx="155" cy="228" r="44" fill="#4ade80" />
        <line x1="179" y1="42" x2="179" y2="247" stroke="#f8fafc" strokeWidth="8" />
        <line x1="64" y1="145" x2="294" y2="145" stroke="#f8fafc" strokeWidth="8" />
        {/* Quyosh nuri */}
        <polygon points="64,247 294,247 430,400 120,400" fill="#fef08a" fillOpacity="0.22" />
        {/* Gilam */}
        <ellipse cx="420" cy="342" rx="165" ry="38" fill="#fde68a" fillOpacity="0.85" stroke="#f59e0b" strokeWidth="3" strokeOpacity="0.35" />
        {/* Devordagi rasmlar */}
        <rect x="348" y="64" width="68" height="84" rx="8" fill="#d9a066" />
        <rect x="356" y="72" width="52" height="68" rx="4" fill="#ffffff" />
        <circle cx="382" cy="100" r="14" fill="#fbbf24" />
        <path d="M362 128 Q382 110 402 128" fill="#86efac" />
        {/* Javon */}
        <rect x="444" y="168" width="142" height="118" rx="8" fill="#c8945c" />
        <rect x="456" y="182" width="118" height="40" rx="4" fill="#a87642" />
        <rect x="456" y="232" width="118" height="42" rx="4" fill="#a87642" />
        <rect x="466" y="194" width="22" height="28" rx="3" fill="#f97316" />
        <rect x="492" y="188" width="18" height="34" rx="3" fill="#38bdf8" />
        <rect x="514" y="196" width="20" height="26" rx="3" fill="#34d399" />
        <rect x="540" y="198" width="24" height="24" rx="4" fill="#facc15" />
        <rect x="470" y="246" width="38" height="26" rx="4" fill="#f5deb3" />
        <rect x="520" y="246" width="42" height="26" rx="4" fill="#e9c89b" />
        {/* O'yinchoq tuvak */}
        <path d="M342 285 L356 248 L382 248 L396 285 Z" fill="#d97706" />
        <ellipse cx="369" cy="222" rx="22" ry="30" fill="#22c55e" />
        <ellipse cx="348" cy="232" rx="16" ry="20" fill="#16a34a" />
        <ellipse cx="390" cy="232" rx="15" ry="20" fill="#4ade80" />
        {/* Dumaloq stol va stulchalar */}
        <rect x="135" y="294" width="10" height="52" rx="4" fill="#a87642" />
        <rect x="275" y="294" width="10" height="52" rx="4" fill="#a87642" />
        <ellipse cx="210" cy="292" rx="95" ry="24" fill="#deb887" stroke="#c8945c" strokeWidth="4" />
        {/* Stullar */}
        <rect x="104" y="266" width="40" height="28" rx="8" fill="#fb923c" />
        <rect x="100" y="290" width="48" height="10" rx="5" fill="#ea580c" />
        <rect x="108" y="300" width="6" height="36" rx="3" fill="#b45309" />
        <rect x="134" y="300" width="6" height="36" rx="3" fill="#b45309" />
        <rect x="282" y="268" width="40" height="28" rx="8" fill="#34d399" />
        <rect x="278" y="292" width="48" height="10" rx="5" fill="#059669" />
        <rect x="286" y="302" width="6" height="36" rx="3" fill="#047857" />
        <rect x="312" y="302" width="6" height="36" rx="3" fill="#047857" />
        {/* Yumshoq yostiq */}
        <ellipse cx="458" cy="342" rx="34" ry="15" fill="#fbbf24" />
        <ellipse cx="386" cy="350" rx="28" ry="13" fill="#fb7185" />
      </svg>
    );
  }

  if (scene === 'crafts') {
    return (
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} role="img" aria-label="Ijodiy darslar stoli">
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff7ed" />
            <stop offset="100%" stopColor="#ffedd5" />
          </linearGradient>
          <linearGradient id={`desk-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e5be91" />
            <stop offset="100%" stopColor="#c9955e" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#bg-${uid})`} />
        {/* Ijodiy devor bezagi */}
        <path d="M55 60 Q180 110 320 64 Q460 110 585 60" fill="none" stroke="#d4a373" strokeWidth="3" />
        <polygon points="110,77 146,85 124,116" fill="#fbbf24" />
        <polygon points="210,87 244,83 230,118" fill="#fb7185" />
        <polygon points="390,82 426,86 412,118" fill="#38bdf8" />
        <polygon points="494,81 530,72 518,108" fill="#34d399" />
        {/* Stol yuzasi */}
        <polygon points="40,185 600,185 640,400 0,400" fill={`url(#desk-${uid})`} />
        <line x1="40" y1="185" x2="600" y2="185" stroke="#b07d47" strokeWidth="5" />
        {/* Rangli qog'ozlar */}
        <rect x="82" y="218" width="110" height="78" rx="6" transform="rotate(-10 137 257)" fill="#60a5fa" />
        <rect x="106" y="228" width="110" height="78" rx="6" transform="rotate(6 161 267)" fill="#fef08a" />
        {/* Quyoshcha applikatsiyasi */}
        <g transform="translate(310 278)">
          <rect x="-86" y="-58" width="172" height="116" rx="8" fill="#ffffff" />
          <g fill="#fb923c">
            <polygon points="0,-46 -8,-28 8,-28" />
            <polygon points="0,46 -8,28 8,28" />
            <polygon points="-46,0 -28,-8 -28,8" />
            <polygon points="46,0 28,-8 28,8" />
            <polygon points="-32,-32 -14,-26 -24,-14" />
            <polygon points="32,-32 14,-26 24,-14" />
            <polygon points="-32,32 -14,26 -24,14" />
            <polygon points="32,32 14,26 24,14" />
          </g>
          <circle r="26" fill="#facc15" />
          <circle cx="-8" cy="-4" r="2.8" fill="#7c2d12" />
          <circle cx="8" cy="-4" r="2.8" fill="#7c2d12" />
          <path d="M-9 7 Q0 15 9 7" fill="none" stroke="#7c2d12" strokeWidth="2.8" strokeLinecap="round" />
        </g>
        {/* Bo'yoqlar palitrasi */}
        <ellipse cx="486" cy="272" rx="68" ry="42" fill="#fffbeb" stroke="#d4a373" strokeWidth="3" />
        <circle cx="456" cy="256" r="10" fill="#ef4444" />
        <circle cx="486" cy="248" r="10" fill="#facc15" />
        <circle cx="518" cy="258" r="10" fill="#22c55e" />
        <circle cx="520" cy="284" r="10" fill="#3b82f6" />
        <circle cx="486" cy="294" r="10" fill="#a855f7" />
        <circle cx="454" cy="284" r="8" fill="#e5be91" />
        {/* Qalamlar stakani */}
        <rect x="444" y="128" width="10" height="68" rx="4" transform="rotate(-14 449 162)" fill="#ef4444" />
        <rect x="460" y="118" width="10" height="72" rx="4" transform="rotate(-4 465 154)" fill="#facc15" />
        <rect x="476" y="120" width="10" height="72" rx="4" transform="rotate(8 481 156)" fill="#22c55e" />
        <rect x="492" y="126" width="10" height="68" rx="4" transform="rotate(16 497 160)" fill="#3b82f6" />
        <rect x="438" y="168" width="74" height="58" rx="10" fill="#f8fafc" fillOpacity="0.88" stroke="#cbd5e1" strokeWidth="3" />
        {/* Yog'och kubiklar */}
        <rect x="108" y="316" width="46" height="46" rx="6" fill="#d97706" />
        <rect x="158" y="324" width="40" height="38" rx="6" fill="#34d399" />
        <polygon points="108,316 131,284 154,316" fill="#fb7185" />
      </svg>
    );
  }

  if (scene === 'playground') {
    return (
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} role="img" aria-label="Xavfsiz o‘yin maydonchasi">
        <defs>
          <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="65%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#sky-${uid})`} />
        <circle cx="536" cy="76" r="38" fill="#fbbf24" />
        <circle cx="536" cy="76" r="54" fill="#fde047" fillOpacity="0.3" />
        {/* Bulutlar */}
        <g fill="#ffffff" fillOpacity="0.92">
          <circle cx="118" cy="78" r="24" />
          <circle cx="144" cy="72" r="30" />
          <circle cx="176" cy="78" r="22" />
          <circle cx="352" cy="64" r="18" />
          <circle cx="376" cy="60" r="24" />
          <circle cx="400" cy="66" r="18" />
        </g>
        {/* Tepalik va yumshoq qoplama */}
        <ellipse cx="140" cy="285" rx="220" ry="70" fill="#4ade80" />
        <ellipse cx="520" cy="292" rx="230" ry="74" fill="#22c55e" />
        <rect y="275" width="640" height="125" fill="#86efac" />
        <path d="M0 328 Q180 288 340 330 T640 318 L640 400 L0 400 Z" fill="#f59e0b" fillOpacity="0.72" />
        {/* Daraxtlar */}
        <rect x="64" y="198" width="16" height="82" rx="4" fill="#92400e" />
        <circle cx="72" cy="178" r="42" fill="#16a34a" />
        <rect x="556" y="206" width="16" height="76" rx="4" fill="#92400e" />
        <circle cx="564" cy="184" r="40" fill="#15803d" />
        {/* Soyabon tent */}
        <polygon points="210,126 392,102 478,156 266,158" fill="#fb923c" fillOpacity="0.88" />
        <line x1="210" y1="126" x2="210" y2="295" stroke="#cbd5e1" strokeWidth="6" />
        <line x1="478" y1="156" x2="478" y2="295" stroke="#cbd5e1" strokeWidth="6" />
        {/* Yog'och o'yin uycha va sirpanchiq */}
        <rect x="292" y="182" width="98" height="114" rx="6" fill="#d97706" />
        <polygon points="274,186 341,134 408,186" fill="#b45309" />
        <rect x="320" y="204" width="42" height="42" rx="6" fill="#fef3c7" />
        <path d="M390 222 Q435 232 456 296 L432 298 Q414 252 390 246 Z" fill="#ef4444" />
        <path d="M292 222 Q248 232 228 296 L252 298 Q270 252 292 246 Z" fill="#eab308" />
        {/* Arg'imchoq */}
        <line x1="120" y1="308" x2="156" y2="178" stroke="#92400e" strokeWidth="8" strokeLinecap="round" />
        <line x1="196" y1="308" x2="160" y2="178" stroke="#92400e" strokeWidth="8" strokeLinecap="round" />
        <line x1="146" y1="200" x2="146" y2="270" stroke="#475569" strokeWidth="3" />
        <line x1="170" y1="200" x2="170" y2="270" stroke="#475569" strokeWidth="3" />
        <rect x="136" y="268" width="44" height="9" rx="4" fill="#ea580c" />
      </svg>
    );
  }

  if (scene === 'events') {
    return (
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} role="img" aria-label="Bayram va tadbirlar zali">
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff7ed" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#bg-${uid})`} />
        <rect y="286" width="640" height="114" fill="#d4a373" />
        {/* Sahna */}
        <rect x="132" y="106" width="376" height="180" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="6" />
        <rect x="122" y="266" width="396" height="28" rx="4" fill="#b45309" />
        {/* Pardalar */}
        <path d="M132 106 L220 106 Q178 190 132 266 Z" fill="#f59e0b" />
        <path d="M508 106 L420 106 Q462 190 508 266 Z" fill="#f59e0b" />
        {/* Sahna quyoshi */}
        <circle cx="320" cy="182" r="38" fill="#fbbf24" />
        <circle cx="320" cy="182" r="50" fill="#fde047" fillOpacity="0.4" />
        <circle cx="308" cy="176" r="3.5" fill="#7c2d12" />
        <circle cx="332" cy="176" r="3.5" fill="#7c2d12" />
        <path d="M306 192 Q320 204 334 192" fill="none" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" />
        {/* Bayroqchalar */}
        <path d="M0 44 Q160 112 320 60 Q480 112 640 44" fill="none" stroke="#d97706" strokeWidth="3" />
        <polygon points="104,74 136,80 116,110" fill="#ef4444" />
        <polygon points="184,82 216,78 202,110" fill="#facc15" />
        <polygon points="424,78 456,82 440,110" fill="#f97316" />
        <polygon points="504,76 536,68 524,102" fill="#38bdf8" />
        {/* Chap sharlar */}
        <circle cx="88" cy="158" r="30" fill="#f97316" />
        <circle cx="122" cy="196" r="26" fill="#facc15" />
        <circle cx="72" cy="212" r="24" fill="#fffbeb" />
        <circle cx="110" cy="242" r="22" fill="#fb7185" />
        {/* O'ng sharlar */}
        <circle cx="552" cy="158" r="30" fill="#facc15" />
        <circle cx="518" cy="196" r="26" fill="#fb923c" />
        <circle cx="568" cy="212" r="24" fill="#fffbeb" />
        <circle cx="530" cy="242" r="22" fill="#f43f5e" />
        {/* Yumshoq puflar */}
        <ellipse cx="204" cy="340" rx="44" ry="18" fill="#f97316" />
        <ellipse cx="320" cy="352" rx="48" ry="20" fill="#fbbf24" />
        <ellipse cx="436" cy="340" rx="44" ry="18" fill="#fffbeb" />
      </svg>
    );
  }

  if (scene === 'reading') {
    return (
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} role="img" aria-label="Kitob va dam olish burchagi">
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="100%" stopColor="#f3e8d2" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#bg-${uid})`} />
        <rect y="286" width="640" height="114" fill="#d6b48a" />
        {/* Deraza */}
        <rect x="448" y="48" width="136" height="162" rx="10" fill="#bae6fd" stroke="#d6c3a5" strokeWidth="9" />
        <line x1="516" y1="48" x2="516" y2="210" stroke="#ffffff" strokeWidth="6" />
        {/* Gilam */}
        <ellipse cx="320" cy="336" rx="225" ry="44" fill="#e7e5e4" stroke="#d6d3d1" strokeWidth="4" />
        {/* Chodir (Teepee) */}
        <line x1="184" y1="54" x2="90" y2="306" stroke="#b08968" strokeWidth="9" strokeLinecap="round" />
        <line x1="158" y1="54" x2="262" y2="306" stroke="#b08968" strokeWidth="9" strokeLinecap="round" />
        <polygon points="172,76 74,306 270,306" fill="#fef3c7" stroke="#e5c89e" strokeWidth="3" />
        <polygon points="172,126 128,306 216,306" fill="#7c2d12" fillOpacity="0.22" />
        {/* Chodir lampochkalari */}
        <circle cx="144" cy="146" r="5" fill="#fbbf24" />
        <circle cx="122" cy="198" r="5" fill="#fbbf24" />
        <circle cx="200" cy="146" r="5" fill="#fbbf24" />
        <circle cx="222" cy="198" r="5" fill="#fbbf24" />
        {/* Kitob javoni */}
        <rect x="330" y="156" width="176" height="132" rx="8" fill="#c8945c" />
        <rect x="342" y="170" width="152" height="48" rx="4" fill="#a87642" />
        <rect x="342" y="228" width="152" height="48" rx="4" fill="#a87642" />
        <rect x="352" y="180" width="28" height="38" rx="3" fill="#f97316" />
        <rect x="388" y="176" width="32" height="42" rx="3" fill="#38bdf8" />
        <rect x="428" y="182" width="26" height="36" rx="3" fill="#4ade80" />
        <rect x="462" y="178" width="24" height="40" rx="3" fill="#facc15" />
        <rect x="354" y="236" width="30" height="40" rx="3" fill="#fb7185" />
        <rect x="394" y="240" width="36" height="36" rx="3" fill="#a78bfa" />
        <rect x="440" y="234" width="42" height="42" rx="3" fill="#fbbf24" />
        {/* Yostiqlar */}
        <rect x="234" y="310" width="76" height="44" rx="16" transform="rotate(-8 272 332)" fill="#fbbf24" />
        <rect x="332" y="320" width="72" height="40" rx="16" transform="rotate(6 368 340)" fill="#34d399" />
        <rect x="434" y="314" width="74" height="42" rx="16" transform="rotate(-5 471 335)" fill="#fb7185" />
      </svg>
    );
  }

  if (scene === 'music') {
    return (
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} role="img" aria-label="Musiqa va rivojlantirish xonasi">
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0f9ff" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#bg-${uid})`} />
        <rect y="276" width="640" height="124" fill="#e2be96" />
        {/* Pianino */}
        <rect x="86" y="128" width="168" height="148" rx="8" fill="#92400e" />
        <rect x="102" y="206" width="136" height="28" rx="3" fill="#f8fafc" />
        <rect x="116" y="206" width="9" height="16" fill="#0f172a" />
        <rect x="134" y="206" width="9" height="16" fill="#0f172a" />
        <rect x="160" y="206" width="9" height="16" fill="#0f172a" />
        <rect x="178" y="206" width="9" height="16" fill="#0f172a" />
        <rect x="196" y="206" width="9" height="16" fill="#0f172a" />
        {/* Dumaloq rangli gilam */}
        <ellipse cx="340" cy="336" rx="224" ry="44" fill="#fef08a" fillOpacity="0.7" />
        <ellipse cx="340" cy="336" rx="164" ry="30" fill="#bae6fd" fillOpacity="0.75" />
        <ellipse cx="340" cy="336" rx="104" ry="18" fill="#fecdd3" fillOpacity="0.85" />
        {/* Ksilofon */}
        <g transform="translate(154 294)">
          <rect x="0" y="10" width="164" height="36" rx="6" fill="#b45309" />
          <rect x="10" y="2" width="18" height="50" rx="4" fill="#ef4444" />
          <rect x="34" y="6" width="18" height="44" rx="4" fill="#f97316" />
          <rect x="58" y="9" width="18" height="38" rx="4" fill="#facc15" />
          <rect x="82" y="12" width="18" height="33" rx="4" fill="#22c55e" />
          <rect x="106" y="15" width="18" height="28" rx="4" fill="#38bdf8" />
          <rect x="130" y="18" width="18" height="23" rx="4" fill="#a855f7" />
        </g>
        {/* Gitara */}
        <g transform="translate(422 252) rotate(-24)">
          <rect x="-10" y="-128" width="20" height="110" rx="5" fill="#78350f" />
          <rect x="-16" y="-142" width="32" height="26" rx="5" fill="#451a03" />
          <circle cx="0" cy="24" r="46" fill="#d97706" />
          <circle cx="0" cy="-20" r="34" fill="#d97706" />
          <circle cx="0" cy="4" r="14" fill="#451a03" />
          <line x1="-5" y1="-116" x2="-5" y2="30" stroke="#fef3c7" strokeWidth="1.5" />
          <line x1="5" y1="-116" x2="5" y2="30" stroke="#fef3c7" strokeWidth="1.5" />
        </g>
        {/* Marakaslar */}
        <g transform="translate(496 332) rotate(22)">
          <rect x="-5" y="0" width="10" height="38" rx="4" fill="#b45309" />
          <ellipse cx="0" cy="-12" rx="18" ry="22" fill="#f43f5e" />
        </g>
        <g transform="translate(534 328) rotate(-18)">
          <rect x="-5" y="0" width="10" height="38" rx="4" fill="#b45309" />
          <ellipse cx="0" cy="-12" rx="18" ry="22" fill="#10b981" />
        </g>
        {/* Nota belgilari */}
        <text x="330" y="106" fontSize="48" fontWeight="900" fill="#f97316">♪</text>
        <text x="410" y="84" fontSize="56" fontWeight="900" fill="#38bdf8">♫</text>
        <text x="500" y="122" fontSize="42" fontWeight="900" fill="#ec4899">♪</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} role="img" aria-label="Quyoshcha Kids">
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fed7aa" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#bg-${uid})`} />
      <circle cx="320" cy="200" r="88" fill="#fbbf24" fillOpacity="0.35" />
      <circle cx="320" cy="200" r="56" fill="#f59e0b" />
    </svg>
  );
}

function SmartGalleryImage({ item, className = '', style = {} }) {
  const candidates = useMemo(() => buildCandidateUrls(item?.imageUrl), [item?.imageUrl]);
  const [attemptIndex, setAttemptIndex] = useState(0);

  useEffect(() => {
    setAttemptIndex(0);
  }, [item?.imageUrl]);

  const activeSrc = candidates[attemptIndex];
  const scene = resolveScene(item);

  if (activeSrc) {
    return (
      <img
        src={activeSrc}
        alt={item?.title || 'Rasm'}
        loading="lazy"
        onError={() => setAttemptIndex((prev) => prev + 1)}
        className={className}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          ...style,
        }}
      />
    );
  }

  return <RoomIllustration scene={scene} />;
}

export default function GalleryPage({ gallery = [], lang = 'uz' }) {
  const t = (translations[lang] || translations.uz).gallery || {};
  const extra = EXTRA_TEXT[lang] || EXTRA_TEXT.uz;
  const safeGallery = Array.isArray(gallery) ? gallery : [];

  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activePhotoId, setActivePhotoId] = useState(null);

  const rawCategories = useMemo(
    () => [...new Set(safeGallery.map((item) => item.category).filter(Boolean))],
    [safeGallery]
  );

  const categoryCounts = useMemo(() => {
    const counts = {};
    safeGallery.forEach((item) => {
      if (!item.category) return;
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [safeGallery]);

  useEffect(() => {
    if (
      selectedCategory !== 'ALL' &&
      !safeGallery.some((item) => item.category === selectedCategory)
    ) {
      setSelectedCategory('ALL');
    }
  }, [safeGallery, selectedCategory]);

  const filtered = useMemo(
    () =>
      selectedCategory === 'ALL'
        ? safeGallery
        : safeGallery.filter((item) => item.category === selectedCategory),
    [safeGallery, selectedCategory]
  );

  const activeIndex = useMemo(
    () => (activePhotoId ? filtered.findIndex((item) => item.id === activePhotoId) : -1),
    [filtered, activePhotoId]
  );

  const activePhoto = activeIndex >= 0 ? filtered[activeIndex] : null;

  const goPrev = () => {
    if (filtered.length < 2 || activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + filtered.length) % filtered.length;
    setActivePhotoId(filtered[prevIdx].id);
  };

  const goNext = () => {
    if (filtered.length < 2 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % filtered.length;
    setActivePhotoId(filtered[nextIdx].id);
  };

  useEffect(() => {
    if (!activePhoto) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePhotoId(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <section className="section">
      <style>{`
        .qk-gallery-card {
          transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
        }
        .qk-gallery-card:hover {
          transform: translateY(-4px);
          border-color: rgba(245, 158, 11, 0.55);
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.18);
        }
        .qk-gallery-media img,
        .qk-gallery-media svg {
          transition: transform 0.35s ease;
        }
        .qk-gallery-card:hover .qk-gallery-media img,
        .qk-gallery-card:hover .qk-gallery-media svg {
          transform: scale(1.04);
        }
      `}</style>

      <div className="container">
        <div className="section-head">
          <span className="section-pill">{t.pill || '📸 Fotogalereya'}</span>
          <h1 className="section-title">{t.title || '«Quyoshcha Kids» hayotidan lavhalar'}</h1>
          <p className="section-subtitle">
            {t.sub || 'Yorug‘ mashg‘ulot xonalari, ijodiy darslar va xavfsiz o‘yin maydonchalarimiz.'}
          </p>
        </div>

        {safeGallery.length === 0 ? (
          <div className="empty-state" style={{ maxWidth: '620px', margin: '0 auto' }}>
            <div className="empty-state-icon">📸</div>
            <div className="empty-state-title">{extra.noGalleryTitle}</div>
            <p className="empty-state-text">{extra.noGalleryText}</p>
          </div>
        ) : (
          <>
            {rawCategories.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: '10px',
                  marginBottom: '34px',
                }}
              >
                <button
                  type="button"
                  className={`btn btn-sm ${
                    selectedCategory === 'ALL' ? 'btn-primary' : 'btn-outline'
                  }`}
                  onClick={() => setSelectedCategory('ALL')}
                >
                  {t.allFilter || 'Barchasi'} ({safeGallery.length})
                </button>

                {rawCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`btn btn-sm ${
                      selectedCategory === cat ? 'btn-primary' : 'btn-outline'
                    }`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {translateCategory(cat, lang)} ({categoryCounts[cat] || 0})
                  </button>
                ))}
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="empty-state" style={{ maxWidth: '520px', margin: '0 auto' }}>
                <div className="empty-state-icon">🖼️</div>
                <div className="empty-state-title">{extra.emptyFilterText}</div>
              </div>
            ) : (
              <div className="grid-3">
                {filtered.map((item) => (
                  <article
                    key={item.id}
                    className="card-box qk-gallery-card"
                    style={{
                      padding: '14px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                    }}
                    onClick={() => setActivePhotoId(item.id)}
                  >
                    <div
                      className="qk-gallery-media"
                      style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '16 / 10',
                        borderRadius: '14px',
                        overflow: 'hidden',
                        marginBottom: '14px',
                        background: 'var(--surface-alt)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <SmartGalleryImage item={item} />
                    </div>

                    {item.category && (
                      <div style={{ marginBottom: '8px' }}>
                        <span className="section-pill" style={{ fontSize: '0.76rem', marginBottom: 0 }}>
                          {translateCategory(item.category, lang)}
                        </span>
                      </div>
                    )}

                    <h3
                      style={{
                        fontSize: '1.08rem',
                        fontWeight: 900,
                        color: 'var(--text)',
                        marginBottom: item.description ? '6px' : 0,
                      }}
                    >
                      {item.title}
                    </h3>

                    {item.description && (
                      <p
                        style={{
                          color: 'var(--text-muted)',
                          fontSize: '0.88rem',
                          lineHeight: 1.55,
                          margin: 0,
                        }}
                      >
                        {item.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {activePhoto && (
          <div className="modal-backdrop" onClick={() => setActivePhotoId(null)}>
            <div
              className="lightbox-box"
              style={{ maxWidth: '880px', width: '100%' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 10',
                  maxHeight: '68vh',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  marginBottom: '16px',
                  background: 'var(--surface-alt)',
                  border: '1px solid var(--border)',
                }}
              >
                <SmartGalleryImage
                  item={activePhoto}
                  style={{ objectFit: 'contain' }}
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={extra.prevLabel}
                      onClick={(e) => {
                        e.stopPropagation();
                        goPrev();
                      }}
                      style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        border: 'none',
                        background: 'rgba(15, 23, 42, 0.72)',
                        color: '#ffffff',
                        fontSize: '1.4rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      ‹
                    </button>

                    <button
                      type="button"
                      aria-label={extra.nextLabel}
                      onClick={(e) => {
                        e.stopPropagation();
                        goNext();
                      }}
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        border: 'none',
                        background: 'rgba(15, 23, 42, 0.72)',
                        color: '#ffffff',
                        fontSize: '1.4rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: 1, minWidth: '220px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    {activePhoto.category && (
                      <span className="section-pill" style={{ fontSize: '0.76rem', marginBottom: 0 }}>
                        {translateCategory(activePhoto.category, lang)}
                      </span>
                    )}
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      {activeIndex + 1} / {filtered.length}
                    </span>
                  </div>

                  <h3 style={{ fontWeight: 900, color: 'var(--text)', marginBottom: '4px' }}>
                    {activePhoto.title}
                  </h3>
                  {activePhoto.description && (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                      {activePhoto.description}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setActivePhotoId(null)}
                >
                  {t.closeBtn || 'Yopish'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}