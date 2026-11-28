import type { LucideIcon } from "lucide-react";
import {
  Bot, Boxes, CalendarCheck, ClipboardCheck, Container, Database, Factory, Filter,
  GitBranch, Image as ImageIcon, KeyRound, MessageSquare, Radar, Receipt, ScanSearch,
  Server, ShieldCheck, Sparkles, Users, Utensils, Workflow, Home, Gauge,
} from "lucide-react";

export const contact = {
  email: "hirthicksrinivaasan2@gmail.com",
  github: "https://github.com/Hirthick17",
  linkedin: "https://www.linkedin.com/in/hirthick-srinivaasan-7b426b26b/",
  youtube: "https://www.youtube.com/@Hirthicks-Vision/shorts",
};

/** Only figures that can be backed up. Time-saved numbers are added once measured. */
export const proof = [
  { value: "3", label: "Operations systems built end to end" },
  { value: "10+", label: "Products shipped for clients and teams" },
  { value: "4", label: "Channels: WhatsApp, Instagram, web, dashboard" },
  { value: "93%", label: "Accuracy on a clinical vision model" },
];

export interface Capability { icon: LucideIcon; title: string; text: string }
export interface Step { icon: LucideIcon; title: string; text: string }

export interface System {
  id: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  summary: string;
  steps: Step[];
  capabilities: Capability[];
  replaces: { before: string; after: string }[];
  stack: string[];
  link?: { label: string; href: string };
}

