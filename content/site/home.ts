import type { PhotoKey } from "./photos";

export type Slide = {
  /** Short name on the slider's buttons */
  tab: string;
  photo: PhotoKey;
  /** Which part of the photo stays in view: phones and tablets, then laptops */
  focus: string;
  focusWide: string;
  title: string;
  text: string;
  link: { href: string; label: string };
  second?: { href: string; label: string };
};

// The first slide holds the page's main heading. Photos after the first one load once the page is ready.
export const slides: readonly Slide[] = [
  {
    tab: "Voice",
    photo: "team-close",
    focus: "28% 50%",
    focusWide: "70% 50%",
    title: "Every child in Liberia, able to reach their full potential.",
    text: "We are pediatricians and health professionals speaking up for newborns, children and adolescents.",
    link: { href: "/membership", label: "Become a member" },
    second: { href: "/our-work", label: "See our work" },
  },
  {
    tab: "People",
    photo: "together",
    focus: "50% 40%",
    focusWide: "50% 40%",
    title: "One voice for Liberia’s children.",
    text: "Our members bring clinics, communities and policy together to put children’s health first.",
    link: { href: "/leadership", label: "Meet our leadership" },
  },
  {
    tab: "Outreach",
    photo: "market",
    focus: "30% 40%",
    focusWide: "57% 40%",
    title: "We meet families where they are.",
    text: "At the market, our team talks with caregivers about childhood nutrition, family planning and immunization.",
    link: { href: "/our-work#outreach", label: "Read about our outreach" },
  },
  {
    tab: "Health",
    photo: "diabetes-day",
    focus: "55% 6%",
    focusWide: "58% 20%",
    title: "Health information you can trust.",
    text: "Clear guidance for parents and caregivers, prepared for review by PAL’s pediatricians.",
    link: { href: "/health", label: "Find a topic" },
  },
];

export const routes = [
  { href: "/health", title: "Parents and caregivers", text: "Read about common child health topics." },
  { href: "/membership", title: "Health professionals", text: "See why and how to join PAL." },
  { href: "/contact#donate", title: "Partners and donors", text: "Support children’s health in Liberia." },
  { href: "/member-login", title: "PAL members", text: "See the member area demo." },
] as const;

export const pillarsTitle = "The children’s voice, in clinics, communities and policy.";

export const pillars = [
  {
    title: "Advocacy",
    text: "We work with professional associations, partners and government to put children’s health first.",
  },
  {
    title: "Education",
    text: "We share reliable health information with families and correct what is false, especially about vaccines.",
  },
  {
    title: "Programs",
    text: "We bring outreach, research and professional knowledge to the places where families live and work.",
  },
] as const;

export const championsShort =
  "Trained community health workers will help families understand vaccines and get their questions answered.";

export const healthIntro = {
  title: "Health information you can trust",
  text: "Clear guidance for parents and caregivers, prepared for review by PAL’s pediatricians.",
} as const;

export const joinBand = {
  title: "Add your voice to PAL.",
  text: "Join pediatricians and health professionals working for the wellbeing of every Liberian child.",
  action: { href: "/membership#apply", label: "Apply for membership" },
} as const;
