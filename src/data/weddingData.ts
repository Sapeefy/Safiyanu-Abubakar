export interface PortraitItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'white-nikkah' | 'saffron-gold' | 'heritage-ivory' | 'close-up';
  categoryLabel: string;
  featured?: boolean;
  objectPosition?: string;
}

export interface DuaTemplate {
  id: string;
  label: string;
  arabic?: string;
  text: string;
}

export const COUPLE_INFO = {
  groom: 'Safiyanu',
  groomFullName: 'Safiyanu Abubakar',
  groomNickname: 'Sapeefy',
  bride: 'Salima',
  brideFullName: 'Salima Saleh Arin',
  nikkahDateDisplay: 'January 2nd, 2027',
  nikkahIsoDate: '2027-01-02T10:00:00+01:00',
  headline: 'To the Woman I Want to Spend Forever With, My Salima.',
  epigraph:
    'I am not preparing to marry you just because I love you. I am preparing to marry you because I want to spend my life proving that my love is genuine.',
};

export const LOVE_STORY = {
  title: 'The Love Story of Safiyanu & Salima',
  subtitle: 'Two Hearts, One Destiny — A Love Written by Allah',
  epigraph:
    'Their love was not a perfect journey, but it was a beautiful story of patience, sacrifice, struggles, prayers, and two hearts determined to find their way to each other.',
  chapters: [
    {
      number: 'Chapter 1',
      title: 'When Two Hearts Found Each Other',
      paragraphs: [
        'Every beautiful love story has a beginning, but some love stories are different. They are not simply about two people falling in love. They are about two souls finding peace in each other despite the challenges life places before them.',
        'This is the love story of Safiyanu Abubakar (Sapeefy) and Salima Saleh Arin.',
        "When Safiyanu came into Salima's life, neither of them could fully imagine what the future had prepared for them. What began as a connection gradually became something deeper, something neither distance, misunderstandings, nor difficult moments could easily erase.",
        'Safiyanu saw something special in Salima. Beyond her beauty, he admired her personality, her heart, and the peace he felt whenever he thought about her.',
      ],
    },
  ],
};

export const LOVE_LETTER_PARAGRAPHS: string[] = [
  'My love, sometimes I sit quietly and think about how Allah brings people into our lives, and I cannot help but feel grateful that our paths crossed. Of all the people in this world, somehow, I found you, and my heart found a reason to believe in a beautiful future with someone.',
  'Salima, I want you to understand something: I am not choosing you simply because I am in love with you today. I am choosing you because I want to love you tomorrow, next year, ten years from now, and for as long as Allah grants us life.',
  'I want to experience life with you. I want to see you happy, watch you achieve your dreams, support your ambitions, and celebrate every little victory with you. I want to be there when things are easy and, more importantly, when life tests our patience.',
  'I want to know every version of you: the happy you, the emotional you, the stubborn you, the playful you, the tired you, and even the days when you don’t feel like talking. I want you to know that you don’t have to pretend to be perfect around me. You can be yourself, because I want to love the real you.',
  'I imagine the beautiful little things about our future: waking up beside you, checking on you during the day, sharing meals, making plans, laughing over silly things, discussing our businesses, praying together, and going to bed knowing we have each other.',
  'I want us to become that couple who don’t allow outsiders to destroy what we are building. A couple who communicate instead of assuming, forgive instead of keeping records of mistakes, and hold each other closer when misunderstandings arise.',
  'And when Allah blesses us with children, I want us to raise them in a home filled with Islamic values, discipline, kindness, affection, and respect. I want our children to grow up seeing love in the way their father treats their mother.',
  'My beautiful Salima, I may not always have the perfect words, and I know I will sometimes make mistakes, but please never mistake my imperfections for a lack of love. I am willing to learn how to love you better every day.',
  'I want to be your husband, not just in name, but in responsibility, friendship, leadership, protection, and companionship. I want to be the person you can confidently turn to without feeling that you are a burden.',
  'You are my choice, not because I have no other options, but because my heart has found someone worth committing to.',
];

export const LOVE_LETTER_PULL_QUOTE =
  'I don’t just want a beautiful wedding with you; I want a beautiful marriage after the wedding. I don’t just want to hold your hands on our Nikkah day; I want to keep holding them through every season of our lives.';

export const LOVE_LETTER_CLOSING: string[] = [
  'May Allah bless our journey towards January 2nd, 2027, make our Nikkah easy, put endless Barakah in our union, and make our marriage a source of Sakinah, Mawaddah and Rahmah.',
  'If there is one thing I want you to remember tonight, it is this:',
  'I am not preparing to marry you just because I love you. I am preparing to marry you because I want to spend my life proving that my love is genuine.',
  'I love you, my wife-to-be. My Salima. My answered prayer. My forever person.',
];

