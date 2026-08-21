export const business = {
  name: 'Ku-DoKu',
  fullName: 'Ku-DoKu di Rosario Giavatto',
  owner: 'Rosario Giavatto',
  tagline: 'Shiatsu & Massoterapia',
  address: 'Calata Silvio Galoppini, San Vincenzo (LI), 57027',
  city: 'San Vincenzo',
  phone: '+39 339 379 7098',
  phoneHref: 'tel:+393393797098',
  instagram: 'https://www.instagram.com/rosariogiavatto/',
  instagramHandle: '@rosariogiavatto',
  facebook: 'https://www.facebook.com/p/Kudoku-di-Rosario-Giavatto-61572784660804/',
  rating: '5.0',
  reviewCount: '3 recensioni verificate',
};

export const hours = [
  { day: 'Lunedì', slots: ['08:00 – 13:00', '19:00 – 22:00'] },
  { day: 'Martedì', slots: ['19:00 – 22:00'] },
  { day: 'Mercoledì', slots: ['08:00 – 22:00'] },
  { day: 'Giovedì', slots: ['08:00 – 13:00', '19:00 – 22:00'] },
  { day: 'Venerdì', slots: ['19:00 – 22:00'] },
  { day: 'Sabato', slots: ['08:00 – 12:00'] },
  { day: 'Domenica', slots: ['Chiuso'] },
];

export interface Treatment {
  slug: string;
  name: string;
  origin: string;
  duration: string;
  description: string;
  benefits: string[];
  icon: 'hand' | 'footprints' | 'layers' | 'waves' | 'activity' | 'circle-dot';
}

export const treatments: Treatment[] = [
  {
    slug: 'shiatsu',
    name: 'Shiatsu',
    origin: 'Tradizione Giapponese',
    duration: '45 – 60 min',
    description:
      'Pressione digitale ritmica esercitata lungo i meridiani energetici del corpo, eseguita a corpo vestito su futon o lettino. È il trattamento cardine di Ku-DoKu, praticato secondo i principi della medicina tradizionale orientale.',
    benefits: [
      'Riequilibra il flusso energetico',
      'Allenta le tensioni muscolari profonde',
      'Favorisce un rilassamento duraturo',
    ],
    icon: 'hand',
  },
  {
    slug: 'riflessologia-orientale',
    name: 'Riflessologia Plantare Orientale',
    origin: 'Massaggi Orientali',
    duration: '30 – 45 min',
    description:
      'Manualità mirate sulla pianta del piede, dove ogni punto corrisponde a un organo o distretto corporeo. Una pratica antica che stimola la circolazione e restituisce leggerezza a tutto l\u2019organismo.',
    benefits: [
      'Migliora la circolazione periferica',
      'Riduce lo stress accumulato',
      'Dona una sensazione immediata di leggerezza',
    ],
    icon: 'footprints',
  },
  {
    slug: 'massaggio-terapeutico',
    name: 'Massaggio Terapeutico',
    origin: 'Massoterapia',
    duration: '50 – 60 min',
    description:
      'Manovre profonde e mirate su collo, schiena e spalle, pensate per chi convive con tensioni croniche o posture scorrette. Il trattamento più richiesto del centro, apprezzato per competenza e precisione.',
    benefits: [
      'Scioglie le contratture muscolari',
      'Migliora la mobilità articolare',
      'Allevia il dolore cronico da postura',
    ],
    icon: 'activity',
  },
  {
    slug: 'integrazione-fasciale',
    name: 'Integrazione Fasciale',
    origin: 'Tecnica Manuale',
    duration: '45 – 60 min',
    description:
      'Lavoro manuale sul tessuto connettivale per restituire scorrevolezza tra i piani muscolari. Rosario Giavatto è Operatore in Integrazione Fasciale, competenza che affianca costantemente allo Shiatsu.',
    benefits: [
      'Ripristina l\u2019elasticità dei tessuti',
      'Migliora la postura generale',
      'Riduce le aderenze muscolari',
    ],
    icon: 'layers',
  },
  {
    slug: 'massaggio-decontratturante',
    name: 'Massaggio Decontratturante',
    origin: 'Massaggi Classici',
    duration: '45 – 50 min',
    description:
      'Trattamento classico ad azione profonda, indicato per sciogliere i noduli muscolari e ritrovare mobilità dopo giornate di forte carico fisico o stress prolungato.',
    benefits: [
      'Scioglie i noduli muscolari',
      'Aumenta l\u2019ossigenazione dei tessuti',
      'Restituisce energia e vitalità',
    ],
    icon: 'waves',
  },
  {
    slug: 'gambe-toniche-leggere',
    name: 'Trattamento Gambe Toniche e Leggere',
    origin: 'Trattamento Corpo',
    duration: '30 – 45 min',
    description:
      'Manualità drenanti e toniche pensate per chi soffre di gambe pesanti o ritenzione, con particolare beneficio nei mesi più caldi sulla costa livornese.',
    benefits: [
      'Favorisce il drenaggio linfatico',
      'Alleggerisce la sensazione di pesantezza',
      'Tonifica in profondità',
    ],
    icon: 'circle-dot',
  },
];

export const featuredSlugs = ['shiatsu', 'riflessologia-orientale', 'massaggio-terapeutico'];
