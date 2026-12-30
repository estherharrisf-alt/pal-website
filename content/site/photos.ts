export type PhotoKey = "team" | "team-close" | "together" | "group-seven" | "group-six" | "market" | "diabetes-day" | "hemophilia";

export type Photo = {
  alt: string;
  /** Widths made by scripts/images.mjs */
  widths: readonly number[];
  width: number;
  height: number;
};

const teamAlt =
  "Seven PAL team members standing in a row outdoors, six in blue shirts reading PAL, The Children’s Voice, most with a fist raised";

export const photos: Record<PhotoKey, Photo> = {
  team: { alt: teamAlt, widths: [640, 1080, 1600, 2048], width: 2048, height: 876 },
  "team-close": { alt: "PAL team members in blue shirts reading PAL, The Children’s Voice, with their fists raised", widths: [480, 640, 860, 1220], width: 1220, height: 876 },
  together: {
    alt: "A large group in matching red, white and blue dress gathered in front of a PAL banner",
    widths: [480, 800, 1024],
    width: 1024,
    height: 588,
  },
  "group-seven": {
    alt: "Seven people in matching red, white and blue dress standing in front of a PAL banner",
    widths: [480, 640, 768],
    width: 768,
    height: 610,
  },
  "group-six": {
    alt: "Six people in matching red, white and blue dress standing in front of a PAL banner",
    widths: [480, 640, 768],
    width: 768,
    height: 610,
  },
  market: {
    alt: "Three PAL team members in blue shirts talking with a woman at a market vegetable stall",
    widths: [480, 800, 1200],
    width: 1600,
    height: 950,
  },
  "diabetes-day": {
    alt: "A speaker in a World Diabetes Day 2026 shirt holding a microphone",
    widths: [480, 800, 1030],
    width: 1030,
    height: 875,
  },
  hemophilia: {
    alt: "A woman speaking to people at an open-air market",
    widths: [480, 735],
    width: 735,
    height: 530,
  },
};

export type GalleryItem = {
  photo: Exclude<PhotoKey, "team-close">;
  title: string;
  caption: string;
  activity: string;
  /** Keeps faces in view when the photo is cropped */
  focus: string;
};

// The gallery, its filters and the viewer all grow from this list.
export const gallery: readonly GalleryItem[] = [
  {
    photo: "team",
    title: "PAL community team",
    caption: "Team members taking part in outreach and public engagement.",
    activity: "Team",
    focus: "50% 78%",
  },
  {
    photo: "together",
    title: "Together for children",
    caption: "The PAL community in matching dress in front of the PAL banner.",
    activity: "Team",
    focus: "50% 50%",
  },
  {
    photo: "group-seven",
    title: "Side by side",
    caption: "Seven of the group with the PAL banner.",
    activity: "Team",
    focus: "50% 30%",
  },
  {
    photo: "group-six",
    title: "Dressed as one",
    caption: "Six of the group in PAL’s red, white and blue.",
    activity: "Team",
    focus: "50% 30%",
  },
  {
    photo: "market",
    title: "Nutrition and family planning awareness",
    caption: "Our team talking with a caregiver at a market stall.",
    activity: "Outreach",
    focus: "56% 40%",
  },
  {
    photo: "diabetes-day",
    title: "World Diabetes Day 2026",
    caption: "An educational presentation and public awareness messages.",
    activity: "Diabetes",
    focus: "50% 20%",
  },
  {
    photo: "hemophilia",
    title: "Hemophilia awareness campaign",
    caption: "Community-level awareness and education.",
    activity: "Hemophilia",
    focus: "30% 40%",
  },
];
