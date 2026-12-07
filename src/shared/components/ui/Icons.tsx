import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 20, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M4.5 12.2c4.6-.3 9.6-.1 14.6 0" />
    <path d="M13.6 6.4c2 1.9 3.8 3.7 5.6 5.7-1.9 2-3.7 3.8-5.5 5.6" />
  </Base>
);

export const ArrowUpRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M6.6 17.5c3.6-3.7 7.2-7.3 10.8-10.9" />
    <path d="M8.5 6.4c2.9-.1 5.9-.1 9-.1.1 3 .1 6 0 9" />
  </Base>
);

/** Brand mark: an eye/lens split by a horizon — the map over the territory. */
export const Mark = (p: IconProps) => (
  <Base {...p}>
    <path d="M2.8 12.1C5.2 8 8.4 5.9 12 5.9s6.8 2.1 9.2 6.2c-2.4 4-5.6 6-9.2 6s-6.8-2-9.2-6Z" />
    <circle cx="12" cy="12" r="2.9" />
    <path d="M2.8 12.1h18.4" />
  </Base>
);

export const Book = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 6.8C10 5.3 7.3 4.8 4.2 5v13.1c3.1-.2 5.8.3 7.8 1.8 2-1.5 4.7-2 7.8-1.8V5c-3.1-.2-5.8.3-7.8 1.8Z" />
    <path d="M12 6.8v13.1" />
  </Base>
);

export const Chat = (p: IconProps) => (
  <Base {...p}>
    <path d="M4.5 6.2c0-1 .8-1.7 1.8-1.7h11.4c1 0 1.8.7 1.8 1.7v7.9c0 1-.8 1.8-1.8 1.8H11l-4.3 3.4v-3.4h-.4c-1 0-1.8-.8-1.8-1.8Z" />
    <path d="M8.3 9.4h7.4M8.3 12.3h4.6" />
  </Base>
);

export const Layers = (p: IconProps) => (
  <Base {...p}>
    <path d="m12 4.2 8.3 4.3-8.3 4.3-8.3-4.3Z" />
    <path d="m3.7 12.2 8.3 4.3 8.3-4.3" />
    <path d="m3.7 15.8 8.3 4.2 8.3-4.2" />
  </Base>
);

export const Drop = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3.8c3 3.6 5.6 6.9 5.6 10.1a5.6 5.6 0 0 1-11.2 0c0-3.2 2.6-6.5 5.6-10.1Z" />
    <path d="M9.4 14.6c.2 1.3 1 2.2 2.3 2.5" />
  </Base>
);

export const Compass = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.3" />
    <path d="m14.9 9.1-1.6 4.2-4.2 1.6 1.6-4.2Z" />
  </Base>
);

export const Globe = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.3" />
    <path d="M3.9 12h16.2" />
    <path d="M12 3.7c2.3 2.4 3.4 5.2 3.4 8.3s-1.1 5.9-3.4 8.3c-2.3-2.4-3.4-5.2-3.4-8.3s1.1-5.9 3.4-8.3Z" />
  </Base>
);

export const Frame = (p: IconProps) => (
  <Base {...p}>
    <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="2.2" />
    <path d="M4.2 9.4h15.6M9.4 9.4v10.4" />
  </Base>
);

export const Network = (p: IconProps) => (
  <Base {...p}>
    <circle cx="6" cy="6.5" r="2" />
    <circle cx="18" cy="7" r="2" />
    <circle cx="12" cy="17.5" r="2" />
    <path d="M7.9 7c2.7.3 5.4.3 8.1 0M7 8.3l4 7.4M17 8.8l-4 7" />
  </Base>
);

export const Shield = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3.9c2.4 1.5 4.9 2.3 7.4 2.4.2 6.3-2.3 11-7.4 13.8C6.9 17.3 4.4 12.6 4.6 6.3 7.1 6.2 9.6 5.4 12 3.9Z" />
    <path d="m9.1 12.1 2 2 3.8-4" />
  </Base>
);

export const Printer = (p: IconProps) => (
  <Base {...p}>
    <path d="M7.2 8.6V4.4h9.6v4.2" />
    <path d="M7 16.9H5.3c-.9 0-1.6-.7-1.6-1.6v-5c0-.9.7-1.7 1.6-1.7h13.4c.9 0 1.6.8 1.6 1.7v5c0 .9-.7 1.6-1.6 1.6H17" />
    <path d="M7.2 13.6h9.6v6H7.2Z" />
  </Base>
);

export const Download = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 4.3c.1 3.7.1 7.4 0 11" />
    <path d="M7.9 11.4c1.4 1.3 2.8 2.6 4.1 4 1.3-1.4 2.7-2.7 4.1-4" />
    <path d="M4.6 16.2v2.1c0 .8.6 1.4 1.4 1.4h12c.8 0 1.4-.6 1.4-1.4v-2.1" />
  </Base>
);

export const Bookmark = ({ filled, ...p }: IconProps & { filled?: boolean }) => (
  <Base {...p}>
    <path d="M6.6 4.4h10.8v15.3L12 15.9l-5.4 3.8Z" fill={filled ? "currentColor" : "none"} />
  </Base>
);

export const XLogo = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 4.6h3.9l10.1 14.8h-3.9Z" />
    <path d="M18.6 4.6 13 11M11 13.1l-5.6 6.3" />
  </Base>
);

export const Facebook = (p: IconProps) => (
  <Base {...p}>
    <path d="M13.4 20V12.6h2.6l.4-2.9h-3v-1.8c0-.9.3-1.5 1.5-1.5h1.6V3.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2h-2.6v2.9h2.6V20" />
  </Base>
);

export const Search = (p: IconProps) => (
  <Base {...p}>
    <circle cx="10.8" cy="10.8" r="6.3" />
    <path d="m15.4 15.5 4.4 4.3" />
  </Base>
);

export const Trash = (p: IconProps) => (
  <Base {...p}>
    <path d="M4.7 6.8h14.6M9.6 6.6V4.5h4.8v2.1" />
    <path d="M6.6 7c.3 4.1.5 8.1.8 12.2h9.2c.3-4.1.5-8.1.8-12.2" />
  </Base>
);

export const ChevronDown = (p: IconProps) => (
  <Base {...p}>
    <path d="M6.4 9.4c1.9 1.9 3.8 3.7 5.6 5.6 1.9-1.9 3.7-3.7 5.6-5.6" />
  </Base>
);
