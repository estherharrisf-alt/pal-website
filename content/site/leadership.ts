export type Officer = {
  name: string;
  position: string;
  initials: string;
  /** Name of the cut-out made by scripts/images.mjs. Leave out until PAL sends a portrait. */
  portrait?: string;
};

// Positions are waiting for PAL's confirmation. Keep this order.
export const officers: readonly Officer[] = [
  { name: "Dr. Cecelia J. Nuta", position: "President", initials: "CN", portrait: "nuta" },
  { name: "Dr. Bill Patrick Davis", position: "Vice President", initials: "BD", portrait: "davis" },
  { name: "Dr. Clarence S. K. Wisseh", position: "Secretary General", initials: "CW", portrait: "wisseh" },
  { name: "Dr. Yejeung G. Coleman", position: "Technical Assistant", initials: "YC" },
  { name: "Dr. Rosemarie T. Tupopay-Crusoe", position: "Treasurer", initials: "RT", portrait: "tupopay-crusoe" },
];

export const board: readonly Officer[] = [
  { name: "Dr. Benetta C. Andrews", position: "Board member", initials: "BA" },
  { name: "Dr. Roseda Marshall", position: "Board member", initials: "RM" },
  { name: "Dr. Maima Kawah Baysa", position: "Board member", initials: "MB" },
];
