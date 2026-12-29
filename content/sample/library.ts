// Sample titles with no files behind them.
export type LibraryItem = { id: string; title: string; kind: string; year: number; sizeKb: number };

const rows: readonly [string, string, number, number][] = [
  ["Growth monitoring in primary care", "Guideline", 2026, 1200],
  ["Talking about vaccines: a conversation guide", "Teaching aid", 2026, 840],
  ["Newborn danger signs wall chart", "Teaching aid", 2026, 610],
  ["Membership renewal form", "Form", 2026, 120],
  ["Outreach day checklist", "Form", 2026, 90],
  ["Conference abstracts, sample edition 2025", "Publication", 2025, 2400],
  ["Feeding young children: notes for clinics", "Guideline", 2025, 930],
  ["Living with hemophilia: a clinic handout", "Handout", 2025, 480],
  ["Type 1 diabetes in children: slide set", "Slides", 2025, 3100],
  ["Newsletter, sample edition 2025", "Publication", 2025, 1100],
  ["Safe storage of vaccines: slide set", "Slides", 2025, 2700],
  ["Talking with teenagers about health", "Teaching aid", 2025, 720],
  ["Research ethics checklist", "Form", 2024, 210],
  ["Annual report, sample edition 2024", "Publication", 2024, 1900],
  ["Referral letter template", "Form", 2024, 95],
  ["Handwashing at home: a family handout", "Handout", 2024, 350],
  ["Infection prevention in small clinics", "Guideline", 2024, 1450],
  ["Conference abstracts, sample edition 2024", "Publication", 2024, 2200],
  ["Case presentation template", "Slides", 2024, 640],
  ["Caring for a child with a fever: handout", "Handout", 2023, 400],
  ["Record keeping in children’s wards", "Guideline", 2023, 880],
  ["Newsletter, sample edition 2023", "Publication", 2023, 990],
  ["Breastfeeding support: a teaching guide", "Teaching aid", 2023, 1300],
  ["Annual report, sample edition 2023", "Publication", 2023, 1750],
];

export const library: readonly LibraryItem[] = rows.map(([title, kind, year, sizeKb], i) => ({
  id: `lib-${i + 1}`, title, kind, year, sizeKb,
}));

export const fileSize = (kb: number) => (kb >= 1000 ? `${(kb / 1000).toFixed(1)} MB` : `${kb} KB`);
