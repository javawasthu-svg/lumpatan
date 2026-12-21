import { useId } from "react";

const drawings = {
  sun: (
    <>
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 15} 50 50)`} d="M47 1h6l-2 49h-2Z" />
      ))}
    </>
  ),
  dots: (
    <>
      {Array.from({ length: 100 }, (_, i) => (
        <circle key={i} cx={5 + (i % 10) * 10} cy={5 + Math.floor(i / 10) * 10} r="2" />
      ))}
    </>
  ),
  arrow: (
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="4"
      d="M3 74Q49 80 47 46C45 22 9 60 43 64Q70 67 93 27M69 31l26-8-1 27"
    />
  ),
  star: (
    <path d="M45 2h10l-1 35 23-27 8 7-25 26 36-7 2 10-36 6 32 17-5 9-31-19 14 34-10 4-12-35-12 35-10-4 14-34-31 19-5-9 32-17-36-6 2-10 36 7-25-26 8-7 23 27Z" />
  ),
  geometry: (
    <path fillRule="evenodd" d="M0 50 50 0l50 50-50 50Zm17 0 33 33 33-33-33-33Zm15 0 18-18 18 18-18 18Z" />
  ),
  torn: <path d="M0 0h100v74L85 88 69 76 59 97 50 82 39 93 21 72 9 88 0 80Z" />,
  plant: (
    <path d="M8 95Q49 79 80 19Q64 35 54 62 18 52 33 19q26 14 21 39Q53 6 93 2 94 30 64 48q16-10 35 1-8 25-45 14L41 79q22-10 41 7-22 19-45-3L12 99ZM29 82Q1 77 4 43q30 7 25 39Z" />
  ),
  river: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      d="M0 25q12-15 25 0t25 0 25 0 25 0M0 50q12-15 25 0t25 0 25 0 25 0M0 75q12-15 25 0t25 0 25 0 25 0"
    />
  ),
  sticker: (
    <path
      stroke="#171714"
      strokeWidth="2"
      d="M50 2l8 9 11-6 4 12 13-1-1 13 11 5-6 11 8 9-11 7 4 12-13 2-2 12-12-3-7 12-9-8-10 8-6-11-13 3-1-13-13-2 5-12-9-8 9-9-6-11 12-5-1-13 13 1 4-12 11 6Z"
    />
  ),
  underline: <path d="M0 45Q29 36 100 47L25 51l59 3L3 56l10-6Z" />,
  frame: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      d="M2 27V2h25m46 0h25v25m0 46v25H73m-46 0H2V73M8 8h84v84H8Z"
    />
  ),
};
export function Art({ name }: { name: keyof typeof drawings }) {
  return (
    <svg
      className={`print-art art-${name}`}
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="currentColor"
    >
      {drawings[name]}
    </svg>
  );
}

export function Stamp() {
  const id = useId();
  return (
    <svg viewBox="0 0 120 120" className="postmark" aria-hidden="true">
      <circle cx="60" cy="60" r="57" fill="var(--gold)" strokeWidth="3" stroke="currentColor" />
      <circle
        cx="60"
        cy="60"
        r="51"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="2 2"
        fill="none"
      />
      <path id={id} fill="none" d="M18 60a42 42 0 1 1 84 0 42 42 0 1 1-84 0" />
      <text fill="currentColor" fontSize="13" letterSpacing="1.5" fontWeight="900">
        <textPath href={`#${id}`} textLength="263">
          JELAJAHI DESA ✦ JELAJAHI DESA ✦{" "}
        </textPath>
      </text>
      <g stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinejoin="round">
        <circle cx="60" cy="60" r="33" fill="var(--stock)" />
        <path d="M48 53a12 12 0 0 1 24 0" fill="#d94f26" />
        <path d="M60 31v7m-13-4 4 6m-13 2 6 4m29-12-4 6m13 2-6 4" />
        <path d="M28 56l12-9 24 13 15-11 14 10-2 8H29Z" fill="#397f7a" />
        <path d="M29 63q19-14 45-9l18 8-4 14H32Z" fill="#244c3b" />
        <path d="M32 74q42-3 17-10t20-7Q43 58 65 63t-5 14h26" fill="var(--stock)" />
        <path d="M39 81h42M47 86h26" />
      </g>
    </svg>
  );
}