export const PORTRAIT_GALLERY: PortraitItem[] = [
  {
    id: 'portrait-01',
    src: '/assets/aistudio/53272887-6832-45F0-8A27-C5C4464CD917_e51617d1.PNG',
    title: 'Beneath the Golden Arch',
    caption: 'Face to face in white Nikkah lace and Agbada, smiling into forever.',
    category: 'white-nikkah',
    categoryLabel: 'White Nikkah',
    featured: true,
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'portrait-02',
    src: '/assets/aistudio/9EB3C774-B523-40F3-994B-E29187488E7A_7fe23b8a.PNG',
    title: 'Quiet Glance',
    caption: 'Warm conversation and shared laughter in saffron Ankara and tailored cream.',
    category: 'saffron-gold',
    categoryLabel: 'Saffron & Gold',
    objectPosition: 'object-[50%_28%]',
  },
  {
    id: 'portrait-03',
    src: '/assets/aistudio/AB8F203D-4C1A-4595-89A7-F6DE130CF8E3_bab635dd.PNG',
    title: 'Hand in Hand',
    caption: 'Champagne Agbada and indigo-gold prints with white lace drape.',
    category: 'heritage-ivory',
    categoryLabel: 'Heritage Ivory',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'portrait-04',
    src: '/assets/aistudio/IMG_3964_bc9aa43f.JPG',
    title: 'Her Radiant Smile',
    caption: 'Framed through Safiyanu’s shoulder—an intimate portrait of Salima.',
    category: 'close-up',
    categoryLabel: 'Close-Up Moments',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'portrait-05',
    src: '/assets/aistudio/IMG_3963_72cf572c.JPG',
    title: 'His Quiet Assurance',
    caption: 'Safiyanu in maroon Zanna Bukar cap with Salima smiling softly behind.',
    category: 'close-up',
    categoryLabel: 'Close-Up Moments',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'portrait-06',
    src: '/assets/aistudio/5EE2B790-79B8-418C-98BE-9AB8C0334F5C_d65caa6c.PNG',
    title: 'Joyful Candour',
    caption: 'Unfiltered happiness by candlelight in white Nikkah attire.',
    category: 'white-nikkah',
    categoryLabel: 'White Nikkah',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'portrait-07',
    src: '/assets/aistudio/9135726B-840B-4B86-AA9A-C241B3CE893B_e560248a.PNG',
    title: 'Regal Poise',
    caption: 'White embroidered Agbada paired with Salima’s beaded saffron ensemble.',
    category: 'saffron-gold',
    categoryLabel: 'Saffron & Gold',
    objectPosition: 'object-[50%_15%]',
  },
  {
    id: 'portrait-08',
    src: '/assets/aistudio/D4B2DEDB-002A-4722-A916-19932ABD4DDB_c8d279d1.PNG',
    title: 'Grace in Saffron',
    caption: 'Salima in sunburst-beaded Ankara and flowing sheer amber veil.',
    category: 'saffron-gold',
    categoryLabel: 'Saffron & Gold',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'portrait-09',
    src: '/assets/aistudio/150E3ACF-A7C8-4E22-8B4F-1AD8E50B0482_b8ebfa4c.PNG',
    title: 'Side by Side',
    caption: 'Pure white lace and silver accents beneath warm brass sconces.',
    category: 'white-nikkah',
    categoryLabel: 'White Nikkah',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'portrait-10',
    src: '/assets/aistudio/72E2B137-F045-4056-A9E7-4D29765CB11E_22260f36.PNG',
    title: 'Poised Together',
    caption: 'Seated beneath white blossoms in contemporary studio attire.',
    category: 'saffron-gold',
    categoryLabel: 'Saffron & Gold',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'portrait-11',
    src: '/assets/aistudio/827E3770-2519-4A00-A922-DA0E5EE69384_7a36797a.PNG',
    title: 'Nikkah Serenity',
    caption: 'Henna-adorned hands, ivory lace, and quiet confidence.',
    category: 'white-nikkah',
    categoryLabel: 'White Nikkah',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'portrait-12',
    src: '/assets/aistudio/4AB6BDD5-EA76-46EF-9327-FEC4FED8BB26_43184723.PNG',
    title: 'Emerald & Ivory',
    caption: 'Gazing warmly at his bride beside cascading white blooms.',
    category: 'white-nikkah',
    categoryLabel: 'White Nikkah',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'portrait-13',
    src: '/assets/aistudio/4F87A61C-3206-446C-954B-F294FD0CA471_15d5a950.PNG',
    title: 'Lantern Glow',
    caption: 'Soft drapery and warm lantern light celebrating the road to 2027.',
    category: 'white-nikkah',
    categoryLabel: 'White Nikkah',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'portrait-14',
    src: '/assets/aistudio/DC4645A2-CD16-4321-9AD9-9A36BEE72AE3_5178e3a1.PNG',
    title: 'Answered Prayer',
    caption: 'Standing together in gratitude before the golden floral ring.',
    category: 'white-nikkah',
    categoryLabel: 'White Nikkah',
    objectPosition: 'object-[50%_18%]',
  },
];

export const DUA_TEMPLATES: DuaTemplate[] = [
  {
    id: 'barakallah',
    label: 'Barakallahu Lakuma',
    arabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    text: 'Barakallahu lakuma wa baraka ‘alaykuma wa jama‘a baynakuma fi khayr. May Allah bless you both, shower His blessings upon you, and unite you together in goodness.',
  },
  {
    id: 'sakinah',
    label: 'Sakinah & Mawaddah',
    text: 'May Allah fill your home with Sakinah (tranquility), Mawaddah (affection), and Rahmah (mercy), and grant you a lifetime of patience, laughter, and righteous offspring. Ameen.',
  },
  {
    id: 'qurrata-ayun',
    label: 'Comfort of the Eyes',
    arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ',
    text: 'Rabbana hab lana min azwajina wa dhurriyyatina qurrata a‘yun. May Allah make Safiyanu and Salima the coolness and comfort of each other’s eyes in this world and the next.',
  },
];
