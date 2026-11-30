type P = { className?: string };
const base = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const LinkedInIcon = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <path d="M4.5 9.5V19M4.5 5.5v.01M9 19v-9.5M9 13.5c0-2.2 1.6-4 3.75-4S16.5 11.3 16.5 13.5V19" />
  </svg>
);

export const GitHubIcon = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const GlobeIcon = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.75 5.6 3.75 9S14.5 18.4 12 21c-2.5-2.6-3.75-5.6-3.75-9S9.5 5.6 12 3z" />
  </svg>
);

export const MailIcon = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="M4 7l8 6 8-6" />
  </svg>
);

export const ArrowRight = ({ className }: P) => (
  <svg {...base} width={14} height={14} className={className} aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = ({ className }: P) => (
  <svg {...base} width={13} height={13} className={className} aria-hidden>
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

export const ArrowLeft = ({ className }: P) => (
  <svg {...base} width={14} height={14} className={className} aria-hidden>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);
