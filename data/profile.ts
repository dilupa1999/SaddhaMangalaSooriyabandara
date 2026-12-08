export type Language = "en" | "si";

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface VentureItem {
  id: string;
  name: string;
  founded: string;
  role: string;
  description: string;
  tag: string;
}

export const PROFILE = {
  name: "Saddha Mangala Sooriyabandara",
  firstParts: "SADDHA MANGALA",
  lastPart: "SOORIYABANDARA",
  sinhalaName: "සද්ධා මංගල සුරියබණ්ඩාර",
  heroLabel: "JOURNALIST · STORYTELLER · SCREENWRITER",
  tagline: "Telling Sri Lanka's stories since 1994.",
  sinhalaTagline: "1994 සිට ශ්‍රී ලංකාවේ කතන්දර කියන හඬ.",
  shortBio:
    'Sri Lankan journalist and media personality, best known for the television programs "Angili Salakuna" and "Always Breakdown", and as the screenwriter behind hit serials such as "Haara Kotiya" and "Nadagamkarayo".',
  born: "19 June 1968, Watapuluwa, Kandy, Sri Lanka",
  education: "St. Anthony's College, Kandy",
  yearsActive: "1994 – present",
  /**
   * Preserves the uploaded hero portrait image at /images/hero-portrait.webp.
   * Owner may also drop a replacement photo at /images/saddha-portrait.jpg and update this path.
   */
  heroPortraitImage: "/images/hero-portrait.webp",
  roles: [
    "Journalist",
    "Media Director",
    "TV Presenter",
    "Scriptwriter",
    "Producer",
    "Lyricist",
    "Actor",
  ],
  marqueeItems: [
    "HAARA KOTIYA",
    "NADAGAMKARAYO",
    "ANGILI SALAKUNA",
    "KALU ARALIYA",
    "AGNI PIYAPATH",
    "AMUTHU RASIKAYA",
    "KOTIPATHIYO",
  ],
  aboutParagraphs: [
    "Born in Watapuluwa near Kandy as the second of four siblings, he grew up in a deeply artistic household. His father, Lionel Sooriyabandara, was a music teacher and sitarist, while his mother, Sulochana Gamage, also studied music—an environment that drew him toward creative expression early on.",
    "Entering St. Anthony's College, Kandy in 1980, he distinguished himself across stage drama, acting, art, singing, oratory, debating, and writing, while also representing his school at the national level in the 110m hurdles.",
    'Following his A/Levels during the turbulent 1987–89 period, he trained briefly in nursing at Katugastota Hospital in 1989 before joining the Alcohol and Drug Information Center (ADIC), where he founded "LIFE – Drug Prevention Movement" in Kandy and served as Project Director at a young age.',
    "He later earned Diplomas in Journalism from both the University of Colombo and the University of Sri Jayewardenepura, launching his television and media career in 1994.",
  ],
  personalNote:
    'Married to media professional Chethani Sooriyabandara—co-founder of IMPAS and founder of Studio LK. Their son, Induwara, is a young music composer who scored the teledrama "Agni Piyapath" at age 19.',
  siteMotto: "Every story begins with a fingerprint.",
  siteMottoSinhala: "සෑම කතාවක්ම ඇඟිලි සලකුණකින් ආරම්භ වේ.",
} as const;

export const STATS: StatItem[] = [
  {
    id: "years",
    value: 30,
    suffix: "+",
    label: "YEARS IN MEDIA",
    sublabel: "1994–present",
  },
  {
    id: "teledramas",
    value: 25,
    suffix: "+",
    label: "TELEDRAMAS WRITTEN",
    sublabel: "Television serials",
  },
  {
    id: "episodes",
    value: 400,
    suffix: "+",
    label: 'EPISODES OF "NADAGAMKARAYO"',
    sublabel: "YouTube trending phenomenon",
  },
  {
    id: "films",
    value: 2,
    suffix: "",
    label: "FILM SCRIPTS",
    sublabel: "Ashawari, Sihinabhisheka",
  },
];

export const VENTURES: VentureItem[] = [
  {
    id: "impas",
    name: "Institute of Media and Performing Arts (IMPAS)",
    founded: "Co-founded 2003",
    role: "Course Director",
    description:
      "Co-founded with Chethani Sooriyabandara to train emerging Sri Lankan journalists, television announcers, and dramatic actors.",
    tag: "EDUCATION & TRAINING",
  },
  {
    id: "fingerprint",
    name: "Fingerprint Media Solutions",
    founded: "Established 2003",
    role: "Founder & Media Director",
    description:
      "Independent television production house crafting commercial programs, investigative features, and broadcast advertisements.",
    tag: "PRODUCTION HOUSE",
  },
  {
    id: "maathra",
    name: "Maathra Productions",
    founded: "Founded 2016",
    role: "Co-Founder & Producer",
    description:
      "Founded alongside Chamara Samarawickrema as the creative studio producing his acclaimed prime-time teledramas.",
    tag: "TELEDRAMA STUDIO",
  },
];

export const TRANSLATIONS: Record<
  Language,
  {
    aboutTitle: string;
    aboutHighlight: string;
    timelineTitle: string;
    timelineHighlight: string;
    worksTitle: string;
    worksHighlight: string;
    spotlightsTitle: string;
    spotlightsHighlight: string;
    programsTitle: string;
    programsHighlight: string;
    songsTitle: string;
    songsHighlight: string;
    awardsTitle: string;
    awardsHighlight: string;
    venturesTitle: string;
    venturesHighlight: string;
    contactTitle: string;
    contactHighlight: string;
    tagline: string;
    motto: string;
  }
> = {
  en: {
    aboutTitle: "ABOUT",
    aboutHighlight: "THE STORY",
    timelineTitle: "CAREER",
    timelineHighlight: "TIMELINE",
    worksTitle: "TELEDRAMA",
    worksHighlight: "WORKS",
    spotlightsTitle: "FEATURED",
    spotlightsHighlight: "SPOTLIGHTS",
    programsTitle: "PROGRAMS",
    programsHighlight: "& FILMS",
    songsTitle: "LYRICS",
    songsHighlight: "& THEMES",
    awardsTitle: "AWARDS",
    awardsHighlight: "& HONORS",
    venturesTitle: "VENTURES",
    venturesHighlight: "& FAMILY",
    contactTitle: "GET IN",
    contactHighlight: "TOUCH",
    tagline: PROFILE.tagline,
    motto: PROFILE.siteMotto,
  },
  si: {
    aboutTitle: "ජීවන",
    aboutHighlight: "තොරතුරු",
    timelineTitle: "වෘත්තීය",
    timelineHighlight: "ගමන් මග",
    worksTitle: "ටෙලිනාට්‍ය",
    worksHighlight: "නිර්මාණ",
    spotlightsTitle: "විශේෂිත",
    spotlightsHighlight: "නිර්මාණ",
    programsTitle: "වැඩසටහන්",
    programsHighlight: "සහ චිත්‍රපට",
    songsTitle: "ගීත",
    songsHighlight: "රචනා",
    awardsTitle: "සම්මාන",
    awardsHighlight: "සහ නිර්දේශ",
    venturesTitle: "ආයතන",
    venturesHighlight: "සහ පවුල",
    contactTitle: "සම්බන්ධ",
    contactHighlight: "වන්න",
    tagline: PROFILE.sinhalaTagline,
    motto: PROFILE.siteMottoSinhala,
  },
};
