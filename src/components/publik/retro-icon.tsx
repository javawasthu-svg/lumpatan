// Jurnal Lumpatan. Kontur tinta, bidang kertas dan aksen cetak.
const prints = {
  moon: ["M23 24A12 12 0 0 1 10 4a13 13 0 1 0 17 19Z", "", "M22 4v10M17 9h10"],
  sun: [
    "M23 16a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
    "",
    "M16 1v4m0 22v4M1 16h4m22 0h4M5 5l3 3m16 16 3 3M5 27l3-3M24 8l3-3",
  ],
  work: ["M3 10h26v17H3z", "M3 11v5l13 4 13-4v-5Z", "M11 10V5h10v5m-7 8v4h4v-4"],
  portal: [
    "M4 28V14a12 12 0 0 1 24 0v14Z",
    "M9 28V14a7 7 0 0 1 14 0v14Z",
    "M4 14h5m14 0h5M16 2v5m-4 12h8l-3-3m3 3-3 3",
  ],
  sprig: [
    "M14 22Q1 21 3 10q10 3 11 12Zm3-5Q17 6 28 4q-1 11-11 13Z",
    "M15 26q4-8 14-7-4 8-14 7Z",
    "M10 30 23 9M8 16l6 7m1 2 8-3",
  ],

  home: ["M6 15 16 5l10 10v13H6Z", "M2 15 16 3l14 12-3 3L16 9 5 18Z", "M13 28V18h6v10Z"],
  menu: ["", "", "M4 7h24M4 16h24M4 25h24"],
  search: ["M21 21l8 6-3 3-7-8Z", "M24 14a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z", "M9 14q0-4 5-5"],
  left: ["", "", "M28 16H4L15 5M4 16l11 11"],
  right: ["", "", "M4 16h24L17 5m11 11L17 27"],
  up: ["", "", "M16 28V4L5 15M16 4l11 11"],
  close: ["", "", "M6 6l20 20M6 26 26 6"],
  external: ["", "", "M6 26 26 6H7m19 0v19"],
  office: [
    "M4 11h24v16H4ZM10 6h12v21H10Z",
    "M9 5h14v3H9ZM13 27v-8h6v8Z",
    "M2 29h28M7 14v3m18-3v3M7 21v3m18-3v3M14 12h4m-4 3h4M16 5V1h5",
  ],
  traditional: [
    "M6 14h20v11H6ZM8 25v5m16-5v5",
    "M2 6l9 4 5-7 5 7 9-4-5 10H7Z",
    "M10 20h1m10 0h1m-8 5v-6h4v6M12 29h8",
  ],
  profile: ["M3 6h26v21H3Z", "M15 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM6 23q5-8 10 0Z", "M20 13h5m-5 5h5m-5 5h3"],
  history: ["M7 4h19v23H7q-7 0-3-6V7Z", "M27 22H8a3 3 0 0 0 0 6h20Z", "M10 4v18m5-12h7m-7 5h5"],
  territory: [
    "M4 6l9-2 6 5 9 1-2 9 2 6-11 4-7-6-7 1 3-9Z",
    "M5 15l10-1 2 15-7-6-7 1Z",
    "M15 14l4-5m-3 11 10-1",
  ],
  landscape: ["M2 24 11 9l7 8 5-4 7 11Z", "M28 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z", "M3 28h20M8 15l4 2 2-3"],
  service: [
    "M2 19h6v10H2Zm6 1 6-3 8 2v4l6-4 2 4-11 6-11-2Z",
    "M16 14C0 6 14-1 16 6c5-8 14 1 0 8Z",
    "M15 23h7",
  ],
  letter: ["M3 7h26v19H3Z", "M3 7l13 11L29 7Z", "M4 25l9-9m15 9-9-9"],
  document: ["M6 3h13l7 7v19H6Z", "M19 3v8h7Z", "M11 10h3m-3 6h10m-10 5h10m-10 4h6"],
  verify: ["M5 3h18v25H5Z", "M30 21a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z", "M17 21l3 3 5-6M9 8h10m-10 5h3"],
  download: ["M3 21h5v4h16v-4h5v8H3Z", "M13 3h6v10h6l-9 9-9-9h6Z", ""],
  info: ["M29 16a13 13 0 1 1-26 0 13 13 0 1 1 26 0Z", "", "M14 15h3v8m-4 0h8m-5-14v1"],
  announcement: ["M4 11h8l12-7v20l-12-6H4Z", "M7 18h5l4 9-6 1Z", "M12 11v7m16-6 2-1m-2 6 2 1"],
  contact: ["M3 5h26v18H15l-7 6v-6H3Z", "M9 14h1m5 0h1m5 0h1", ""],
  government: ["M3 26h26v4H3ZM6 14h4v12H6Zm8 0h4v12h-4Zm8 0h4v12h-4Z", "M2 13V10L16 3l14 7v3Z", "M15 9h2"],
  head: ["M10 11h12v4a6 6 0 0 1-12 0ZM5 29q1-9 11-8t11 8Z", "M9 11l1-7 12-1 1 8Z", "M12 22l4 5 4-5"],
  community: [
    "M12 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm16 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 25q0-14 14-6 14-8 14 6Z",
    "M21 15a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM7 29q1-17 18 0Z",
    "",
  ],
  population: [
    "M10 11a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm20 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 26V16h28v10Z",
    "M21 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM9 29V18q7-8 14 0v11Z",
    "M13 23v6m6-6v6",
  ],
  family: [
    "M3 15 16 3l13 12v14H3Z",
    "M15 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm9 4a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
    "M7 26q4-11 10 0 4-5 8 0",
  ],
  male: ["M21 19a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z", "", "M19 12l9-9h-9m9 0v9"],
  female: ["M25 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z", "", "M16 21v9m-5-5h10"],
  statistics: ["M4 17h6v10H4Zm18-8h6v18h-6Z", "M13 4h6v23h-6Z", "M2 28h28M5 12l3-4"],
  news: [
    "M3 4h22v19q0 5 3 5H7q-4 0-4-4Z",
    "M7 13h7v7H7Zm18-4h5v15q-2 8-5 0Z",
    "M7 9h14m-3 5h3m-3 5h3M7 24h14",
  ],
  gallery: ["M2 9 24 3l5 18-22 6Z", "M6 8h24v20H6Z", "M7 25l8-9 5 6 4-4 6 7M24 13h-1"],
  camera: ["M3 9h6l3-4h8l3 4h6v18H3Z", "M22 18a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z", "M24 13h1"],
  calendar: ["M4 6h24v23H4Z", "M4 6h24v7H4Z", "M10 3v6m12-6v6M10 18h2m4 0h1m4 0h1m-12 5h2m4 0h1"],
  map: ["M2 10l9-4 10 4 9-4v20l-9 4-10-4-9 4Z", "M16 20C-3-3 35-3 16 20Z", "M16 9v1m-5 8v8m10-8v11M4 20l4-3"],
  location: ["M16 29C-17-6 49-6 16 29Z", "M20 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z", ""],
  agriculture: ["M16 20Q15 4 30 4 30 19 16 20Z", "M16 24Q2 23 2 10q13 0 14 14Z", "M16 30V17l7-6M8 17l8 7"],
  umkm: ["M5 14h22v14H5Z", "M3 11l4-7h18l4 7q-2 7-7 2-5 5-11 0-6 5-8-2Z", "M10 28v-9h6v9m4-9h3"],
  education: ["M5 15v9q11 7 22 0v-9Z", "M2 11l14-7 14 7-14 8Z", "M29 12v10"],
  health: ["M2 8h28v20H2ZM11 8V4h10v4", "M14 12h4v4h4v4h-4v4h-4v-4h-4v-4h4Z", ""],
  aid: ["M3 13h26v15H3Z", "M13 13Q2 8 9 4q5-2 7 9 2-11 7-9 7 4-4 9ZM13 13h6v15h-6Z", "M3 18h26"],
  activity: ["M16 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z", "M2 29l5-9 9 5 9-5 5 9Z", ""],
  palette: ["M16 3C-2 2-2 28 14 29c9 0-1-9 8-9 13 0 7-17-6-17Z", "M8 16h1m3-7h1m7 2h1M10 22h1", ""],
  down: ["", "", "M5 11l11 11 11-11"],
  pause: ["", "", "M10 6v20m12-20v20"],
  play: ["M8 4v24l20-12Z", "", ""],
} as const;
export type PrintName = keyof typeof prints;
export function Icon({
  name,
  size = 24,
  mono = false,
  title,
}: {
  name: PrintName;
  size?: number;
  mono?: boolean;
  title?: string;
}) {
  const [paper, spot, line] = prints[name];
  return (
    <svg
      className="print-icon"
      data-print={name}
      viewBox="0 0 32 32"
      width={size}
      height={size}
      stroke={mono ? "currentColor" : "var(--ink,#171714)"}
      fill="none"
      strokeWidth={paper ? 1.55 : 2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={!title}
      role={title ? "img" : undefined}
      aria-label={title}
    >
      {paper && <path d={paper} fill={mono ? "none" : "var(--stock,#fff9ec)"} />}
      {spot && <path d={spot} fill={mono ? "none" : "var(--spot,#e9b949)"} />}
      {line && <path pathLength="1" d={line} />}
    </svg>
  );
}
