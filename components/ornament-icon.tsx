import type React from "react";

type OrnamentIconName =
  | "archive"
  | "article"
  | "calendar"
  | "contact"
  | "gallery"
  | "heritage"
  | "lurie"
  | "pearls"
  | "synagogue"
  | "tour"
  | "video";

type OrnamentIconProps = {
  name: OrnamentIconName;
  className?: string;
};

const paths: Record<OrnamentIconName, React.ReactNode> = {
  archive: (
    <>
      <path d="M6 5.5h12v13H6z" />
      <path d="M8.5 8h7M8.5 11h7M8.5 14h4.5" />
      <path d="M9 3.5h6" />
    </>
  ),
  article: (
    <>
      <path d="M7 4.5h10v15H7z" />
      <path d="M9.5 8h5M9.5 11h5M9.5 14h3.5" />
      <path d="M5 6.5h2M17 6.5h2" />
    </>
  ),
  calendar: (
    <>
      <path d="M5 6.5h14v12H5z" />
      <path d="M5 10h14M8 4v4M16 4v4" />
      <path d="M9 13h2M13 13h2M9 16h2" />
    </>
  ),
  contact: (
    <>
      <path d="M4.5 6.5h15v11h-15z" />
      <path d="m5 7 7 5.5L19 7" />
      <path d="m8 14-3 3M16 14l3 3" />
    </>
  ),
  gallery: (
    <>
      <path d="M4.5 6.5h15v11h-15z" />
      <path d="m7 15 3.2-3.2 2.2 2.2 1.8-2.4 3.3 3.4" />
      <path d="M9 9.5h.1" />
    </>
  ),
  heritage: (
    <>
      <path d="M6.5 5h11v14h-11z" />
      <path d="M9 8h6M9 11h6M9 14h4" />
      <path d="m12 4 2 3.5h-4z" />
      <path d="m12 11 2-3.5h-4z" />
    </>
  ),
  lurie: (
    <>
      <path d="M5.5 19V9.5L12 5l6.5 4.5V19" />
      <path d="M8 19v-7h8v7M10 19v-4h4v4" />
      <path d="M9 8.8h.1M15 8.8h.1" />
    </>
  ),
  pearls: (
    <>
      <path d="m12 4 5 8.6H7z" />
      <path d="m12 20-5-8.6h10z" />
    </>
  ),
  synagogue: (
    <>
      <path d="M5.5 19V10.5c0-3.4 2.7-6 6.5-6s6.5 2.6 6.5 6V19" />
      <path d="M8 19v-6.5h8V19M10 19v-4h4v4" />
      <path d="M12 3.5v3.2" />
      <path d="m12 7.8 2 3.4h-4z" />
      <path d="m12 14.2-2-3.4h4z" />
    </>
  ),
  tour: (
    <>
      <path d="M6 18.5V5.5l6-2 6 2v13l-6-2z" />
      <path d="M12 3.5v13M8.5 8.5h1M14.5 7.5h1M14.5 12h1M8.5 13h1" />
    </>
  ),
  video: (
    <>
      <path d="M5 6.5h10.5v11H5z" />
      <path d="m15.5 10 4-2.5v9l-4-2.5z" />
      <path d="m9 9.5 4 2.5-4 2.5z" />
    </>
  )
};

export function OrnamentIcon({ name, className = "" }: OrnamentIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={`ornament-icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.25"
    >
      {paths[name]}
    </svg>
  );
}

export type { OrnamentIconName };
