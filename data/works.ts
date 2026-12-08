export type WorkRole = "Scriptwriter" | "Producer" | "Actor" | "Director";
export type DecadeGroup = "2000s" | "2010s" | "2020s+";

export interface TeledramaWork {
  id: string;
  year: number | null;
  yearLabel: string;
  decade: DecadeGroup;
  title: string;
  channel: string;
  roles: WorkRole[];
  roleLabel: string;
  director?: string;
  featured?: boolean;
  posterImage: string;
}

export interface SpotlightItem {
  id: string;
  year: string;
  title: string;
  channel: string;
  summary: string;
  highlights: string[];
  sequelNote: string;
  image: string;
}

export interface TvProgramItem {
  id: string;
  title: string;
  network?: string;
  genre: string;
  schedule?: string;
}

export interface FilmItem {
  id: string;
  title: string;
  role: string;
  year?: string;
  director?: string;
}

export interface GallerySlot {
  id: string;
  slotFile: string;
  title: string;
  caption: string;
  fallbackVisual: string;
}

export const TELEDRAMAS: TeledramaWork[] = [
  {
    id: "amara-bawana",
    year: 2001,
    yearLabel: "2001",
    decade: "2000s",
    title: "Amara Bawana",
    channel: "Sirasa TV",
    roles: ["Director", "Scriptwriter"],
    roleLabel: "Director, Scriptwriter",
    posterImage: "/images/posters/amara-bawana.webp",
  },
  {
    id: "sorakama",
    year: 2005,
    yearLabel: "2005",
    decade: "2000s",
    title: "Sorakama",
    channel: "Rupavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    director: "Dir. Santhusa Liyanage",
    posterImage: "/images/posters/sorakama.webp",
  },
  {
    id: "lembert-somapala",
    year: 2005,
    yearLabel: "2005",
    decade: "2000s",
    title: "Lembert & Somapala",
    channel: "Rupavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    director: "Dir. Namal Sooriyabandara",
    posterImage: "/images/posters/lembert-somapala.webp",
  },
  {
    id: "sudu-gindara",
    year: 2010,
    yearLabel: "2010",
    decade: "2010s",
    title: "Sudu Gindara",
    channel: "ITN",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    director: "Dir. Rihan Raveendra",
    posterImage: "/images/posters/sudu-gindara.webp",
  },
  {
    id: "kalu-araliya",
    year: 2012,
    yearLabel: "2012",
    decade: "2010s",
    title: "Kalu Araliya",
    channel: "Swarnavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    director: "Dir. Jayaprakash Sivagurunathan",
    posterImage: "/images/posters/kalu-araliya.webp",
  },
  {
    id: "anguru-siththam",
    year: 2013,
    yearLabel: "2013",
    decade: "2010s",
    title: "Anguru Siththam",
    channel: "Swarnavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    director: "Dir. Jayaprakash Sivagurunathan",
    posterImage: "/images/posters/anguru-siththam.webp",
  },
  {
    id: "monara-kadadhasi",
    year: 2014,
    yearLabel: "2014",
    decade: "2010s",
    title: "Monara Kadadhasi",
    channel: "Swarnavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    director: "Dir. Christy Shelton Fernando",
    posterImage: "/images/posters/monara-kadadhasi.webp",
  },
  {
    id: "hansa-pihatu",
    year: 2015,
    yearLabel: "2015",
    decade: "2010s",
    title: "Hansa Pihatu",
    channel: "Swarnavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    director: "Dir. Jayaprakash Sivagurunathan",
    posterImage: "/images/posters/hansa-pihatu.webp",
  },
  {
    id: "kalu-kurulla",
    year: 2016,
    yearLabel: "2016",
    decade: "2010s",
    title: "Kalu Kurulla",
    channel: "ITN",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Jayaprakash Sivagurunathan",
    posterImage: "/images/posters/kalu-kurulla.webp",
  },
  {
    id: "sura-duthiyo",
    year: 2016,
    yearLabel: "2016",
    decade: "2010s",
    title: "Sura Duthiyo",
    channel: "Hiru TV",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Jayaprakash Sivagurunathan",
    posterImage: "/images/posters/sura-duthiyo.webp",
  },
  {
    id: "haara-kotiya",
    year: 2017,
    yearLabel: "2017",
    decade: "2010s",
    title: "Haara Kotiya",
    channel: "Swarnavahini",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Jayaprakash Sivagurunathan",
    featured: true,
    posterImage: "/images/posters/haara-kotiya.webp",
  },
  {
    id: "kotipathiyo",
    year: 2018,
    yearLabel: "2018",
    decade: "2010s",
    title: "Kotipathiyo",
    channel: "Swarnavahini",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Jayaprakash Sivagurunathan",
    posterImage: "/images/posters/kotipathiyo.webp",
  },
  {
    id: "sillara-samanallu",
    year: 2018,
    yearLabel: "2018",
    decade: "2010s",
    title: "Sillara Samanallu",
    channel: "Swarnavahini",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Sanjaya Nirmal",
    posterImage: "/images/posters/sillara-samanallu.webp",
  },
  {
    id: "rajayogaya",
    year: 2018,
    yearLabel: "2018",
    decade: "2010s",
    title: "Rajayogaya",
    channel: "ITN",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Jayaprakash Sivagurunathan",
    posterImage: "/images/posters/rajayogaya.webp",
  },
  {
    id: "aganthukaya",
    year: 2018,
    yearLabel: "2018",
    decade: "2010s",
    title: "Aganthukaya",
    channel: "Swarnavahini",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Christy Shelton Fernando",
    posterImage: "/images/posters/aganthukaya.webp",
  },
  {
    id: "dadayam-bambaru",
    year: 2019,
    yearLabel: "2019",
    decade: "2010s",
    title: "Dadayam Bambaru",
    channel: "Swarnavahini",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Sanjaya Nirmal",
    posterImage: "/images/posters/dadayam-bambaru.webp",
  },
  {
    id: "amuthu-rasikaya",
    year: 2019,
    yearLabel: "2019",
    decade: "2010s",
    title: "Amuthu Rasikaya",
    channel: "Rupavahini",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Jayaprakash Sivagurunathan",
    posterImage: "/images/posters/amuthu-rasikaya.webp",
  },
  {
    id: "agni-piyapath",
    year: 2020,
    yearLabel: "2020",
    decade: "2020s+",
    title: "Agni Piyapath",
    channel: "Swarnavahini",
    roles: ["Scriptwriter", "Producer", "Actor"],
    roleLabel: 'Scriptwriter, Producer, Actor ("Raajan")',
    director: "Dir. Jayaprakash Sivagurunathan",
    posterImage: "/images/posters/agni-piyapath.webp",
  },
  {
    id: "nadagamkarayo",
    year: 2021,
    yearLabel: "2021",
    decade: "2020s+",
    title: "Nadagamkarayo",
    channel: "Swarnavahini",
    roles: ["Scriptwriter", "Producer"],
    roleLabel: "Scriptwriter, Producer",
    director: "Dir. Jayaprakash Sivagurunathan",
    featured: true,
    posterImage: "/images/posters/nadagamkarayo.webp",
  },
  {
    id: "paara-dige",
    year: 2021,
    yearLabel: "2021",
    decade: "2020s+",
    title: "Paara Dige",
    channel: "Swarnavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    posterImage: "/images/posters/paara-dige.webp",
  },
  {
    id: "paara-vasaa-aetha",
    year: 2022,
    yearLabel: "2022",
    decade: "2020s+",
    title: "Paara Vasaa Aetha",
    channel: "Swarnavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    posterImage: "/images/posters/paara-vasaa-aetha.webp",
  },
  {
    id: "kolam-kuttama",
    year: 2022,
    yearLabel: "2022",
    decade: "2020s+",
    title: "Kolam Kuttama",
    channel: "Swarnavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    posterImage: "/images/posters/kolam-kuttama.webp",
  },
  {
    id: "salli-pokuru",
    year: 2023,
    yearLabel: "2023",
    decade: "2020s+",
    title: "Salli Pokuru",
    channel: "Swarnavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    posterImage: "/images/posters/salli-pokuru.webp",
  },
  {
    id: "circuskarayo",
    year: 2023,
    yearLabel: "2023",
    decade: "2020s+",
    title: "Circuskarayo",
    channel: "Sirasa TV",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    posterImage: "/images/posters/circuskarayo.webp",
  },
  {
    id: "pirimi-lamai",
    year: 2024,
    yearLabel: "2024",
    decade: "2020s+",
    title: "Pirimi Lamai",
    channel: "Swarnavahini",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    posterImage: "/images/posters/pirimi-lamai.webp",
  },
  {
    id: "malwara-mal",
    year: null,
    yearLabel: "Upcoming",
    decade: "2020s+",
    title: "Malwara Mal",
    channel: "Upcoming Broadcast",
    roles: ["Scriptwriter"],
    roleLabel: "Scriptwriter",
    director: "Dir. Iresh Lokubandara",
    posterImage: "/images/posters/malwara-mal.webp",
  },
];

