import { galleryImages } from './galleryImages';

// Odamlar, guruhlar va moliyaviy yozuvlar bo'sh boshlanadi — hammasini o'zingiz kiritasiz
export const initialGroups = [];

export const initialChildren = [];

export const initialPayments = [];

export const initialExpenses = [];

export const initialWarehouse = [];

export const initialActivities = [];

export const initialStaff = [];

export const initialLeads = [];

// Galereya rasmlari src/data/galleryImages.js faylidan olinadi
export const initialGallery = galleryImages;

// Taxminiy haftalik menyu (Dushanba - Shanba) — Admin paneldan o'zgartirishingiz mumkin
export const initialMenu = [
  {
    id: 'menu-mon',
    day: 'Dushanba',
    breakfast: 'Sutli guruch bo‘tqa, saryog‘li non, iliq choy',
    snack1: 'Olma va banan bo‘laklari',
    lunch: 'Tovuq sho‘rva, grechka va go‘shtli kotlet, sabzi salati, kompot',
    snack2: 'Tvorogli pishiriq va kefir',
  },
  {
    id: 'menu-tue',
    day: 'Seshanba',
    breakfast: 'Suli (gerskules) bo‘tqasi, pishloqli buterbrod, kakao',
    snack1: 'Nok va pechenye',
    lunch: 'Mastava, makaron va qiymali podliva, bodring-pomidor salati, sharbat',
    snack2: 'Qovoqli somsa va choy',
  },
  {
    id: 'menu-wed',
    day: 'Chorshanba',
    breakfast: 'Manniy bo‘tqa, murabboli non, sutli choy',
    snack1: 'Apelsin yoki mandarin',
    lunch: 'Sabzavotli borsh, kartoshka pyuresi va teftel, karam salati, kompot',
    snack2: 'Blinchik va smetana',
  },
  {
    id: 'menu-thu',
    day: 'Payshanba',
    breakfast: 'Grechka bo‘tqasi (sutli), tuxumli omlet, choy',
    snack1: 'Yogurt va olma',
    lunch: 'Moshxo‘rda, palov (yumshoq sabzili), achichuk salati, iliq choy',
    snack2: 'Sutli bulochka va qatiq',
  },
  {
    id: 'menu-fri',
    day: 'Juma',
    breakfast: 'Bug‘doy yormasi bo‘tqasi, saryog‘ va asal, choy',
    snack1: 'Banan va quruq meva sharbati',
    lunch: 'Lag‘mon sho‘rva, guruch va baliq kotleti, lavlagi salati, kompot',
    snack2: 'Keks va sut',
  },
  {
    id: 'menu-sat',
    day: 'Shanba',
    breakfast: 'Qovoqli shirguruch, pishloq, limonli choy',
    snack1: 'Mavsumiy mevalar',
    lunch: 'Vermishel sho‘rva, dimlama, ko‘katli salat, na’matak damlamasi',
    snack2: 'Pishiriq va kefir',
  },
];

// Xususiy bog'cha uchun ustoz va xodimlarning taxminiy oylik maoshlari (so'mda)
export const estimatedSalaries = [
  {
    id: 'sal-lead',
    role: 'Katta tarbiyachi',
    min: 4000000,
    max: 5500000,
    suggested: 4500000,
    note: 'Guruhlar nazorati va dastur',
  },
  {
    id: 'sal-teacher',
    role: 'Tarbiyachi',
    min: 3000000,
    max: 4200000,
    suggested: 3500000,
    note: 'Asosiy guruh tarbiyachisi',
  },
  {
    id: 'sal-assistant',
    role: 'Enaga (yordamchi)',
    min: 2000000,
    max: 2800000,
    suggested: 2300000,
    note: 'Guruh parvarishi va tartib',
  },
  {
    id: 'sal-english',
    role: 'Ingliz tili o‘qituvchisi',
    min: 3500000,
    max: 5000000,
    suggested: 4000000,
    note: 'Til mashg‘ulotlari',
  },
  {
    id: 'sal-logoped',
    role: 'Logoped / Psixolog',
    min: 3500000,
    max: 5500000,
    suggested: 4200000,
    note: 'Nutq va rivojlantirish',
  },
  {
    id: 'sal-music',
    role: 'Musiqa va sport ustoz',
    min: 2800000,
    max: 4000000,
    suggested: 3200000,
    note: 'Musiqa, raqs va badantarbiya',
  },
  {
    id: 'sal-cook',
    role: 'Oshpaz',
    min: 2600000,
    max: 3800000,
    suggested: 3000000,
    note: 'Kunlik ovqat tayyorlash',
  },
  {
    id: 'sal-nurse',
    role: 'Hamshira',
    min: 2400000,
    max: 3500000,
    suggested: 2800000,
    note: 'Ertalabki ko‘rik va gigiyena',
  },
  {
    id: 'sal-guard',
    role: 'Qorovul / Xo‘jalik xodimi',
    min: 1800000,
    max: 2500000,
    suggested: 2100000,
    note: 'Xavfsizlik va tozalik',
  },
];