export const systems: System[] = [
  {
    id: "aladdyn",
    name: "Aladdyn",
    tagline: "An AI customer assistant platform that businesses install on their own website and social channels.",
    image: "/images/aladdyn.jpg",
    imageAlt: "Analytics dashboard on a laptop",
    summary:
      "Businesses lose leads when nobody answers at 11 pm. Aladdyn learns a business from its own website, answers customers across web and social channels, and hands qualified conversations to the sales team. I owned the engineering behind it: data intake, the assistant, integrations, and the platform it runs on.",
    steps: [
      { icon: ScanSearch, title: "Learn the business", text: "A scraper reads the client's site and fills a vector database." },
      { icon: Filter, title: "Answer safely", text: "Conversation filtering keeps replies on-topic and on-brand." },
      { icon: MessageSquare, title: "Meet customers everywhere", text: "One assistant serves the website widget and Meta channels." },
      { icon: Users, title: "Hand off to sales", text: "Leads and conversations land in a built-in CRM." },
    ],
    capabilities: [
      { icon: Bot, title: "Multi-platform assistant", text: "Website chat plus Meta app channels from a single brain." },
      { icon: ImageIcon, title: "Image generation", text: "On-brand visuals generated inside the product." },
      { icon: Radar, title: "Session intelligence", text: "Umami-based browser sessions track what each visitor does." },
      { icon: Sparkles, title: "Personal recommendations", text: "Pop-ups chosen from a visitor's past events and conversations." },
      { icon: KeyRound, title: "Meta and Google approvals", text: "Meta app publishing, permission review and Google OAuth setup." },
      { icon: Database, title: "Postgres + vector store", text: "Structured data and embeddings behind every answer." },
      { icon: Container, title: "Unified microservices", text: "Services merged into one containerised run script with Postgres." },
      { icon: GitBranch, title: "CI/CD and deploys", text: "GitHub Actions pipelines, guarded pushes, Render deployments." },
    ],
    replaces: [
      { before: "Unanswered enquiries outside office hours", after: "Instant answers grounded in the business's own content" },
      { before: "Leads scattered across inboxes and DMs", after: "One CRM with every conversation attached" },
      { before: "Hand-deployed services that drift apart", after: "One container script and a CI/CD pipeline" },
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Vector DB", "Meta Graph API", "Google OAuth", "Umami", "Docker", "GitHub Actions", "Render"],
  },
  {
    id: "tellos",
    name: "TellOS for PGs",
    tagline: "A WhatsApp operations assistant for paying-guest owners, plus a booking page for students.",
    image: "/images/pg.jpg",
    imageAlt: "A furnished shared living room",
    summary:
      "A PG owner's month ends with a notebook, a calculator and arguments over the electricity bill. TellOS runs the PG from WhatsApp: it builds every tenant's bill, tracks meals and stays, turns purchase-bill photos into inventory, and lists the PG for students looking for a room near campus.",
    steps: [
      { icon: Home, title: "Set up once", text: "Floors, rooms and tenants; tenants join through a form." },
      { icon: CalendarCheck, title: "Track the month", text: "Meals, nights away and vacating notices, read from WhatsApp." },
      { icon: Receipt, title: "Bill in minutes", text: "Rent + EB share + mess per tenant, drafted for the owner to confirm." },
      { icon: Users, title: "Fill empty beds", text: "Verified PG profiles on a student booking page." },
    ],
    capabilities: [
      { icon: MessageSquare, title: "Owner assistant", text: "A 1-to-1 WhatsApp agent; drafts are held until the owner confirms." },
      { icon: Receipt, title: "EB split", text: "Room bill divided by occupants, last vs this month shown side by side." },
      { icon: Utensils, title: "Mess and inventory", text: "Weekly menu, dish ingredients, bill photos into expenses." },
      { icon: ShieldCheck, title: "Private by default", text: "Per-owner encryption for ID numbers, addresses and phones." },
    ],
    replaces: [
      { before: "A notebook and calculator at month-end", after: "Bills drafted from the month's real data" },
      { before: "Disputes over the electricity share", after: "Meter readings shown for both months" },
      { before: "Paying brokers to fill a bed", after: "A listing students actually search" },
    ],
    stack: ["Node.js", "TypeScript", "Express", "PostgreSQL", "React", "WhatsApp Cloud API", "Gemini", "NVIDIA NIM", "Render"],
    link: { label: "Live product", href: "https://tell-os.onrender.com" },
  },
  {
    id: "factory",
    name: "Factory Operations Assistant",
    tagline: "Plain-language answers about production quality, for people on the factory floor.",
    image: "/images/factory.jpg",
    imageAlt: "Engineer working in a manufacturing plant",
    summary:
      "On a factory floor, a quality question usually means finding a supervisor or someone who can query the database. This assistant lets operators ask on WhatsApp and managers ask on a dashboard, and both get the same verified answer from live production data.",
    steps: [
      { icon: MessageSquare, title: "Ask in plain words", text: "Operators message the assistant from WhatsApp." },
      { icon: Filter, title: "Classify intent", text: "A stacked classifier maps the question to one of 20 signals." },
      { icon: Database, title: "Query safely", text: "Each signal calls one parameterised SQL tool, never free-form SQL." },
      { icon: Gauge, title: "Answer or clarify", text: "Low confidence triggers a clarifying question, never a guess." },
    ],
    capabilities: [
      { icon: Workflow, title: "Shared tool registry", text: "The same tools serve WhatsApp and the dashboard REST API." },
      { icon: ClipboardCheck, title: "Confidence gate", text: "Lexical, entity and threshold checks before any answer." },
      { icon: Factory, title: "On-site and remote", text: "Floor staff and remote managers see identical answers." },
      { icon: Server, title: "LLM tool-calling", text: "NVIDIA NIM routes each question to the right tool." },
    ],
    replaces: [
      { before: "Walking over to find a supervisor", after: "A WhatsApp message to the assistant" },
      { before: "Waiting for someone to run a query", after: "A parameterised query, run instantly" },
      { before: "Different answers on different screens", after: "One tool registry behind every channel" },
    ],
    stack: ["Node.js", "NVIDIA NIM", "Tool calling", "MySQL", "WhatsApp Cloud API", "REST"],
  },
];

export type WorkCategory = "AI systems" | "Web" | "Research";

export interface Work {
  id: string;
  title: string;
  client: string;
  category: WorkCategory;
  image: string;
  summary: string;
  detail: string;
  stack: string[];
  stat?: { value: string; label: string };
  href?: string;
  github?: string;
  /** Shown instead of a code link when the source cannot be published. */
  privateNote?: string;
  size: "lg" | "md" | "sm";
  /** Pins the tile to the centre columns of the 4-column grid. */
  center?: boolean;
}

const gh = (repo: string) => `https://github.com/Hirthick17/${repo}`;

export const work: Work[] = [
  {
    id: "adrig",
    title: "Adrig AI Website",
    client: "AI services company",
    category: "Web",
    image: "/images/web3d.jpg",
    summary: "An enterprise site rebuilt as a full-screen, 3D story.",
    detail: "Every section is a pinned full-screen chapter with real-time 3D and scroll-driven motion.",
    stack: ["Next.js 15", "React Three Fiber", "Framer Motion", "Tailwind"],
    href: "https://adrig-website-redesign.vercel.app",
    github: gh("Adrig_Website_Redesign"),
    size: "lg",
    center: true,
  },
  {
    id: "support",
    title: "Customer Support Assistant",
    client: "Digital media agency",
    category: "AI systems",
    image: "/images/support.jpg",
    summary: "Answers customers on WhatsApp and Instagram from the agency's own knowledge.",
    detail:
      "A retrieval-augmented backend that grounds every reply in company data, with confidence and groundedness checks. Intent routing runs as a LangGraph state machine, and consultation bookings come straight from the chat.",
    stack: ["LangChain", "LangGraph", "Chroma", "NVIDIA NIM", "Webhooks"],
    privateNote: "Source code is not publicly shared because of copyright restrictions.",
    size: "md",
  },
  {
    id: "yadhra",
    title: "Yadhra Closet",
    client: "Women's fashion brand",
    category: "Web",
    image: "/images/fashion.jpg",
    summary: "A custom storefront that took a small fashion label online.",
    detail: "Product catalogue, orders and an admin side for the brand to run its own store, built and deployed for the client.",
    stack: ["React", "TypeScript", "Vite"],
    href: "https://yadhracloset.vercel.app",
    github: gh("Yadhra_closet"),
    size: "sm",
  },
  {
    id: "dockside",
    title: "Dockside Construction",
    client: "Construction company",
    category: "Web",
    image: "/images/construction.jpg",
    summary: "Stabilised a construction firm's web platform.",
    detail: "Traced and fixed the bugs that were blocking the platform, so the team could keep shipping.",
    stack: ["Debugging", "Web platform"],
    href: "https://demo-omega-snowy-93.vercel.app",
    github: gh("Dockside_Construction"),
    size: "sm",
  },
  {
    id: "zenvya",
    title: "Zenvya",
    client: "Creative studio",
    category: "Web",
    image: "/images/agency.jpg",
    summary: "The site for my own creative and web studio.",
    detail: "Brand, site and the studio's client-facing presence, designed and built in-house.",
    stack: ["WordPress", "Custom theme"],
    href: "https://zenvya.co.in/",
    size: "sm",
  },
  {
    id: "cervical",
    title: "Cervical Cancer Detection",
    client: "Clinical research",
    category: "Research",
    image: "/images/cervical.jpg",
    summary: "A cytology classifier with explanations doctors can check.",
    detail:
      "Two-stage fine-tuned EfficientNet-B3 across the Herlev and SIPaKMeD datasets, Cellpose single-cell segmentation with CLAHE, and Grad-CAM overlays. The decision threshold is tuned for clinical sensitivity.",
    stack: ["PyTorch", "EfficientNet-B3", "Cellpose", "Grad-CAM"],
    privateNote: "Source code is not publicly shared because of patent restrictions.",
    stat: { value: "93%", label: "detection accuracy" },
    size: "md",
  },
  {
    id: "medsum",
    title: "MedSum FaCTS",
    client: "Clinical NLP research",
    category: "Research",
    image: "/images/medsum.jpg",
    summary: "Fact-constrained, traceable summaries of clinical reports.",
    detail: "A clinical fact extractor and fine-tuned summariser where every sentence in the summary traces back to the source report.",
    stack: ["Python", "LLM fine-tuning", "Clinical NLP"],
    github: gh("MedicalReportLLMSummarisation"),
    size: "sm",
  },
  {
    id: "liraza",
    title: "Liraza",
    client: "GDG Flutter Sprint",
    category: "AI systems",
    image: "/images/liraza.jpg",
    summary: "An emotional companion app you talk to every day. It tracks your mood as you chat.",
    detail: "Detects emotional trends from chat and gives personal feedback for stress management.",
    stack: ["Flutter", "LLM"],
    stat: { value: "Top 40", label: "of 200+ teams" },
    github: gh("FlutterSprint_Liraza"),
    size: "sm",
  },
  {
    id: "safeguard",
    title: "SafeGuard",
    client: "Child safety",
    category: "AI systems",
    image: "/images/safeguard.jpg",
    summary: "A browser extension that filters abusive feeds for children.",
    detail: "Screens social media content in the browser before it reaches a child.",
    stack: ["Browser extension", "JavaScript", "ML"],
    github: gh("Childsafety_Extension"),
    size: "sm",
  },
  {
    id: "pdf",
    title: "PDF to JSON Extractor",
    client: "E-commerce marketplaces",
    category: "AI systems",
    image: "/images/pdf.jpg",
    summary: "Turns supplier PDFs into clean JSON product attributes for marketplace listings.",
    detail: "Open-source models extract structured attributes from enterprise documents, ready for listing.",
    stack: ["Python", "Open-source LLMs", "PDF parsing"],
    github: gh("Pdf-Extractor"),
    size: "sm",
  },
  {
    id: "dining",
    title: "Dining Booking System",
    client: "Restaurants",
    category: "AI systems",
    image: "/images/dining.jpg",
    summary: "Restaurant booking software with a chatbot that answers from the live database.",
    detail: "A Gemini-assisted chatbot reads real booking data to answer customer questions and take reservations.",
    stack: ["Gemini", "Node.js", "Database"],
    github: gh("Dining_Booking_System"),
    size: "sm",
  },
];

export const process = [
  { icon: ScanSearch, title: "Find the bottleneck", text: "I sit with the people doing the work and find where hours disappear." },
  { icon: Workflow, title: "Map the flow", text: "Who does what, what information moves where, and what gets checked." },
  { icon: Boxes, title: "Build the system", text: "AI only where judgement is needed; plain, tested code everywhere else." },
  { icon: Gauge, title: "Ship and measure", text: "Deployed on the channels your team already uses, then measured." },
];

/** `logo` is a Simple Icons slug, rendered in one colour. */
export const stack: { group: string; items: { name: string; logo?: string }[] }[] = [
  {
    group: "AI & ML",
    items: [
      { name: "LangChain", logo: "langchain" }, { name: "PyTorch", logo: "pytorch" }, { name: "TensorFlow", logo: "tensorflow" },
      { name: "OpenCV", logo: "opencv" }, { name: "NVIDIA NIM", logo: "nvidia" }, { name: "Gemini", logo: "googlegemini" },
      { name: "scikit-learn", logo: "scikitlearn" }, { name: "LangGraph" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", logo: "nodedotjs" }, { name: "TypeScript", logo: "typescript" }, { name: "Python", logo: "python" },
      { name: "Express", logo: "express" }, { name: "Flask", logo: "flask" }, { name: "PostgreSQL", logo: "postgresql" },
      { name: "MySQL", logo: "mysql" }, { name: "Java", logo: "openjdk" },
    ],
  },
  {
    group: "Product",
    items: [
      { name: "React", logo: "react" }, { name: "Next.js", logo: "nextdotjs" }, { name: "Tailwind", logo: "tailwindcss" },
      { name: "Framer Motion", logo: "framer" }, { name: "Three.js", logo: "threedotjs" }, { name: "Flutter", logo: "flutter" },
      { name: "Streamlit", logo: "streamlit" }, { name: "WordPress", logo: "wordpress" },
    ],
  },
  {
    group: "Platform",
    items: [
      { name: "Docker", logo: "docker" }, { name: "GitHub Actions", logo: "githubactions" }, { name: "Render", logo: "render" },
      { name: "Vercel", logo: "vercel" }, { name: "WhatsApp API", logo: "whatsapp" }, { name: "Meta Graph API", logo: "meta" },
      { name: "Linux", logo: "linux" }, { name: "Git", logo: "git" },
    ],
  },
];

export const coreSkills = [
  "Data structures & algorithms", "Object-oriented programming", "DBMS", "Operating systems",
  "Computer networks", "System design", "REST API design", "Agile / SDLC",
];

export const education = [
  { school: "Vellore Institute of Technology, Chennai", course: "B.Tech, Computer Science & Engineering (AI & Robotics)", period: "2024 – 2028", score: "CGPA 8.56 / 10" },
  { school: "Velammal Vidhyashram, Surapet", course: "Grade 12 (HSC)", period: "2023 – 2024", score: "91.6%" },
  { school: "SRDKVVJC", course: "Grade 10 (SSLC)", period: "2021 – 2022", score: "91%" },
];

export const vision =
  "Every business runs on a physical workflow that software can't see: people, rooms, machines, sites. I'm building systems that learn those workflows, map them into a knowledge graph, and automate them with software and hardware. It starts with PGs and factory floors. Next come construction and real estate, where the bottlenecks are the most expensive.";
