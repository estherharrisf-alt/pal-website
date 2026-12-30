import type { PhotoKey } from "./photos";

export const workIntro = {
  title: "Out in the community, alongside families.",
  intro: "From market stalls to training rooms, we bring child health to the places where people already are.",
} as const;

export const champions = {
  id: "immunization-champions",
  title: "Immunization Champions Project",
  paragraphs: [
    "A three-year project with the International Pediatric Association, supported by the Ministry of Health. It will use trained community health workers to educate families and address vaccine hesitancy.",
    "A two-day workshop at Sinkor Palace Hotel, Monrovia, was reported on March\u00a025,\u00a02026.",
  ],
  facts: [
    { title: "3 years", text: "The length of the project" },
    { title: "2 days", text: "Workshop in Monrovia, reported March\u00a025,\u00a02026" },
    { title: "Partner", text: "International Pediatric Association" },
    { title: "Support", text: "Liberia’s Ministry of Health" },
  ],
  source: {
    href: "https://knewsonline.com/pediatric-experts-launch-major-immunization-awareness-drive-in-monrovia",
    label: "Read the news report",
  },
} as const;

export type Activity = {
  id: string;
  photo: PhotoKey;
  focus: string;
  title: string;
  text: string;
  health?: { href: string; label: string };
};

export const activities: readonly Activity[] = [
  {
    id: "outreach",
    photo: "market",
    focus: "50% 30%",
    title: "Childhood nutrition and family planning",
    text: "Our team talks with caregivers where they already are, using immunization as the way to start the conversation.",
    health: { href: "/health/childhood-nutrition", label: "Read about childhood nutrition" },
  },
  {
    id: "hemophilia",
    photo: "hemophilia",
    focus: "40% 40%",
    title: "Hemophilia awareness campaign",
    text: "Community-level education to help people recognize hemophilia and know where to turn.",
    health: { href: "/health/hemophilia", label: "Read about hemophilia" },
  },
  {
    id: "world-diabetes-day",
    photo: "diabetes-day",
    focus: "50% 24%",
    title: "World Diabetes Day 2026",
    text: "An educational presentation and public awareness messages on acting early against diabetes.",
    health: { href: "/health/type-1-diabetes", label: "Read about type 1 diabetes" },
  },
];
