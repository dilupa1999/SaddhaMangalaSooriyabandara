export interface AwardItem {
  id: string;
  year: string;
  work: string;
  category: string;
  status: "WON" | "Nominated";
}

export const AWARDS: AwardItem[] = [
  {
    id: "aw-2003-angili",
    year: "2003",
    work: "Angili Salakuna",
    category: "Best Television Current Affairs Program",
    status: "WON",
  },
  {
    id: "aw-2006-uththama-doc",
    year: "2006",
    work: "Uththamachara",
    category: "Best Documentary Programme",
    status: "WON",
  },
  {
    id: "aw-2006-uththama-jury",
    year: "2006",
    work: "Uththamachara",
    category: "Jury Award",
    status: "WON",
  },
  {
    id: "aw-2014-gam-medde",
    year: "2014",
    work: "Gam Medde Keli Sellam",
    category: "Best Television Sports Program",
    status: "WON",
  },
  {
    id: "aw-2019-haara-theme",
    year: "2019",
    work: "Haara Kotiya Theme Song",
    category: "Special Jury Award",
    status: "WON",
  },
  {
    id: "aw-2021-amuthu",
    year: "2021",
    work: "Amuthu Rasikaya script",
    category: "Sumathi Awards Merit Award",
    status: "WON",
  },
  {
    id: "nom-2002-ilakkaya",
    year: "2002",
    work: "Ilakkaya (Rita John Murder)",
    category: "Best Television Current Affairs Program",
    status: "Nominated",
  },
  {
    id: "nom-2004-angili",
    year: "2004",
    work: "Angili Salakuna",
    category: "Best Television Current Affairs Program",
    status: "Nominated",
  },
  {
    id: "nom-2014-thathparaya",
    year: "2014",
    work: "Thathparaya",
    category: "Best Presenter",
    status: "Nominated",
  },
  {
    id: "nom-2017-haara",
    year: "2017",
    work: "Haara Kotiya",
    category: "Most Popular Tele Drama",
    status: "Nominated",
  },
];
