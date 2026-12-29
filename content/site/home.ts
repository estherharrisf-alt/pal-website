export const hero = {
  title: "Every child in Liberia, able to reach their full potential.",
  intro:
    "We are pediatricians and health professionals speaking up for the health of newborns, children and adolescents.",
  primary: { href: "/membership", label: "Become a member" },
  secondary: { href: "/our-work", label: "See our work" },
} as const;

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

export const outreach = {
  title: "We meet families where they are.",
  text: "At the market, our team talks with caregivers about childhood nutrition and family planning, using immunization as the way to start the conversation.",
  link: { href: "/our-work#outreach", label: "Read about our outreach" },
} as const;

export const championsShort =
  "A three-year project with the International Pediatric Association, supported by the Ministry of Health. Trained community health workers will help families understand vaccines and get their questions answered.";

export const healthIntro = {
  title: "Health information you can trust",
  text: "Clear guidance for parents and caregivers, prepared for review by PAL’s pediatricians.",
} as const;

export const joinBand = {
  title: "Add your voice to PAL.",
  text: "Join pediatricians and health professionals working for the wellbeing of every Liberian child.",
  action: { href: "/membership#apply", label: "Apply for membership" },
  accountTitle: "Your member account",
  account: [
    { title: "Renew and pay dues", text: "See your status and settle dues online." },
    { title: "Register for events", text: "Book conferences, workshops and training." },
    { title: "Open the library", text: "Read publications and professional resources." },
  ],
} as const;
