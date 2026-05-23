export const SECTIONS = [
  "hero",
  "about",
  "experience",
  "work",
  "spotlight",
  "experimental",
  "stack",
  "services",
  "contact",
] as const;
export type SectionId = (typeof SECTIONS)[number];

export const SOCIAL_LINKS = {
  email: "rawatvikas17jan@gmail.com",
  github: "https://github.com/vikasRawat17",
  githubLabel: "github.com/vikasRawat17",
  linkedin: "https://www.linkedin.com/in/vikassinghrawat17",
  linkedinLabel: "linkedin.com/in/vikassinghrawat17",
  leetcode: "https://leetcode.com/u/KILLkid69/",
  leetcodeLabel: "leetcode.com/u/KILLkid69",
  resume: "/resume.pdf",
} as const;

export interface Project {
  num: string;
  title: string;
  pitch: string;
  role: string;
  tags: string[];
  year: string;
  url?: string;
  landing?: string;
  image?: string;
  thumbClass: string;
  thumbTag: string;
  highlights: string[];
}

export const PROJECTS: Project[] = [
  {
    num: "/01",
    title: "ColdStats",
    pitch: "AI cold-outreach analytics. Connect every sending platform, surface what's working, automate the rest — without opening another tab.",
    role: "Full-stack · founding engineer",
    tags: ["Next.js", "Node.js", "TypeScript", "MongoDB", "AI"],
    year: "2025 — present",
    url: "https://app.coldstats.ai",
    landing: "https://coldstats.ai",
    image: "/projects/coldstats.png",
    thumbClass: "thumb-1",
    thumbTag: "SaaS · Analytics",
    highlights: [
      "Built end-to-end from empty repo — backend, frontend, infra.",
      "Multi-platform connectors: EmailBison, ReachInbox, Instantly, SmartLead.",
      "Campaign performance, response distribution, scheduled-email engine.",
      "AI monitoring + real-time alerts on deliverability shifts.",
    ],
  },
  {
    num: "/02",
    title: "ReachInbox",
    pitch: "AI cold-email platform powering 500M+ sent emails and $2.5B+ in pipeline. Lead enrichment, warmup, and unified inbox at scale.",
    role: "Frontend engineer",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    year: "2024 — 2025",
    url: "https://app.reachinbox.ai",
    landing: "https://reachinbox.ai",
    image: "/projects/reachinbox.png",
    thumbClass: "thumb-2",
    thumbTag: "SaaS · Outreach",
    highlights: [
      "Shipped Enrich-with-AI flow for prospect data enrichment.",
      "Built Pre-warmup + Inbox-Placement flows for deliverability ops.",
      "Authored Tutorial Toolkit + Video Flow for in-app onboarding.",
      "Owned UI for high-traffic features touching tens of thousands of users.",
    ],
  },
  {
    num: "/03",
    title: "MailVerify",
    pitch: "Email verification tooling inside the Outbox Labs suite. Validation, bounce protection, list hygiene.",
    role: "Bug fixes + support",
    tags: ["React", "Node.js", "TypeScript"],
    year: "2024 — 2025",
    image: "/projects/mailverify.png",
    thumbClass: "thumb-4",
    thumbTag: "Tool · Email",
    highlights: [
      "Triaged production issues across the verification pipeline.",
      "Patched UI regressions and edge cases in the validation flow.",
    ],
  },
  {
    num: "/04",
    title: "Zapamail",
    pitch: "Mailbox provisioning and management automation inside the Outbox Labs ecosystem.",
    role: "Bug fixes + support",
    tags: ["React", "Node.js", "TypeScript"],
    year: "2024 — 2025",
    image: "/projects/zapmail.png",
    thumbClass: "thumb-5",
    thumbTag: "Tool · Mailbox",
    highlights: [
      "Stabilised customer-reported bugs across mailbox flows.",
      "Supported feature work alongside core product engineers.",
    ],
  },
];

export interface SpotlightShot {
  src: string;
  caption: string;
  hint: string;
}

export interface Spotlight {
  title: string;
  tagline: string;
  pitch: string;
  details: string[];
  features: { title: string; body: string }[];
  tags: string[];
  year: string;
  url: string;
  landing: string;
  hero: SpotlightShot;
  gallery: SpotlightShot[];
}

