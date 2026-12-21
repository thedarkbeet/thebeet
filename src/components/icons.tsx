const paths = {
  arrow: "M5 19 19 5M6 5h13v13",
  down: "M12 3v17m-7-7 7 7 7-7",
  up: "M12 21V4m-7 7 7-7 7 7",
  mail: "M2 5h20v14H2zM2 6l10 7L22 6",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  moon: "M21 14A9.5 9.5 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z",
  menu: "M3 7h18M3 16h18",
  close: "M5 5l14 14M5 19 19 5",
  github:
    "M9 22v-3.5C5 20 5 16 3 16m12 6v-4a3 3 0 0 0-1-2c4-.5 7-2 7-7a5 5 0 0 0-1.5-3.5A5 5 0 0 0 19 2s-2 0-4 1.5a13 13 0 0 0-6 0C7 2 5 2 5 2a5 5 0 0 0-.5 3.5A5 5 0 0 0 3 9c0 5 3 6.5 7 7a3 3 0 0 0-1 2.5",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      className={name}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
