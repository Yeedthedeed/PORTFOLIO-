/**
 * ETHEREALISM — PERSONAL IDENTITY & CONTACT ARCHITECTURE
 * Phase 07 · "The Author Behind the Frame"
 *
 * SINGLE SOURCE OF TRUTH for the author's identity, editorial copy and every
 * contact destination. Nothing about the author is scattered across components.
 *
 * EVIDENCE LEDGER (see docs/PHASE-07-IDENTITY.md for the full audit):
 *
 *  A — CONFIRMED (owner-supplied in the Phase 07 input sheet, or explicit
 *      existing source metadata). Safe to publish.
 *  B — PROPOSED EDITORIAL INTERPRETATION. First-person artistic perspective,
 *      never a credential, employment claim, award, date or location.
 *  C — MISSING OWNER INFORMATION. Recorded as `OWNER_INPUT` and NEVER rendered.
 *
 * A/B/C are never mixed: no interpretive sentence is presented as a fact.
 */

/** Category C marker. These values are never rendered and contain no URL. */
export const OWNER_INPUT = "[OWNER INPUT REQUIRED]" as const;

export type Evidence = "confirmed" | "interpretation" | "missing";

/* ────────────────────────────────────────────────────────────────────────────
   A — CONFIRMED IDENTITY
   ──────────────────────────────────────────────────────────────────────────── */

export const IDENTITY = {
  name: "Salim Bakhouch",
  /** Owner-supplied roles, used instead of an invented job title. */
  roles: [
    "Filmmaker & Screenwriter",
    "Director of Photography",
    "Colourist",
    "Gaffer",
    "Visual Artist",
  ],
  /** Owner-supplied professional title, exact wording. */
  descriptor:
    "Filmmaker & Screenwriter | Director of Photography | Colorist | Gaffer | Visual Artist",
  /** Owner-supplied, replacing the unsupported "Berlin / Lisbon" claim. */
  location: "Tunisia / available worldwide",
  locationShort: "Tunisia",
  /** Owner-supplied education, exact wording preserved. */
  education: [
    {
      title: "Professional Master's Degree in Audiovisual and Film",
      field: "Specialty: Image & Lighting",
      school: "ESAC Gammarth",
      place: "Tunisia",
      years: "completed 2026",
    },
    {
      title: "Licence en Photographie numérique",
      field: "Digital Photography",
      school: "ISBAT — Institut Supérieur des Beaux-Arts de Tunis",
      place: "Tunisia",
      years: "completed 2024",
    },
  ],
  certificates: [
    {
      title: "SAWA FILMS — Certificate of Completion",
      field: "Professional Training Program in Cinema",
      school:
        "La CinéFabrique · Démocr’art · ESAC Gammarth · Institut français de Tunisie · Goethe-Institut",
      place: "Tunis",
      years: "2026",
    },
    {
      title: "Certificate of Internship Completion",
      field: "Art Mediation & Photography",
      school: "MACAM — National Museum of Modern and Contemporary Art",
      place: "Tunis",
      years: "2023",
    },
  ],
  /** Owner-supplied professional experience. No date, role or duty invented. */
  experience: [
    {
      period: "2024 — Present",
      role: "Director of Photography · Colourist · Gaffer",
      org: "ESAC and independent collaborative projects",
      href: "#zakias-clock",
      linkLabel: "Zakia’s Clock",
      points: [
        "Cinematography, lighting and colour grading for short films.",
        "Works with directors and multicultural production crews.",
      ],
    },
    {
      period: "05/2025 — 07/2025",
      role: "First Assistant Director",
      org: "Ciné Nomad | La CinéFabrique · Tunis",
      href: "#the-birth-permit",
      linkLabel: "The Birth Permit",
      points: [
        "Coordinated communication across the production team and relayed requirements between the director, departments and crew.",
        "Oversaw pre-production planning and day-to-day on-set operations; managed cast, extras and crew logistics.",
      ],
    },
    {
      period: "11/2025 — 02/2026",
      role: "Screenwriter & Director",
      org: "Ciné Nomad | La CinéFabrique · Tunis",
      href: "#delusion-of-negation",
      linkLabel: "Delusion of Negation",
      points: [
        "Wrote and directed a short film from concept to final cut.",
        "Led actors and creative departments through development, shooting and post-production.",
      ],
    },
    {
      period: "02/2023 — 05/2023",
      role: "Art Mediation Intern",
      org: "MACAM — National Museum of Modern and Contemporary Art · Tunis",
      href: "",
      linkLabel: "",
      points: [
        "Designed and ran hands-on photography workshops for children — camera use, framing, composition and lighting.",
        "Adapted contemporary art explanations to different audiences and supported exhibitions and public programmes.",
      ],
    },
  ],
  /** The public email. Supplied expressly for public contact. */
  email: "Salymbakhouch@gmail.com",
} as const;

