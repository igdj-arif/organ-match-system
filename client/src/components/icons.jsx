// Minimal hand-rolled icon set (no external icon library) — stroke-based, 24x24 viewbox.
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const IconPulse = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M2 12h4l2 7 4-14 2 7h8" />
  </svg>
);

export const IconBell = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
);

export const IconUser = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-4.5 5-6 8-6s6.5 1.5 8 6" />
  </svg>
);

export const IconSearch = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.3-4.3" />
  </svg>
);

export const IconInbox = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M22 12h-6l-2 3h-4l-2-3H2" />
    <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
  </svg>
);

export const IconSettings = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </svg>
);

export const IconDroplet = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M12 2s7 8.1 7 12.5A7 7 0 015 14.5C5 10.1 12 2 12 2z" />
  </svg>
);

export const IconMapPin = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 1118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const IconArrowRight = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

export const IconCheck = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export const IconX = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M18 6L6 18" />
    <path d="M6 6l12 12" />
  </svg>
);

export const IconMenu = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M3 6h18" />
    <path d="M3 12h18" />
    <path d="M3 18h18" />
  </svg>
);

export const IconShield = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M12 2l8 3v6c0 5-3.4 8.4-8 11-4.6-2.6-8-6-8-11V5z" />
  </svg>
);

export const IconUsers = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M2.5 20c1-3.6 3.5-5.4 6.5-5.4S14.5 16.4 15.5 20" />
    <circle cx="17" cy="9" r="2.4" />
    <path d="M15.3 15c2.5.3 4 1.9 4.7 5" />
  </svg>
);

export const IconClock = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
);

export const IconLogOut = (props) => (
  <svg viewBox="0 0 24 24" {...base} {...props}>
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <path d="M16 17l5-5-5-5" />
    <path d="M21 12H9" />
  </svg>
);