export const SPOTLIGHTS: SpotlightItem[] = [
  {
    id: "spotlight-haara-kotiya",
    year: "2017",
    title: "HAARA KOTIYA",
    channel: "Swarnavahini",
    summary:
      "A landmark Sri Lankan prime-time serial written and produced under Maathra Productions with director Jayaprakash Sivagurunathan.",
    highlights: [
      "Nominated for Sumathi and Raigam Tele'es in many categories",
      "Theme song won the 2019 Special Jury Award",
    ],
    sequelNote: "Followed by the 2018 sequel series Kotipathiyo.",
    image: "/images/studio-lights.webp",
  },
  {
    id: "spotlight-nadagamkarayo",
    year: "2021",
    title: "NADAGAMKARAYO",
    channel: "Swarnavahini",
    summary:
      "A cultural television phenomenon spanning over 400 episodes, uniting broadcast audiences and digital viewers across Sri Lanka.",
    highlights: [
      "400+ episodes written and produced",
      "Every episode trended on YouTube with over 1 million views",
    ],
    sequelNote: 'Followed by the 2022 spin-off serial "Kolam Kuttama".',
    image: "/images/film-strip.webp",
  },
];

export const TV_PROGRAMS: TvProgramItem[] = [
  {
    id: "angili-salakuna",
    title: "Angili Salakuna",
    network: "Rupavahini",
    genre: "Crime Investigation",
    schedule: "Tuesdays 9.30 pm",
  },
  {
    id: "always-breakdown",
    title: "Always Breakdown",
    network: "TNL",
    genre: "Political Satire Puppet Show",
  },
  {
    id: "uththamachara",
    title: "Uththamachara",
    network: "Rupavahini",
    genre: "Documentary Programme",
  },
  {
    id: "tele-kolama",
    title: "Tele Kolama",
    network: "Rupavahini",
    genre: "Television Magazine",
  },
  {
    id: "janamandali",
    title: "Janamandali",
    network: "Rupavahini",
    genre: "Political Discussion",
  },
  {
    id: "eththa-netta",
    title: "Eththa Netta",
    network: "Rupavahini",
    genre: "Current Affairs",
  },
  {
    id: "kathiraya",
    title: "Kathiraya",
    network: "Rupavahini",
    genre: "Political Program",
  },
  {
    id: "gam-medde-keli-sellam",
    title: "Gam Medde Keli Sellam",
    network: "Sports Broadcast",
    genre: "Sports Program",
  },
  {
    id: "thathparaya",
    title: "Thathparaya",
    network: "Television Broadcast",
    genre: "Presented Program",
  },
];

