export const site = {
  name: "Pediatric Association of Liberia",
  short: "PAL",
  tagline: "The Children’s Voice",
  url: "https://pal-website-concept.vercel.app",
  description:
    "Pediatricians and health professionals speaking up for the health of newborns, children and adolescents in Liberia.",
  conceptLabel: "Design concept by Corex Digital Solutions",
  copyright: "© 2026 Pediatric Association of Liberia.",
} as const;

// PAL has not supplied these yet. Replace the text here and it changes everywhere.
export const contact = {
  address: "[PAL office address]",
  phone: "[PAL phone number]",
  email: "[PAL email address]",
} as const;

export const mainNav = [
  { href: "/about", label: "About" },
  { href: "/our-work", label: "Our work" },
  { href: "/gallery", label: "Gallery" },
  { href: "/health", label: "Health information" },
  { href: "/leadership", label: "Leadership" },
  { href: "/membership", label: "Membership" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  { href: "/our-work", label: "Our work" },
  { href: "/health", label: "Health information" },
  { href: "/membership", label: "Membership" },
  { href: "/events", label: "Events" },
] as const;
