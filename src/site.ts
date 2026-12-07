/**
 * SITE CONTENT
 * ------------------------------------------------------------------
 * Edit this file to change the portfolio. Components only read it.
 *
 * Placeholders — replace the empty strings:
 *   email     "you@domain.com"
 *   linkedin  "https://www.linkedin.com/in/your-handle"
 *   whatsapp  "27820000000"   country code + number, digits only, no plus
 *   photo     "/portrait.jpg" save the image in the public/ folder
 *   url       "https://your-domain.vercel.app"
 *             used for the canonical link and social preview URLs
 *
 * Project order on the page is the order of the `projects` array.
 * Preview scenes (listings, chat, classroom) are samples for the frames.
 * They are not live shops, classes or sales.
 */

export const site = {
  name: "Marlon Amos Makuyana",
  shortName: "Makuyana",
  role: "Builder, developer and entrepreneur",
  location: "Johannesburg, South Africa",
  timezone: "Africa/Johannesburg",
  timezoneLabel: "SAST",
  github: "https://github.com/makuyana",

  email: "",
  linkedin: "",
  whatsapp: "",
  photo: "",
  url: "",

  headline: "Software and fireplaces, from a workshop in Johannesburg",
  intro:
    "Marlon Amos Makuyana runs Felonzo Fireplaces and builds tools for South African shops and students",

  about: [
    "Marlon Amos Makuyana works from Johannesburg. He runs Felonzo Fireplaces and redesigned the business website. The same practice shows up in the software: a marketplace in the hand, a WhatsApp assistant for a small shop, and a student community with classrooms.",
    "These are the tools those projects use.",
  ],

  skills: [
    { name: "JavaScript and TypeScript", where: "FelonzoBuy" },
    { name: "React Native and Expo", where: "FelonzoBuy, including the Android build for testers" },
    { name: "Node and Express", where: "FelonzoBuy API" },
    { name: "Python and Django", where: "StudyChommie" },
    { name: "PostgreSQL and Supabase", where: "FelonzoBuy data and image storage" },
    { name: "REST APIs", where: "FelonzoBuy" },
    {
      name: "AI agents and language models",
      where: "SmartStock AI, and StudyChommie classrooms",
    },
    { name: "Interface design", where: "The Felonzo Fireplaces website, and the product screens" },
    { name: "Deployment", where: "Render for the API, EAS for the Android build" },
    { name: "Git and GitHub", where: "The public source" },
  ],
} as const;

/**
 * The only colours on the page. Components read these.
 * Navy field, slate for secondary text, one blue for links, buttons and the hero.
 */
export const palette = {
  bg: "#0b1220",
  raised: "#111a2e",
  card: "#162033",
  ink: "#f8fafc",
  secondary: "#94a3b8",
  muted: "#7d8da3",
  line: "rgba(148, 163, 184, 0.22)",
  accent: "#3b82f6",
  accentHover: "#60a5fa",
  accentInk: "#0b1220",
  slate: "#334155",
  slateMid: "#475569",
} as const;

export function applyPalette() {
  const root = document.documentElement;
  const tokens: Record<string, string> = {
    "--bg": palette.bg,
    "--raised": palette.raised,
    "--card": palette.card,
    "--ink": palette.ink,
    "--secondary": palette.secondary,
    "--muted": palette.muted,
    "--line": palette.line,
    "--accent": palette.accent,
    "--accent-hover": palette.accentHover,
    "--accent-ink": palette.accentInk,
    "--slate": palette.slate,
    "--slate-mid": palette.slateMid,
  };
  for (const [name, value] of Object.entries(tokens)) {
    root.style.setProperty(name, value);
  }
}

export type ListingArt = "grate" | "bicycle" | "repair" | "tutor";

export type Project =
  | {
      id: string;
      name: string;
      kind: string;
      body: string;
      stack: string;
      href: string;
      linkLabel: string;
      caption: string;
      preview: "fireplace";
      scene: {
        name: string;
        line: string;
        place: string;
      };
    }
  | {
      id: string;
      name: string;
      kind: string;
      body: string;
      stack: string;
      href: string;
      linkLabel: string;
      caption: string;
      preview: "phone";
      scene: {
        count: string;
        listings: {
          title: string;
          category: string;
          location: string;
          price: number;
          unit: "fixed" | "from" | "hour";
          art: ListingArt;
        }[];
      };
    }
  | {
      id: string;
      name: string;
      kind: string;
      body: string;
      stack: string;
      href: string;
      linkLabel: string;
      caption: string;
      preview: "whatsapp";
      scene: {
        title: string;
        agents: string[];
        active: string;
        messages: { side: "shop" | "agent"; agent?: string; text: string }[];
      };
    }
  | {
      id: string;
      name: string;
      kind: string;
      body: string;
      stack: string;
      href: string;
      linkLabel: string;
      caption: string;
      preview: "classroom";
      scene: {
        room: string;
        mark: string;
        lessons: { day: string; title: string; test?: boolean }[];
        board: { name: string; score: string }[];
      };
    };