export const SPOTLIGHT: Spotlight = {
  title: "PostMagnet",
  tagline: "An AI content studio for LinkedIn — built end-to-end, by me.",
  pitch:
    "PostMagnet is a complete product I designed, built, and shipped on my own. AI post generation, a chat-driven editor, a drag-and-drop content calendar, and a unified analytics layer for founders, creators, and marketing teams. This isn't a feature inside someone else's product — it's a full SaaS, alone, from empty repo to live app.",
  details: [
    "Solo end-to-end ownership: schema, backend, frontend, auth, billing, deployment, design.",
    "Conversational AI editor instead of a traditional form — remembers context across sessions.",
    "Multi-platform publishing: LinkedIn, X, Reddit, all from a single composer.",
    "Visual content calendar with drag-and-drop scheduling and idea pipeline.",
    "Analytics dashboard with content-mix breakdown, post performance, and reply tracking.",
  ],
  features: [
    {
      title: "AI editor that remembers you",
      body: "Chat-driven post composer with persistent context. Hooks, ideas, and full posts in your voice — not generic templates.",
    },
    {
      title: "Drag-and-drop calendar",
      body: "Visual scheduler with idea queue, drafts, and one-click move-to-date. Built for the way creators actually plan.",
    },
    {
      title: "Multi-platform publishing",
      body: "Write once, format automatically for LinkedIn's professional feed, X's short form, and Reddit's community tone.",
    },
    {
      title: "Real metrics, not vanity charts",
      body: "Content-mix analytics, performance trends, and reply tracking that tell you what's actually moving the needle.",
    },
  ],
  tags: ["Next.js", "TypeScript", "Tailwind", "Node.js", "MongoDB", "AI"],
  year: "2025 — present",
  url: "https://app.postmagnet.co",
  landing: "https://postmagnet.co",
  hero: {
    src: "/projects/postmagnet-dashboard.png",
    caption: "Dashboard",
    hint: "Daily metrics + content mix at a glance.",
  },
  gallery: [
    {
      src: "/projects/postmagnet-landing.png",
      caption: "Landing page",
      hint: "The pitch surface — postmagnet.co.",
    },
    {
      src: "/projects/postmagnet-calendar.png",
      caption: "Content calendar",
      hint: "Drag-and-drop scheduler across LinkedIn, X, Reddit.",
    },
    {
      src: "/projects/postmagnet-dark.png",
      caption: "Dark mode",
      hint: "Same product, low-light friendly.",
    },
  ],
};

export interface ExperimentalProject {
  title: string;
  pitch: string;
  status: "Live" | "In progress" | "Archived";
  tags: string[];
  year: string;
  url?: string;
  github?: string;
  highlights: string[];
}

export const EXPERIMENTAL_PROJECTS: ExperimentalProject[] = [
  {
    title: "SkillSwap",
    pitch: "MERN platform for trading skills. Real-time chat, matchmaking, JWT-secured APIs. Live with custom domain.",
    status: "Live",
    tags: ["MERN", "Socket.io", "JWT", "Render"],
    year: "Mar 2025",
    github: "https://github.com/vikasRawat17/skillswap",
    highlights: [
      "Real-time chat via Socket.io — sub-100ms latency for 95% of users.",
      "JWT + HTTP-only cookies + rate-limiting; cut unauthorised access by 90%.",
      "Framer Motion micro-interactions; +25% session time.",
    ],
  },
  {
    title: "Crypto Tracker",
    pitch: "Live market dashboard for tracking coins, watchlists, and price alerts. Personal trading companion.",
    status: "In progress",
    tags: ["Next.js", "TypeScript", "WebSockets"],
    year: "2026",
    github: "https://github.com/vikasRawat17/crypto-app",
    highlights: [
      "Streaming price feeds with reconnect-safe WebSocket layer.",
      "Watchlist persistence + chart sparklines per coin.",
    ],
  },
  {
    title: "Routine Management",
    pitch: "Task organiser with role-based access and email verification. Optimised for low-latency MongoDB reads.",
    status: "Archived",
    tags: ["MongoDB", "Express", "JWT", "Redux"],
    year: "Jan 2025",
    github: "https://github.com/vikasRawat17",
    highlights: [
      "MongoDB indexes + lean queries cut API latency by 40%.",
      "JWT + RBAC blocked 95% of unauthorised access attempts.",
      "Redux-persist sessions; bounce rate down 18%.",
    ],
  },
];

export interface StackChip {
  name: string;
  meta: string;
  tip?: string;
}

