export const membership = {
  title: "Join the people speaking up for Liberia’s children.",
  intro: "Membership is for pediatricians and other professionals who care for children’s health.",
  reasons: [
    { title: "Be heard", text: "Add your voice when PAL speaks for children’s health." },
    { title: "Keep learning", text: "Take part in conferences, workshops and training." },
    { title: "Share knowledge", text: "Read and contribute to publications and professional resources." },
    { title: "Stay in good standing", text: "See your status, renew and keep receipts in one place." },
  ],
  pending: "[Membership categories, dues and joining requirements to come from PAL]",
  steps: [
    { title: "Apply", text: "Tell us who you are and where you work." },
    { title: "Review", text: "PAL checks your application." },
    { title: "Start", text: "Your member account opens and you can register for events." },
  ],
  professions: ["Pediatrician", "Medical doctor", "Nurse or midwife", "Student or resident", "Other professional"],
} as const;

export const contactTopics = [
  "General question",
  "Partner with PAL",
  "Donate to a program",
  "Media",
] as const;

export const demoFormNote = "This form is a demo. Nothing you type is sent or saved.";
