// Short, general summaries of the WHO, UNICEF and CDC pages linked under each topic.
// All of them are drafts until PAL's medical reviewer approves them.
export type HealthTopic = {
  slug: string;
  title: string;
  teaser: string;
  lead: string;
  sections: readonly { heading: string; paragraphs?: readonly string[]; points?: readonly string[] }[];
  sources: readonly { href: string; label: string }[];
};

export const draftNote = {
  label: "Draft for PAL’s medical review.",
  text: "General information only. Speak to a health worker about your own child.",
} as const;

export const healthTopics: readonly HealthTopic[] = [
  {
    slug: "immunization",
    title: "Immunization",
    teaser: "How vaccines protect children, and where to take your questions",
    lead: "Vaccines help a child’s body learn to fight a disease before they ever meet it.",
    sections: [
      {
        heading: "Why it matters",
        paragraphs: [
          "Vaccines now help prevent more than 30 life-threatening diseases and infections. Measles spreads very easily, so it quickly shows where children have missed their vaccines.",
        ],
      },
      {
        heading: "How vaccines work",
        paragraphs: [
          "A vaccine trains the body’s natural defenses, just as meeting the disease would. The germs in it are killed or weakened, so it does not give your child the disease.",
        ],
      },
      {
        heading: "Questions to ask a health worker",
        points: [
          "Which vaccines does my child need, and is my child up to date?",
          "What should I expect in the days after a vaccine?",
          "We missed a visit. What should we do now?",
          "My child is unwell today. Should we still come?",
        ],
      },
    ],
    sources: [
      {
        href: "https://www.who.int/health-topics/vaccines-and-immunization",
        label: "World Health Organization: Vaccines and immunization",
      },
      { href: "https://www.unicef.org/immunization", label: "UNICEF: Immunization" },
    ],
  },
  {
    slug: "childhood-nutrition",
    title: "Childhood nutrition",
    teaser: "Feeding babies and young children with foods found locally",
    lead: "Good food in the first two years helps a child grow, learn and stay well.",
    sections: [
      {
        heading: "The first six months",
        paragraphs: [
          "WHO and UNICEF recommend breast milk alone for the first six months. It helps protect babies from diarrhea and pneumonia. If breastfeeding is difficult, a health worker can help.",
        ],
      },
      {
        heading: "From six months",
        paragraphs: [
          "Breast milk is still important, but it is no longer enough by itself. Start soft foods and keep breastfeeding.",
        ],
        points: [
          "Begin with soft foods, such as thick porridge or mashed fruit, vegetables and beans.",
          "Offer different foods, including fish, eggs, meat, beans, fruit and vegetables.",
          "Wash your hands and your baby’s hands with soap before preparing food and before feeding.",
          "Be patient and do not force a baby to eat. Try a refused food again a few days later.",
          "Do not give honey before 12 months.",
        ],
      },
      {
        heading: "Questions to ask a health worker",
        points: [
          "Is my child growing as expected?",
          "Which foods sold near me are good first foods?",
          "What should I do if my child stops eating or is losing weight?",
        ],
      },
    ],
    sources: [
      {
        href: "https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding",
        label: "World Health Organization: Infant and young child feeding",
      },
      {
        href: "https://www.unicef.org/parenting/food-nutrition/feeding-your-baby-6-12-months",
        label: "UNICEF Parenting: Feeding your baby, 6 to 12 months",
      },
    ],
  },
  {
    slug: "type-1-diabetes",
    title: "Type 1 diabetes",
    teaser: "Early signs in children, and living well with the condition",
    lead: "Type 1 diabetes happens when the body makes too little insulin, which it needs to use sugar for energy.",
    sections: [
      {
        heading: "Signs to notice",
        paragraphs: ["Signs can start suddenly. Take a child with these signs to a health facility without delay."],
        points: [
          "Feeling very thirsty",
          "Passing urine more often than usual",
          "Losing weight without trying",
          "Feeling tired",
          "Blurred vision",
        ],
      },
      {
        heading: "It is nobody’s fault",
        paragraphs: [
          "The cause of type 1 diabetes is not known, and there is no known way to prevent it. Nothing a parent did caused it.",
        ],
      },
      {
        heading: "Living well",
        paragraphs: [
          "Children with type 1 diabetes need insulin every day and regular care from a health team. Your child’s health team will explain how to manage it at home and at school.",
        ],
      },
    ],
    sources: [
      {
        href: "https://www.who.int/news-room/fact-sheets/detail/diabetes",
        label: "World Health Organization: Diabetes",
      },
      { href: "https://www.who.int/health-topics/diabetes", label: "World Health Organization: Diabetes overview" },
    ],
  },
  {
    slug: "hemophilia",
    title: "Hemophilia",
    teaser: "What it is, and when to seek care",
    lead: "Hemophilia is a condition in which blood does not clot properly, so bleeding can be hard to stop.",
    sections: [
      {
        heading: "What causes it",
        paragraphs: [
          "Hemophilia is usually passed down in families. It mostly affects boys, though girls can have it too. It can also appear in a family where nobody has had it before.",
        ],
      },
      {
        heading: "Signs to notice",
        points: [
          "Large bruises, or bruises that appear easily",
          "Swelling, pain or tightness in the knees, elbows or ankles",
          "Nosebleeds that are frequent and hard to stop",
          "Bleeding from the mouth or gums that is hard to stop after losing a tooth",
          "Bleeding that continues after circumcision or an injection",
          "Blood in the urine or stool",
        ],
      },
      {
        heading: "When to seek care",
        paragraphs: [
          "Speak to a health worker if you notice these signs or if hemophilia runs in your family. Go to a health facility right away if bleeding will not stop, or after a blow to the head. Good care can help prevent serious problems.",
        ],
      },
    ],
    sources: [
      {
        href: "https://www.cdc.gov/hemophilia/about/index.html",
        label: "Centers for Disease Control and Prevention: About hemophilia",
      },
    ],
  },
];
