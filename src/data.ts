export type Work = {
  id: string;
  name: string;
  tags: string[];
  image: string;
  year: string;
  role: string;
  summary: string;
  highlights: string[];
  external?: string;
  externalLabel?: string;
  repo?: string;
  noFrame?: boolean;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  logo: string;
  logoBg: string;
  logoPad?: string;
  bullets: string[];
  chips: string[];
  shots: string[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export const profile = {
  name: "Shariyar Nasim",
  role: "Developer",
  company: "VisaMOTion",
  location: "Dhaka, Bangladesh",
  timezone: "UTC+6",
  email: "visamotion365@gmail.com",
  github: "https://github.com/snbwallet365-ops",
  whatsapp: "https://wa.me/12039936052",
  tagline: "Visa-tech products: agency CRMs, eVisa platforms, AI assistants and native iOS apps.",
};

export const socials = [
  {
    label: "GitHub",
    handle: "All repositories on GitHub",
    href: "https://github.com/snbwallet365-ops",
    bg: "#16161a",
    fg: "#ffffff",
    short: "GH",
  },
  {
    label: "WhatsApp",
    handle: "Message me on WhatsApp",
    href: "https://wa.me/12039936052",
    bg: "#25d366",
    fg: "#ffffff",
    short: "Wa",
  },
  {
    label: "Mail",
    handle: "Email me directly",
    href: "mailto:visamotion365@gmail.com",
    bg: "#0a7aff",
    fg: "#ffffff",
    short: "@",
  },
  {
    label: "Telegram",
    handle: "Message on Telegram",
    href: "https://t.me/visamotion",
    bg: "#2aabee",
    fg: "#ffffff",
    short: "Tg",
  },
  {
    label: "X",
    handle: "Posts on X",
    href: "https://x.com/visamotion365",
    bg: "#16161a",
    fg: "#ffffff",
    short: "X",
  },
];

export const works: Work[] = [
  {
    id: "first-fly-crm",
    name: "First Fly CRM",
    tags: ["Visa CRM", "Web app", "Two portals"],
    image: "/assets/work/first-fly-crm.webp",
    year: "2026",
    role: "Product engineering · Full stack",
    summary:
      "A visa agency CRM with two portals: a Super Admin who sees every country, and country agents who only see their own desk. Clients move through a real pipeline, passports are read with in-browser OCR, documents follow a per-country checklist, and every action is enforced on the server.",
    highlights: [
      "Server-enforced roles: agent passcode pad, 403 on other countries",
      "Passport MRZ OCR autofill with the image stored on the record",
      "Device-driven layout: real mobile app, iPad version, desktop version",
    ],
    external: "https://firstfly-crm.vercel.app",
    externalLabel: "Live app",
    repo: "https://github.com/snbwallet365-ops/first-fly-crm",
  },
  {
    id: "axiom-visa",
    name: "Axiom Visa",
    tags: ["eVisa platform", "180 destinations", "Tracking"],
    image: "/assets/work/axiom-visa.webp",
    year: "2026",
    role: "Product engineering · Front end",
    summary:
      "A global eVisa storefront covering 180 countries and territories: visa type, fee and processing time per destination, a dossier tray that collects applications, and a live track view for submitted references.",
    highlights: [
      "180-country directory with per-destination visa rules",
      "Dossier tray and multi-step application collection",
      "Live status tracking built into the storefront",
    ],
    external: "https://axiom-visa.vercel.app",
    externalLabel: "Live app",
  },
  {
    id: "visahobe-os",
    name: "VisaHOBe OS",
    tags: ["Agent workspace", "Web app"],
    image: "/assets/work/visahobe-os.webp",
    year: "2026",
    role: "Product engineering · Full stack",
    summary:
      "The internal workspace the visa team works in every day: chat, inbox, case board, agents, workflows and skills in one sidebar. Every surface shares the same data, so a case moves once and everyone sees it.",
    highlights: [
      "Sidebar workspace with chat, inbox, board and workflows",
      "Shared case data across every panel",
      "Built for daily agency operations, not a demo",
    ],
    external: "https://visahobe-os-visamotion.vercel.app",
    externalLabel: "Live app",
    noFrame: true,
  },
  {
    id: "visahobe-ai",
    name: "VisaHOBe AI",
    tags: ["AI assistant", "Visa support"],
    image: "/assets/work/visahobe-ai.webp",
    year: "2026",
    role: "Product engineering · AI",
    summary:
      "A visa assistant in the shape people already know how to use: one input, real answers, deep research on demand. It answers visa questions, walks applicants through requirements and keeps every conversation on the device.",
    highlights: [
      "Conversational visa guidance with deep research mode",
      "Answers grounded in the agency knowledge base",
      "Chat history stored on the device",
    ],
    external: "https://visahobe-chat.vercel.app",
    externalLabel: "Live app",
  },
  {
    id: "visahobe-agents",
    name: "VisaHOBe Agents",
    tags: ["AI agents", "Multi-agent"],
    image: "/assets/work/visahobe-agents.webp",
    year: "2026",
    role: "Product engineering · AI agents",
    summary:
      "A light team of four visa agents, each with one job: Visa Scout finds the route, Doc Doctor checks documents, Track Master watches the application and Payment Pal handles fees. A single orchestrator hands work between them.",
    highlights: [
      "Four specialised agents with clear handoffs",
      "Document checks and application tracking in one thread",
      "Runs as an installable PWA on phone and desktop",
    ],
    external: "https://visahobe-ai-app-visamotion.vercel.app",
    externalLabel: "Live app",
  },
  {
    id: "nspace-visa",
    name: "Nspace Visa",
    tags: ["Agency site", "BDT pricing"],
    image: "/assets/work/nspace-visa.webp",
    year: "2026",
    role: "Product engineering · Front end",
    summary:
      "A Bangladeshi visa agency site priced in taka, written for local applicants: 46+ destinations for a BD passport, flight preview before booking, live visa tracking and a careers desk.",
    highlights: [
      "Bangladeshi passport route list with BDT pricing",
      "Track visa by reference from the homepage",
      "Flight preview next to every destination",
    ],
    external: "https://nspace-visa.vercel.app",
    externalLabel: "Live app",
  },
  {
    id: "nspace-studio",
    name: "N Space Studio",
    tags: ["AI agent studio", "Liquid glass"],
    image: "/assets/work/nspace-studio.webp",
    year: "2025",
    role: "Product engineering · UI systems",
    summary:
      "An AI agent studio with a sidebar workspace and an Apple liquid-glass surface language: bots, projects and runs in one place, built to feel native rather than like a web page in a frame.",
    highlights: [
      "Liquid-glass surface system across every screen",
      "Sidebar workspace with bots, projects and runs",
      "Smooth first load and 60fps motion",
    ],
    external: "https://grokbot-rosy.vercel.app",
    externalLabel: "Live app",
  },
  {
    id: "nspace-agency",
    name: "NSpace Agency DAM",
    tags: ["Digital assets", "AI search"],
    image: "/assets/work/nspace-agency.webp",
    year: "2026",
    role: "Product engineering · Full stack",
    summary:
      "An AI-powered digital asset management platform for agencies: every file indexed, searchable in plain language and shared with clients without a folder tree in sight.",
    highlights: [
      "AI tagging and natural-language asset search",
      "Client-ready share surfaces",
      "Upload, review and approve in one flow",
    ],
    external: "https://nspace-dam.vercel.app",
    externalLabel: "Live app",
  },
  {
    id: "luna-agent",
    name: "Luna Agent",
    tags: ["Agent workspace", "Multi-agent"],
    image: "/assets/work/luna-agent.webp",
    year: "2026",
    role: "Product engineering · AI",
    summary:
      "An agent workspace that switches between a single assistant and a multi-agent workflow. One conversation, a real workflow behind it, and a history that survives the session.",
    highlights: [
      "Single-agent and multi-agent modes in one workspace",
      "Visible workflow stages while the agent works",
      "Conversation history tied to the account",
    ],
    external: "https://luna-agent-eta.vercel.app",
    externalLabel: "Live app",
  },
  {
    id: "visa-sentinel",
    name: "Visa Sentinel",
    tags: ["Browser agent", "Automation"],
    image: "/assets/work/visa-sentinel.webp",
    year: "2026",
    role: "Product engineering · Automation",
    summary:
      "A browser agent that watches visa portals instead of people refreshing them. You hand it a page and a reference; it checks the ten portals that matter and reports the moment something changes.",
    highlights: [
      "Ten portals armed and watched continuously",
      "Playwright browser automation behind the UI",
      "Change alerts instead of manual refresh",
    ],
    external: "https://visa-sentinel.vercel.app",
    externalLabel: "Live app",
  },
];

export const testimonials: Testimonial[] = [];

export const steps = [
  {
    n: "01",
    title: "Scope & route",
    short: "What the agency actually needs, and which routes it sells.",
    body: "Which countries you process, what each route needs and where cases stall today. That becomes a written scope.",
    bullets: ["Country and visa-type list", "Written scope and build order"],
    accent: "#ffe600",
  },
  {
    n: "02",
    title: "Blueprint",
    short: "Screens, roles and data modelled before any code.",
    body: "Portals, roles and permissions first, then the data model: clients, cases, documents, applications, payments.",
    bullets: ["Portal and role map", "Database schema"],
    accent: "#16cafd",
  },
  {
    n: "03",
    title: "Build in the open",
    short: "A working build you can open on your phone from week one.",
    body: "Real screens on a real database, live from week one. You test on your phone, I fix the same day.",
    bullets: ["Live URL from week one", "Phone, iPad and desktop"],
    accent: "#ff2e93",
  },
  {
    n: "04",
    title: "Real integrations",
    short: "Passport OCR, WhatsApp, payments and email, wired to the app.",
    body: "The parts that make it a real app: passport OCR, the WhatsApp Business inbox, payments and status emails.",
    bullets: ["Passport MRZ OCR", "WhatsApp Business inbox"],
    accent: "#34d1a4",
  },
  {
    n: "05",
    title: "Launch & keep building",
    short: "Live, backed up, and improved on a schedule.",
    body: "Live on your own domain, repo in your GitHub, backed up. Then a short list of what ships next.",
    bullets: ["Custom domain and repo", "Database backups"],
    accent: "#0a7aff",
  },
];

export const services = [
  {
    id: "visa-crm",
    label: "Visa agency CRM",
    blurb: "One system for clients, cases, documents and staff, built for how an agency really works.",
    items: [
      "Super Admin and country agent portals",
      "Client pipeline with real stages",
      "Per-country document checklists",
    ],
    outcome: "Your whole agency in one app.",
  },
  {
    id: "evisa",
    label: "eVisa platform",
    blurb: "A destination-first storefront: countries, visa types, fees and live tracking.",
    items: [
      "Destination and visa-type database",
      "Fees and processing times per route",
      "Application collection and tracking",
    ],
    outcome: "A storefront that takes applications.",
  },
  {
    id: "ai-assistant",
    label: "AI visa assistant",
    blurb: "An assistant that answers visa questions from your own knowledge base, not the open web.",
    items: [
      "Answers grounded in agency documents",
      "Document checks before submission",
      "Escalation to a human officer",
    ],
    outcome: "Fewer repeated questions, faster replies.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp automation",
    blurb: "The agency WhatsApp Business inbox inside the app, with real status updates going out.",
    items: [
      "Meta Cloud API connection",
      "Inbound messages in the CRM inbox",
      "Status updates sent automatically",
    ],
    outcome: "Client chats next to the case.",
  },
  {
    id: "ios",
    label: "Native iOS app",
    blurb: "A real Apple app in SwiftUI, not a website in a wrapper.",
    items: [
      "SwiftUI and SwiftData, iOS 17+",
      "Same data as the web app",
      "Push notifications for case changes",
    ],
    outcome: "Your staff app on the App Store.",
  },
];

export const photos = [
  { src: "/assets/work/first-fly-crm.webp", caption: "First Fly CRM · agency desk" },
  { src: "/assets/work/axiom-visa.webp", caption: "Axiom Visa · 180 destinations" },
  { src: "/assets/work/visahobe-os.webp", caption: "VisaHOBe OS · agent workspace" },
  { src: "/assets/work/visahobe-agents.webp", caption: "VisaHOBe Agents · four desks" },
  { src: "/assets/work/nspace-agency.webp", caption: "NSpace Agency · asset search" },
  { src: "/assets/work/visa-sentinel.webp", caption: "Visa Sentinel · portal watch" },
];

export const experience: Experience[] = [
  {
    id: "click",
    company: "Click Marketing",
    role: "Founder, Director & CEO",
    location: "Ashulia, Savar, Dhaka",
    period: "Dec 2020 to now",
    logo: "/assets/logo.svg",
    logoBg: "#ee3a12",
    bullets: ["Founded and run a digital marketing company from Ashulia, Savar."],
    chips: ["Marketing", "Leadership"],
    shots: ["/assets/work/first-fly-crm.webp", "/assets/work/axiom-visa.webp"],
  },
  {
    id: "eoc",
    company: "Easy Online Care",
    role: "Founder, Director & CEO",
    location: "Savar, Dhaka",
    period: "Oct 2020 to now",
    logo: "/assets/logo.svg",
    logoBg: "#e8452c",
    bullets: ["Founded and lead Easy Online Care, an online service company in Savar."],
    chips: ["Online services", "Leadership"],
    shots: ["/assets/work/visahobe-os.webp", "/assets/work/visahobe-agents.webp"],
  },
  {
    id: "gangdom",
    company: "GangDom",
    role: "Founder, Director & CEO",
    location: "Savar, Dhaka",
    period: "Jul 2020 to now",
    logo: "/assets/logo.svg",
    logoBg: "#f0480f",
    bullets: ["Founded and lead GangDom, building the company from Savar."],
    chips: ["Founder", "Operations"],
    shots: ["/assets/work/nspace-agency.webp", "/assets/work/visa-sentinel.webp"],
  },
  {
    id: "reporter",
    company: "জাতীয় দৈনিক সমাচার দর্পন",
    role: "Staff Reporter",
    location: "Bangladesh",
    period: "Jan 2020 to now",
    logo: "/assets/logo.svg",
    logoBg: "#9aa6d6",
    bullets: ["Staff reporter at a national daily newspaper."],
    chips: ["Journalism", "Reporting"],
    shots: ["/assets/work/nspace-visa.webp", "/assets/work/nspace-studio.webp"],
  },
  {
    id: "freelancer",
    company: "Freelancer",
    role: "Graphic Designer & Illustrator",
    location: "New York City, USA (remote)",
    period: "Jan 2017 to now",
    logo: "/assets/logo.svg",
    logoBg: "#0b0b0f",
    bullets: ["Graphic design and illustration for international clients on Freelancer."],
    chips: ["Graphic design", "Illustration"],
    shots: ["/assets/work/nspace-studio.webp", "/assets/work/axiom-visa.webp"],
  },
  {
    id: "fiverr",
    company: "Fiverr",
    role: "Web Site Designer",
    location: "Savar, Dhaka",
    period: "Jan 2016 to now",
    logo: "/assets/logo.svg",
    logoBg: "#0d5b2a",
    bullets: ["Website design for clients worldwide, the start of the developer journey."],
    chips: ["Web design", "Freelance"],
    shots: ["/assets/work/first-fly-crm.webp", "/assets/work/visahobe-os.webp"],
  },
];

export const skills = [
  "Product engineering",
  "Full-stack web apps",
  "AI agent workflows",
  "Visa systems",
  "Passport OCR",
  "Native iOS (SwiftUI)",
];

export const tools = [
  { name: "React", color: "#61dafb" },
  { name: "Next.js", color: "#16161a" },
  { name: "TypeScript", color: "#3178c6" },
  { name: "Tailwind", color: "#38bdf8" },
  { name: "Postgres", color: "#336791" },
  { name: "Vercel", color: "#000000" },
];

export const faqs = [
  {
    q: "What do you build?",
    a: "Visa-tech products: agency CRMs, eVisa storefronts, AI assistants and native iOS apps. Ten are live and clickable here.",
  },
  {
    q: "Can I open the apps here?",
    a: "Yes. Every card opens the real app inside this page, running live.",
  },
  {
    q: "Do you only work with visa agencies?",
    a: "Mostly. The same systems fit any business that runs on cases, documents and client updates.",
  },
  {
    q: "How do we start?",
    a: "Send the brief below or message me on WhatsApp. You get a written scope before any invoice.",
  },
];

export const cities = [
  { name: "New York", x: 25, y: 36 },
  { name: "London", x: 46, y: 30 },
  { name: "Dubai", x: 61, y: 45 },
  { name: "Dhaka", x: 70, y: 51 },
  { name: "Singapore", x: 74, y: 61 },
  { name: "Sydney", x: 84, y: 74 },
];

export const posts = [
  {
    category: "Visa CRM",
    title: "Two portals, one database",
    read: "5 min read",
    date: "Nov 2026",
    excerpt:
      "A Super Admin who sees every country and an agent who sees only their own desk. The hard part is not the UI, it is enforcing that on the server.",
    body: "Every request carries a session, and every query is scoped by the role attached to that session before it reaches Postgres. An agent asking for another country's clients gets a 403, not an empty list. The UI hides what a role cannot use, but the server decides. That one rule is why an agency can add staff without adding risk.",
  },
  {
    category: "Documents",
    title: "Reading passports in the browser",
    read: "4 min read",
    date: "Oct 2026",
    excerpt:
      "Passport autofill without sending a document to a third party: MRZ parsing, downscaled image, one write to the record.",
    body: "The two MRZ lines at the bottom of a passport carry name, number, nationality, date of birth and expiry in a fixed format. Parsing them in the browser means no upload round trip and no third-party OCR bill, and the officer sees the extracted fields next to the image before saving. A downscaled copy of the photo is stored with the client record for review.",
  },
  {
    category: "WhatsApp",
    title: "An agency inbox, not a personal one",
    read: "6 min read",
    date: "Nov 2026",
    excerpt:
      "Client conversations belong to the agency number, land in the CRM, and never touch anyone's personal WhatsApp.",
    body: "The WhatsApp Business Cloud API delivers inbound messages to a webhook, which stores them against the sender and shows them in the CRM inbox. Replies go back out through the same number, so a conversation stays with the case even when the officer changes. The admin decides which agents can reply.",
  },
  {
    category: "Delivery",
    title: "Live from week one",
    read: "3 min read",
    date: "Sep 2026",
    excerpt:
      "Every build gets a real URL early. Feedback on a live phone beats feedback on a slide, every single time.",
    body: "I deploy the first working screen to Vercel in the first week and keep deploying as it grows. You open it on your own phone, in your own language, with your own data, and the feedback is specific. The repo stays in your GitHub, so nothing is locked to me.",
  },
];