/** Category C: recorded for the owner, never displayed. */
export const OWNER_INPUT_SHEET = {
  descriptorApproval: "Professional descriptor line: owner to approve",
  filmfreeway: "FilmFreeway profile URL: to be provided later",
  github:
    "GitHub: owner notes they only have the portfolio repository. No personal profile URL supplied — destination intentionally not rendered.",
  personalWebsite: "Personal website / other professional destination: not supplied",
  directDelusionScreeningLink: "Direct Delusion of Negation screening link: not supplied",
  filmCreditConfirmation:
    "Confirm the three site-recorded film credits before publication as biography",
  pressEmail: "Separate press address: not supplied",
  representation: "Representation contact: not supplied",
  currentCommissions: "Current commissions / collaborations: not supplied",
  imdb: "IMDb profile: not supplied (generic homepage link removed)",
  vimeoProfile: "Vimeo profile: not supplied (generic homepage link removed)",
  secondLanguage: "Second-language edition: not requested yet",
} as const;

/* ────────────────────────────────────────────────────────────────────────────
   B — EDITORIAL COPY
   First person, no credential claims, no invented achievements.
   ──────────────────────────────────────────────────────────────────────────── */

export const POSITIONING = {
  statement:
    "I work between the still image and the moving one, using light, space and human presence to build frames that keep their atmosphere after the moment has passed.",
  signature: "A frame is a place to stay a little longer.",
} as const;

/** Hero: minimal additions, preserving the existing visual hierarchy. */
export const HERO_COPY = {
  /** Primary identity line — the name is already set in Fraunces in the nav. */
  identity: "Salim Bakhouch",
  secondary: "Filmmaker · Director of Photography · Colorist",
  supporting: "Crafting light for stories that refuse to look away.",
  location: "Tunisia · available worldwide",
  invitation: "Selected work · photography & film",
} as const;

/**
 * About — concise, professionally credible. Rewritten in the Phase 00/01
 * reconciliation from the owner's verified CV. Communicates more with fewer
 * words: who he is, what he does, where he has worked, what he studied.
 * No award, client, festival, commission or credit is claimed.
 */
export const ABOUT_COPY = {
  eyebrow: "About · Salim Bakhouch",
  title: "I write the film, light it, and finish its colour.",
  lede:
    "I'm Salim Bakhouch — a filmmaker and screenwriter working across cinematography, lighting and colour grading.",
  profile: [
    "My practice combines visual development and image-making with hands-on experience in film direction and production. I have collaborated with multidisciplinary and multicultural crews, contributing to projects from creative development through production and post-production.",
    "I trained first as a photographer at ISBAT, then in image and lighting at ESAC Gammarth. On set I choose the lenses and the framing, build the lighting and shoot; in post I finish the grade myself.",
  ],
  closing:
    "Film direction, cinematography, lighting and colour. Tunisia — available worldwide.",
  stats: [
    { n: "81", l: "Photographs catalogued" },
    { n: "16", l: "Editorial albums" },
    { n: "122", l: "Film stills selected" },
    { n: "03", l: "Short films" },
  ],
} as const;

/** Long / medium / concise versions (long is the page version). */
export const ABOUT_VERSIONS = {
  recommended: "medium",
  long: [
    ABOUT_COPY.lede,
    ...ABOUT_COPY.profile,
    "On Delusion of Negation I was director and screenwriter. On Zakia's Clock I was co-director of photography with Shams Safta and colourist. On The Birth Permit I was first assistant director.",
    ABOUT_COPY.closing,
  ].join("\n\n"),
  medium: [ABOUT_COPY.lede, ABOUT_COPY.profile[0], ABOUT_COPY.closing].join("\n\n"),
  concise:
    "Salim Bakhouch is a filmmaker and screenwriter working across cinematography, lighting and colour grading. He combines visual development and image-making with hands-on experience in film direction and production.",
} as const;

/** Practices — interests and fields of work, never advertised as services. */
export const PRACTICES = [
  {
    index: "01",
    title: "Photography",
    body: "Portraits, architecture, interiors and night streets, held together by the same attention to light.",
    destination: "#photography",
    link: "Photography archive",
  },
  {
    index: "02",
    title: "Filmmaking",
    body: "Short-form cinema built around framing, duration and the quiet mechanics of a scene.",
    destination: "#filmography",
    link: "Three short films",
  },
  {
    index: "03",
    title: "Cinematography & colour",
    body: "Image and lighting, from the moment of exposure through the finished grade.",
    destination: "#filmography",
    link: "Film stills",
  },
  {
    index: "04",
    title: "Visual storytelling",
    body: "Projects where still and moving images are conceived as one continuous piece of work.",
    destination: "#featured-project",
    link: "Featured project",
  },
] as const;

/**
 * Selected projects — copied from the existing site metadata, never invented.
 * `credit` values are the site's own recorded credits; owner confirmation is
 * listed in OWNER_INPUT_SHEET and shown in the documentation, not invented.
 */
