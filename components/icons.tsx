const paths = {
  arrow: "M4 12h15M13 6l6 6-6 6",
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  book: "M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c.7-3.5 3.3-5.5 7-5.5s6.3 2 7 5.5M16 4.5a3.5 3.5 0 0 1 0 6M18.5 15c1.9.8 3 2.5 3.5 5",
  flag: "M5 21V4h13l-3 4.5L18 13H5",
  filter: "M4 7h16M7 12h10M10 17h4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4.5 4.5",
  up: "M6 14l6-6 6 6",
  down: "M6 10l6 6 6-6",
  pause: "M8 5v14M16 5v14",
  play: "M8 5l11 7-11 7z",
  sort: "M8 10l4-4 4 4M8 14l4 4 4-4",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 22, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`flex-none ${className ?? ""}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
