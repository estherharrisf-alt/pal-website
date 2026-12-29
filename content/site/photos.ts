export type PhotoKey = "team" | "team-phone" | "market" | "diabetes-day" | "hemophilia";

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
  "team-phone": { alt: teamAlt, widths: [480, 640, 800], width: 800, height: 876 },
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
  photo: Exclude<PhotoKey, "team-phone">;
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