export const SELECTED_PROJECTS = [
  {
    index: "01",
    title: "Delusion of Negation",
    year: "2026",
    format: "Short Film",
    credit: "Director & Screenwriter",
    note: "29 stills in the archive",
    destination: "#delusion-of-negation",
  },
  {
    index: "02",
    title: "Zakia’s Clock",
    year: "2026",
    format: "Short Film",
    credit: "Director of Photography & Colorist",
    note: "50 stills in the archive",
    destination: "#zakias-clock",
  },
  {
    index: "03",
    title: "The Birth Permit",
    year: "2026",
    format: "Short Film",
    credit: "First Assistant Director",
    note: "43 stills in the archive",
    destination: "#the-birth-permit",
  },
] as const;

/** Contact — THE COMMUNICATION ORBIT. */
export const CONTACT_COPY = {
  eyebrow: "Contact · the communication orbit",
  title: "Let's shoot!",
  invitation:
    "For films, photographs, collaborations and considered conversations. Write about what you're making, what you noticed in the work, or simply what you'd like to see differently. I read every message.",
  primaryLabel: "Write directly",
  orbitLabel: "Other ways to reach me",
  availabilityTitle: "Based in",
  availability: "Tunisia / available worldwide",
  closing: "There is a person behind these images. I'd like to hear from yours.",
  signature: POSITIONING.signature,
  copyLabel: "Copy address",
  copiedLabel: "Address copied",
  copyFailedLabel: "Select the address to copy",
} as const;

export const FOOTER_COPY = {
  name: IDENTITY.name,
  descriptor: IDENTITY.descriptor,
  signature: POSITIONING.signature,
  invitation: "For projects, collaborations and considered conversations.",
  copyright: `© MMXXVI — ${IDENTITY.name}`,
  volume: "Photography & Film · Vol. 01",
  nav: [
    { label: "Work", href: "#work" },
    { label: "Photography", href: "#photography" },
    { label: "Filmography", href: "#filmography" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

/* ────────────────────────────────────────────────────────────────────────────
   CONTACT DESTINATIONS — typed, one source of truth
   Only `enabled: true` records with a real, owner-supplied URL are rendered.
   Category C destinations are listed below with `enabled: false` and NO url.
   ──────────────────────────────────────────────────────────────────────────── */

export type ContactIcon = "envelope" | "aperture" | "message" | "frames" | "node";

export type ContactDestination = {
  id: string;
  label: string;
  /** Real destination. Empty for disabled records — never a fake URL. */
  href: string;
  /** Address for copy-to-clipboard / display. */
  address: string;
  description: string;
  microcopy: string;
  action: string;
  icon: ContactIcon;
  enabled: boolean;
  ariaLabel: string;
  kind: "email" | "external" | "chat";
  evidence: Evidence;
};

export const CONTACT_DESTINATIONS: ContactDestination[] = [
  {
    id: "email",
    label: "Email",
    href: `mailto:${IDENTITY.email}`,
    address: IDENTITY.email,
    description: "The direct line. For projects, screenings and long notes.",
    microcopy: "Write to me / copy the address",
    action: "Write an email",
    icon: "envelope",
    enabled: true,
    ariaLabel: `Write an email to ${IDENTITY.email}`,
    kind: "email",
    evidence: "confirmed",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/__etherealism__/",
    address: "@__etherealism__",
    description: "Frames, fragments and work in progress.",
    microcopy: "Open the visual notebook",
    action: "Open Instagram",
    icon: "aperture",
    enabled: true,
    ariaLabel: "Open the ETHEREALISM Instagram profile",
    kind: "external",
    evidence: "confirmed",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/21623153020",
    address: "+216 23 153 020",
    description: "For a short message or a quick conversation.",
    microcopy: "Start a conversation",
    action: "Open WhatsApp",
    icon: "message",
    enabled: true,
    ariaLabel: "Start a WhatsApp conversation with Salim Bakhouch",
    kind: "chat",
    evidence: "confirmed",
  },
  {
    id: "letterboxd",
    label: "Letterboxd",
    href: "https://boxd.it/3IEAz",
    address: "boxd.it/3IEAz",
    description: "Films watched, kept and returned to.",
    microcopy: "See what I've been watching",
    action: "Open Letterboxd",
    icon: "frames",
    enabled: true,
    ariaLabel: "Open the Letterboxd profile",
    kind: "external",
    evidence: "confirmed",
  },
  /* Category C — intentionally disabled, no URL, never rendered. */
  {
    id: "filmfreeway",
    label: "FilmFreeway",
    href: "",
    address: OWNER_INPUT,
    description: OWNER_INPUT_SHEET.filmfreeway,
    microcopy: "",
    action: "",
    icon: "frames",
    enabled: false,
    ariaLabel: "",
    kind: "external",
    evidence: "missing",
  },
  {
    id: "github",
    label: "GitHub",
    href: "",
    address: OWNER_INPUT,
    description: OWNER_INPUT_SHEET.github,
    microcopy: "",
    action: "",
    icon: "node",
    enabled: false,
    ariaLabel: "",
    kind: "external",
    evidence: "missing",
  },
];

/** Only verified destinations ever reach the UI. */
export const ENABLED_DESTINATIONS = CONTACT_DESTINATIONS.filter((d) => d.enabled && d.href);