export const FILMS: FilmItem[] = [
  {
    id: "ashawari",
    title: "Ashawari",
    role: "Scriptwriter",
  },
  {
    id: "sihinabhisheka",
    title: "Sihinabhisheka",
    role: "Scriptwriter",
  },
  {
    id: "paha-samath",
    title: "Paha Samath",
    role: "Actor",
    year: "2017",
    director: "Dir. Jayaprakash Sivagurunathan",
  },
];

/**
 * Placeholder slots for the owner to drop real archive photography at:
 * /public/images/saddha-gallery-1.jpg .. saddha-gallery-6.jpg
 */
export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: "gal-1",
    slotFile: "/images/saddha-gallery-1.jpg",
    title: "NEWSROOM ERA // 1994",
    caption: "Placeholder slot 01 — Drop archival TNL / Rupavahini newsdesk photograph.",
    fallbackVisual: "/images/newsroom-bokeh.webp",
  },
  {
    id: "gal-2",
    slotFile: "/images/saddha-gallery-2.jpg",
    title: "ON SET DIRECTION",
    caption: "Placeholder slot 02 — Drop behind-the-scenes studio or teledrama frame.",
    fallbackVisual: "/images/studio-lights.webp",
  },
  {
    id: "gal-3",
    slotFile: "/images/saddha-gallery-3.jpg",
    title: "ANGILI SALAKUNA ARCHIVE",
    caption: "Placeholder slot 03 — Drop investigative broadcast frame.",
    fallbackVisual: "/images/fingerprint-hero.webp",
  },
  {
    id: "gal-4",
    slotFile: "/images/saddha-gallery-4.jpg",
    title: "SCRIPTWRITING DESK",
    caption: "Placeholder slot 04 — Drop script reading or production session photo.",
    fallbackVisual: "/images/clapperboard.webp",
  },
  {
    id: "gal-5",
    slotFile: "/images/saddha-gallery-5.jpg",
    title: "BROADCAST MICROPHONE",
    caption: "Placeholder slot 05 — Drop live presentation or commentary photo.",
    fallbackVisual: "/images/vintage-microphone.webp",
  },
  {
    id: "gal-6",
    slotFile: "/images/saddha-gallery-6.jpg",
    title: "KANDY ROOTS",
    caption: "Placeholder slot 06 — Drop personal portrait or Kandy event photo.",
    fallbackVisual: "/images/kandy-hills-night.webp",
  },
];