export interface StackCategory {
  title: string;
  count: number;
  chips: StackChip[];
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    title: "Daily drivers",
    count: 6,
    chips: [
      { name: "TypeScript", meta: "3y", tip: "Default for everything I ship." },
      { name: "Next.js", meta: "2y", tip: "App Router. Server actions. Route handlers." },
      { name: "React", meta: "3y", tip: "Hooks, suspense, server components." },
      { name: "Node.js", meta: "3y", tip: "API design, queues, integrations." },
      { name: "MongoDB", meta: "2y", tip: "Indexes earn their keep." },
      { name: "Tailwind", meta: "2y", tip: "Tokens over utilities." },
    ],
  },
  {
    title: "Comfortable with",
    count: 7,
    chips: [
      { name: "Express", meta: "2y", tip: "REST APIs, middleware pipelines." },
      { name: "Socket.io", meta: "1y", tip: "Real-time chat in SkillSwap." },
      { name: "MySQL", meta: "1y" },
      { name: "Firebase", meta: "1y", tip: "Auth + Firestore for quick prototypes." },
      { name: "Redux + Redux-Persist", meta: "2y" },
      { name: "Framer Motion", meta: "1y", tip: "Micro-interactions that earn their compute." },
      { name: "Render / EC2", meta: "1y", tip: "Deploy + custom domains via deSEC." },
    ],
  },
  {
    title: "Currently learning",
    count: 4,
    chips: [
      { name: "GSAP / ScrollTrigger", meta: "now", tip: "Scroll choreography for this very portfolio." },
      { name: "Three.js / R3F", meta: "now", tip: "Hero blob says hi." },
      { name: "System design", meta: "ongoing", tip: "Microservices, queues, scaling reads." },
      { name: "DSA in C++", meta: "ongoing", tip: "LeetCode grind in the background." },
    ],
  },
  {
    title: "Politely avoiding",
    count: 3,
    chips: [
      { name: "jQuery", meta: "—" },
      { name: "Webpack configs", meta: "—" },
      { name: "CSS-in-JS runtime", meta: "—" },
    ],
  },
];

export interface ExperienceNode {
  kind: "work" | "education" | "training";
  org: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
}

export const EXPERIENCE: ExperienceNode[] = [
  {
    kind: "work",
    org: "Outbox Labs",
    role: "Full-Stack Engineer",
    period: "Feb 2026 — Present",
    location: "Remote · India",
    bullets: [
      "Promoted from internship to full-time after shipping ColdStats from scratch.",
      "Driving the ColdStats roadmap: AI insights, multi-platform connectors, deliverability automation.",
      "Cross-functional with product, design, and data teams across the Outbox suite.",
    ],
  },
  {
    kind: "work",
    org: "Outbox Labs",
    role: "Full-Stack Engineering Intern",
    period: "Jul 2025 — Jan 2026",
    location: "Remote · India",
    bullets: [
      "Contributed to 6 production projects across the cold-email and outbound stack.",
      "Owned ColdStats end-to-end; shipped major frontend features into ReachInbox + PostMagnet.",
      "Onboarded into a fast-moving codebase touching tens of thousands of paying users.",
    ],
  },
  {
    kind: "training",
    org: "Coding Ninjas",
    role: "Full-Stack Web Development",
    period: "Apr 2024 — Apr 2025",
    bullets: [
      "Frontend + Backend tracks. Project-driven curriculum.",
      "Built the foundation that turned an M.Sc. graduate into a production engineer.",
    ],
  },
  {
    kind: "education",
    org: "Jaipur National University",
    role: "M.Sc. — 75%",
    period: "2021 — 2023",
    location: "Jaipur, Rajasthan",
    bullets: [
      "Transitioned out of the lab and into software through self-learning + hands-on builds.",
    ],
  },
];

export interface Service {
  title: string;
  pitch: string;
  bullets: string[];
}

export const SERVICES: Service[] = [
  {
    title: "Full-stack product engineering",
    pitch: "Build SaaS products end-to-end — schema, API, UI, deploy.",
    bullets: [
      "Greenfield projects (zero → production) like ColdStats.",
      "Next.js + Node.js + MongoDB / Postgres stacks.",
      "Auth, billing, integrations, deliverability, analytics.",
    ],
  },
  {
    title: "Frontend that ships",
    pitch: "Pixel-tight, accessible interfaces on top of complex backends.",
    bullets: [
      "React / Next.js with strict TypeScript.",
      "Design-system thinking — tokens, primitives, opinionated components.",
      "Performance budgets, real-device testing, motion that earns its frames.",
    ],
  },
  {
    title: "Backend + integrations",
    pitch: "API design, third-party plumbing, and the boring infra that keeps SaaS alive.",
    bullets: [
      "REST + WebSocket APIs, queue-backed jobs, webhook fan-out.",
      "Provider integrations (email, payments, analytics).",
      "JWT + role-based auth, rate-limiting, audit trails.",
    ],
  },
];

export const HERO_META = [
  { label: "Role", value: "Full-Stack Engineer" },
  { label: "Based", value: "Bangalore, India · IST" },
  { label: "Years", value: "2+ shipping" },
] as const;

export interface AboutStatusItem {
  key: string;
  val: string;
  accent?: boolean;
}

export const ABOUT_STATUS: AboutStatusItem[] = [
  { key: "Currently @", val: "Outbox Labs · Full-Time" },
  { key: "Open to", val: "Senior / mid full-stack roles", accent: true },
  { key: "Building", val: "ColdStats AI insights + automation layer" },
  { key: "Just shipped", val: "PostMagnet frontend · ReachInbox enrich flow" },
  { key: "Learning", val: "GSAP, R3F, system design at scale" },
];