export const projects: Project[] = [
  {
    id: "felonzo-fireplaces",
    name: "Felonzo Fireplaces",
    kind: "The business he runs",
    body: "Felonzo Fireplaces is his company. He redesigned the website. The frame is a study of that page: the name, the city, and a hearth seen from the front.",
    stack: "Website",
    href: "",
    linkLabel: "",
    caption: "A study of the business site, drawn for this page",
    preview: "fireplace",
    scene: {
      name: "Felonzo",
      line: "Fireplaces",
      place: "Johannesburg",
    },
  },
  {
    id: "felonzobuy",
    name: "FelonzoBuy",
    kind: "South African marketplace",
    body: "An Expo and React Native app, with an Express and Postgres API on Supabase, deployed on Render. Sign-in uses JWT. Listing images go to storage. Sellers go through a KYC flow. An Android build is packaged for testers with EAS.",
    stack: "Expo · React Native · Express · Postgres · Supabase · Render",
    href: "https://github.com/makuyana/felonzoBuy",
    linkLabel: "Source on GitHub",
    caption: "Browse, with the demo listings from the repo. Prices are the seed prices",
    preview: "phone",
    scene: {
      count: "4 listed",
      listings: [
        {
          title: "Cast-iron grate",
          category: "Home",
          location: "Johannesburg",
          price: 450,
          unit: "fixed",
          art: "grate",
        },
        {
          title: "City bicycle",
          category: "Sports",
          location: "Johannesburg",
          price: 1800,
          unit: "fixed",
          art: "bicycle",
        },
        {
          title: "Leak repair",
          category: "Plumbing",
          location: "Pretoria",
          price: 350,
          unit: "from",
          art: "repair",
        },
        {
          title: "Maths tutoring",
          category: "Tutoring",
          location: "Pretoria",
          price: 200,
          unit: "hour",
          art: "tutor",
        },
      ],
    },
  },
  {
    id: "smartstock",
    name: "SmartStock AI",
    kind: "Assistant for small shops",
    body: "A WhatsApp-first system for South African small shops. Intake, inventory, invoices, forecasting, insights, and growth each have an agent. An orchestrator coordinates them. The shop owner stays in the chat.",
    stack: "AI agents · WhatsApp",
    href: "",
    linkLabel: "",
    caption: "A sample thread. Not a live shop",
    preview: "whatsapp",
    scene: {
      title: "SmartStock",
      active: "Growth",
      agents: [
        "Orchestrator",
        "Intake",
        "Inventory",
        "Invoices",
        "Forecasting",
        "Insights",
        "Growth",
      ],
      messages: [
        { side: "shop", text: "How many 2kg maize meal bags are left?" },
        { side: "agent", agent: "Orchestrator", text: "Sending this to inventory." },
        {
          side: "agent",
          agent: "Inventory",
          text: "12 bags on the shelf. The reorder line is 8.",
        },
        { side: "shop", text: "Draft a short weekend promo for maize meal." },
        {
          side: "agent",
          agent: "Growth",
          text: "Weekend maize meal, R\u00a02 off a 2kg bag, while the shelf holds.",
        },
      ],
    },
  },
  {
    id: "studychommie",
    name: "StudyChommie",
    kind: "Student community",
    body: "A Django community. Study rooms and classes, shared papers, books and projects, a teammate finder, and a marketplace priced in rands. An AI-hosted classroom turns a syllabus into a week of lessons, a test and a leaderboard.",
    stack: "Django · Python",
    href: "https://github.com/makuyana/StudyChommie",
    linkLabel: "Source on GitHub",
    caption:
      "Preview of a hosted classroom for the COS1511 room in the demo seed. Scores are a sample, not a live board",
    preview: "classroom",
    scene: {
      room: "Intro to Programming",
      mark: "COS1511",
      lessons: [
        { day: "Mon", title: "Variables" },
        { day: "Tue", title: "Conditions" },
        { day: "Wed", title: "Loops and a running total" },
        { day: "Thu", title: "Functions" },
        { day: "Fri", title: "Test on the loop trace", test: true },
      ],
      board: [
        { name: "Thandi Mokoena", score: "27" },
        { name: "Lerato Dlamini", score: "24" },
        { name: "Sipho Ndlovu", score: "21" },
        { name: "Aisha Patel", score: "19" },
      ],
    },
  },
];

export function formatRand(value: number, unit: "fixed" | "from" | "hour" = "fixed") {
  const grouped = Math.abs(Math.round(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  const amount = `R\u00a0${grouped}`;
  if (unit === "from") return `From ${amount}`;
  if (unit === "hour") return `${amount} / hour`;
  return amount;
}
