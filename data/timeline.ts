export interface TimelineMilestone {
  id: string;
  period: string;
  summary: string;
  category: "Broadcast" | "Direction" | "Scriptwriting" | "Venture";
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "m-1994",
    period: "1994",
    category: "Broadcast",
    summary:
      "Starts as a freelance TV presenter at TNL TV; becomes a news anchor on the first news broadcast of a private TV channel in Sri Lanka.",
  },
  {
    id: "m-1995",
    period: "1995",
    category: "Broadcast",
    summary:
      "Covers a peace delegation visit to Jaffna and conducts his first televised interview with LTTE theorist Anton Balasingham. Joins TNL permanent staff on 15 February 1995 as news coordinator.",
  },
  {
    id: "m-1995-98",
    period: "1995–98",
    category: "Direction",
    summary:
      'At TNL, produces the political satire puppet show "Always Breakdown", writing, directing and voicing characters.',
  },
  {
    id: "m-1998",
    period: "1998",
    category: "Broadcast",
    summary:
      "Joins Sri Lanka Rupavahini Corporation as a program producer in News & Current Affairs; later presenter, interviewer and (from 2001) news anchor.",
  },
  {
    id: "m-2001-06",
    period: "2001–2006",
    category: "Broadcast",
    summary:
      'Creates and hosts landmark programs including "Angili Salakuna" (crime investigation, one of the highest-rated shows in Sri Lanka), "Uththamachara" and "Tele Kolama"; hosts political programs "Janamandali", "Eththa Netta" and "Kathiraya". Leaves Rupavahini in 2006.',
  },
  {
    id: "m-2001",
    period: "2001",
    category: "Scriptwriting",
    summary: 'Writes his first teledrama, "Amara Bawana".',
  },
  {
    id: "m-2003",
    period: "2003",
    category: "Venture",
    summary:
      "Co-founds the Institute of Media and Performing Arts (IMPAS) with his wife Chethani; also starts the production house Fingerprint Media Solutions.",
  },
  {
    id: "m-2009-11",
    period: "2009–2011",
    category: "Direction",
    summary:
      "Program Manager at Siyatha TV, then moves full-time into commercial productions.",
  },
  {
    id: "m-2012",
    period: "2012",
    category: "Scriptwriting",
    summary: 'Rises to fame as a scriptwriter with "Kalu Araliya".',
  },
  {
    id: "m-2013",
    period: "2013",
    category: "Direction",
    summary:
      "Creative Director of Carlton Sports Network (CSN), Sri Lanka's first sports channel; leads the development of the sport Elle and its live telecast national tournament.",
  },
  {
    id: "m-2016",
    period: "2016",
    category: "Venture",
    summary:
      'Becomes a teledrama producer with "Kalu Kurulla" (ITN) and founds Maathra Productions with partner Chamara Samarawickrema.',
  },
  {
    id: "m-2017",
    period: "2017",
    category: "Scriptwriting",
    summary:
      'Creates "Haara Kotiya" (Swarnavahini); acts in the children\'s film "Paha Samath".',
  },
  {
    id: "m-2020",
    period: "2020",
    category: "Scriptwriting",
    summary: 'Writes "Agni Piyapath" and plays the gangster "Raajan".',
  },
  {
    id: "m-2021",
    period: "2021",
    category: "Scriptwriting",
    summary:
      'Wins the Sumathi Awards Merit Award for the "Amuthu Rasikaya" script; writes "Nadagamkarayo", which trends on YouTube with over 1 million views per episode.',
  },
  {
    id: "m-2022",
    period: "2022 onward",
    category: "Scriptwriting",
    summary:
      '"Kolam Kuttama" spin-off, "Salli Pokuru", "Circuskarayo", "Pirimi Lamai".',
  },
  {
    id: "m-today",
    period: "Today",
    category: "Venture",
    summary:
      "Course Director at the Institute of Media and Performing Arts (IMPAS).",
  },
];
