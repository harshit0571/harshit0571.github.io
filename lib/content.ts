// Single source of truth for everything on the page.
// Edit this file to update the site; the "Ask" widget answers from lib/kb.ts.

export const profile = {
  name: "Harshit Chadha",
  role: "Full-stack & forward-deployed AI engineer",
  title: "SDE III at GeekyAnts",
  location: "India · remote, worldwide",
  email: "harshitchadha65@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshit-chadha-682794214",
  github: "https://github.com/harshit0571",
  summary:
    "I work directly with clients, turn the business problem into a system, and ship it. 2+ years building production Next.js, React Native, Node.js and Python products on PostgreSQL — with LLMs at the core: RAG assistants, multi-agent workflows and AI automation.",
  rotating: ["RAG assistants", "AI agents", "LLM automation", "Next.js products", "React Native apps", "Python APIs"],
};

export const receipts = [
  { value: "$30K → $1M+", label: "monthly GMV on a platform I architected, in one year" },
  { value: "10,000+", label: "web pages indexed into a production agentic RAG bot" },
  { value: "62,000+", label: "exam questions processed by my Python + LLM pipeline" },
  { value: "SDE I → III", label: "double promotion inside 12 months" },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  note: string;
  points: { k: string; v: string }[];
  ladder?: [string, string];
};

export const experience: Experience[] = [
  {
    role: "Software Development Engineer III",
    company: "GeekyAnts",
    period: "May 2024 – Present",
    ladder: ["SDE I", "SDE III"],
    note: "Promoted from SDE I to SDE III within 12 months for platform ownership and technical leadership.",
    points: [
      {
        k: "AI systems in production",
        v: "Designed, deployed and maintain RAG assistants and agentic LLM workflows (LangGraph, n8n, Postgres RPC functions) that automate support and business processes for clients.",
      },
      {
        k: "Platform ownership",
        v: "Architected and led the Vendhub multi-supplier platform from zero to production, scaling monthly GMV from $30K to over $1M within a year as lead engineer.",
      },
      {
        k: "Full-stack delivery",
        v: "Shipped production web and mobile apps with Next.js, React Native, Node.js/Express, Python services and PostgreSQL/Supabase — owning backend and frontend.",
      },
      {
        k: "Client-facing leadership",
        v: "Primary technical liaison in client planning meetings, turning business requirements into system architecture and sprint plans.",
      },
    ],
  },
  {
    role: "Backend Developer",
    company: "Courses for Careers",
    period: "2023 – 2024",
    note: "Owned the backend of an ed-tech platform while studying.",
    points: [
      {
        k: "APIs & auth",
        v: "Built the Node.js/Express backend with authentication, role-based authorization and MongoDB schema design.",
      },
      {
        k: "Payments",
        v: "Integrated the Razorpay payment API for course purchases.",
      },
    ],
  },
];

export type Category = "ai" | "fullstack" | "mobile";
export type Cover =
  | "rag" | "search" | "corpus" | "doc" | "crypto" | "health" | "kyc"
  | "chat" | "genius" | "bracket" | "image" | "scrape" | "api" | "mail";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  context: string; // who it was for
  year?: string;
  cats: Category[];
  cover: Cover;
  bg: "sun" | "sky" | "tomato" | "mint" | "lilac" | "peach";
  image?: string; // real screenshot instead of the illustration
  logo?: string;
  blurb: string;
  highlights: string[];
  metric?: { v: string; l: string };
  stack: string[];
  link?: { label: string; href: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "vendhub",
    name: "VendHub",
    tagline: "The operating system for unattended retail",
    context: "Client · Modern Amenities, via GeekyAnts",
    cats: ["fullstack", "ai"],
    cover: "rag",
    bg: "mint",
    image: "/projects/vendhub.jpg",
    logo: "/logos/vendhub.svg",
    featured: true,
    blurb:
      "One hub for vending operators: scout locations, buy equipment, order stock from national suppliers and run routes. I was lead engineer and architect from zero to production — and on to $1M+ in monthly GMV.",
    highlights: [
      "Multi-supplier marketplace: supplier catalogs, ordering on national accounts, store credits, refunds and cancellations",
      "Leads & routing modules, vendor and shipping-provider onboarding, and the VendInsights analytics product",
      "Data layer of normalized, deduplicated product/vendor schemas fed by QStash batching and retry queues",
      "LLM auto-categorization of incoming supplier catalogs; n8n automations and Postgres RPC backfills",
    ],
    metric: { v: "$30K → $1M+", l: "monthly GMV in one year" },
    stack: ["Next.js", "Supabase", "PostgreSQL", "QStash", "n8n", "LLMs"],
    link: { label: "vendhubhq.com", href: "https://www.vendhubhq.com" },
  },
  {
    id: "vendhub-ai",
    name: "VendHub AI Assistant",
    tagline: "Production RAG with agentic tools",
    context: "Client · GeekyAnts",
    cats: ["ai", "fullstack"],
    cover: "rag",
    bg: "sky",
    logo: "/logos/vendhub.svg",
    featured: true,
    link: { label: "vendhubhq.com", href: "https://www.vendhubhq.com" },
    blurb:
      "A support assistant for buyers across 7 product modules. Answers cite sources, take real actions behind confirmation, and hand off to a human when confidence is low.",
    highlights: [
      "Hybrid retrieval: pgvector + Postgres full-text merged with Reciprocal Rank Fusion, then LLM reranking",
      "LangGraph state graph (guard → rewrite → route → retrieve → grade → generate) with Postgres-checkpointed memory",
      "Human-in-the-loop approval on every data-changing tool call; org-scoped queries behind row-level security",
      "CI-gated evals (hit@5, faithfulness, handoff accuracy) and incremental re-embedding of changed docs only",
    ],
    metric: { v: "< $0.01", l: "full re-index" },
    stack: ["LangGraph", "LangChain", "Next.js", "pgvector", "LLM APIs", "GitHub Actions"],
  },
  {
    id: "azdes",
    name: "Agentic Policy Assistant",
    tagline: "Agentic RAG over 10,000+ pages",
    context: "Client · GeekyAnts",
    cats: ["ai"],
    cover: "search",
    bg: "mint",
    blurb:
      "A policy-assistant bot that crawls and indexes 10,000+ web pages and answers multi-turn questions with an agentic RAG pipeline.",
    highlights: [
      "Crawler + vector indexing on Azure Cognitive Search feeding a RAG pipeline",
      "Multi-turn agentic Q&A with automatic fallback to alternate record sets when confidence is low",
      "Admin portal so non-technical staff configure intent routes and document-verification rules",
      "Cut query resolution time by 25%",
    ],
    metric: { v: "90%+", l: "answer accuracy" },
    stack: ["Azure Cognitive Search", "Vector search", "RAG", "LLM agents"],
  },
  {
    id: "anumaan",
    name: "Anumaan",
    tagline: "Exam intelligence platform",
    context: "Own product",
    year: "2026",
    cats: ["ai", "fullstack"],
    cover: "corpus",
    bg: "sun",
    blurb:
      "Data-driven analysis of Indian competitive exams — SSC CGL, SSC CHSL, JEE Main and CLAT — built on a corpus of authentic previous-year papers.",
    highlights: [
      "Python pipeline: ingest → extract → tag → analyze, with per-question confidence scores and quality gates",
      "Statistics computed once in SQL per exam; every paid function checks access in the database itself",
      "Razorpay checkout with idempotent webhooks; Supabase Auth; Playwright + axe accessibility tests",
      "Built with a cost-routed multi-agent dev workflow — cheap models for volume, strong models for risky changes",
    ],
    metric: { v: "62,000+", l: "questions processed" },
    stack: ["Python", "Next.js", "Supabase", "PostgreSQL", "LLMs", "Razorpay"],
  },
  {
    id: "estimator",
    name: "AI Project Estimator",
    tagline: "Scope documents → modules & hours",
    context: "Internal tool",
    cats: ["ai", "fullstack"],
    cover: "doc",
    bg: "lilac",
    blurb:
      "Upload a project brief as a PDF or text and get AI-generated modules, submodules and hour estimates — then refine them by chatting with an assistant.",
    highlights: [
      "PDF ingestion via Next.js API routes, LLM breakdown into modules and submodules",
      "Hours derived from project time, budget and historical estimates",
      "Prompt-driven editing: add or change submodules and the estimate updates",
      "Projects saved to Firebase to improve future estimates",
    ],
    stack: ["Next.js", "LLM APIs", "Firebase", "Tailwind"],
    link: { label: "Code", href: "https://github.com/harshit0571/project-estimation" },
  },
  {
    id: "cygnus",
    name: "Cygnus Crypto Payments",
    tagline: "Drop-in crypto checkout SDK + merchant dashboard",
    context: "Client · GeekyAnts",
    cats: ["fullstack"],
    cover: "crypto",
    bg: "sun",
    blurb:
      "Lets any merchant accept cryptocurrency with a few lines of code. I built and published the SDK to npm and a CDN — typed for React, plain JavaScript and PHP storefronts — plus the dashboard merchants run their business from.",
    highlights: [
      "One TypeScript codebase bundled with Webpack into npm, CDN and PHP-friendly builds",
      "Embeddable checkout that drops into React apps, plain HTML pages or PHP stores",
      "Merchant dashboard with payment analytics and transaction tracking",
      "Admin panel with wallet monitoring and per-merchant controls",
    ],
    metric: { v: "3", l: "platforms from one SDK" },
    stack: ["TypeScript", "Webpack", "Next.js", "npm / CDN", "Web3"],
    link: { label: "npm: cyg-js", href: "https://www.npmjs.com/package/cyg-js" },
  },
  {
    id: "hobbes",
    name: "Hobbes Health",
    tagline: "Healthcare app for iOS & Android",
    context: "Client · GeekyAnts",
    cats: ["mobile"],
    cover: "health",
    bg: "tomato",
    blurb:
      "A cross-platform React Native healthcare app with guided onboarding, health-analytics dashboards and meal logging.",
    highlights: [
      "Multi-step onboarding and date-based tracking",
      "Health analytics dashboards with charts",
      "Reusable animated components, including custom date pickers",
    ],
    stack: ["React Native", "TypeScript", "Node.js"],
  },
  {
    id: "efg",
    name: "EFG KYC",
    tagline: "Verification on iOS, Android and Web",
    context: "Client · GeekyAnts",
    cats: ["mobile", "fullstack"],
    cover: "kyc",
    bg: "sky",
    blurb:
      "A multi-level KYC and auth flow running on iOS, Android and Web from one codebase.",
    highlights: [
      "Step-by-step verification levels with resumable progress",
      "Firebase push notifications and deep links back into the exact step",
      "Device permission handling across platforms",
    ],
    stack: ["React Native", "React Native Web", "Firebase"],
  },
  {
    id: "companion",
    name: "Companion AI",
    tagline: "Chat with AI personalities",
    context: "Side project",
    year: "2023",
    cats: ["ai", "fullstack"],
    cover: "chat",
    bg: "lilac",
    blurb:
      "Lifelike conversations with historical figures, celebrities and fictional characters — each persona backed by an LLM with its own context.",
    highlights: [
      "LLM-backed personas that stay in character across a conversation",
      "Clerk authentication and Prisma-backed persistence",
      "Next.js App Router UI with Radix and Tailwind",
    ],
    stack: ["Next.js", "TypeScript", "LLM APIs", "Prisma", "Clerk"],
    link: { label: "Code", href: "https://github.com/harshit0571/Companion-AI" },
  },
  {
    id: "genius",
    name: "Genius AI",
    tagline: "Multi-modal AI SaaS",
    context: "Side project",
    year: "2023",
    cats: ["ai", "fullstack"],
    cover: "genius",
    bg: "peach",
    blurb:
      "One workspace for AI conversation, code, image, music and video generation, built as a SaaS.",
    highlights: [
      "Five generation tools behind one dashboard",
      "Clerk authentication",
      "Typed Next.js App Router architecture",
    ],
    stack: ["Next.js", "TypeScript", "LLM & media APIs", "Clerk", "Tailwind"],
    link: { label: "Code", href: "https://github.com/harshit0571/Genius-Ai" },
  },
  {
    id: "bracket",
    name: "Bracket Battle",
    tagline: "LLM-curated tournament game",
    context: "Side project",
    year: "2024",
    cats: ["ai", "fullstack"],
    cover: "bracket",
    bg: "sun",
    blurb:
      "Pick any category — movies, foods, anything — and an LLM curates the contenders into a bracket you vote through to a winner.",
    highlights: [
      "LLM-generated categories and matchups via a Next.js API route",
      "Interactive bracket UI with Framer Motion and a confetti finish",
    ],
    stack: ["Next.js", "OpenAI API", "Chakra UI", "Framer Motion"],
    link: { label: "Code", href: "https://github.com/harshit0571/BracketBattle" },
  },
  {
    id: "dalle",
    name: "Text-to-Image Studio",
    tagline: "Image generation with a community feed",
    context: "Side project",
    year: "2023",
    cats: ["ai", "fullstack"],
    cover: "image",
    bg: "sky",
    blurb:
      "Describe an image, generate it with an AI image model, then download it or post it to a shared community gallery.",
    highlights: ["Prompt → image generation through an Express API", "Images stored on Cloudinary, posts in MongoDB", "Download or share to a community feed"],
    stack: ["React", "Express", "MongoDB", "Cloudinary", "Image models"],
    link: { label: "Code", href: "https://github.com/harshit0571/Text-To-Image-Generation-OpenAi-DALLE" },
  },
  {
    id: "scrapemaster",
    name: "ScrapeMaster",
    tagline: "E-commerce scraping API",
    context: "Side project",
    year: "2023",
    cats: ["fullstack"],
    cover: "scrape",
    bg: "peach",
    blurb:
      "An API that takes a search query and returns structured product data scraped from Amazon with a headless browser, deployed on AWS EC2.",
    highlights: ["Puppeteer navigation and extraction", "JSON API over HTTP", "Deployed on AWS EC2"],
    stack: ["Node.js", "Puppeteer", "Express", "AWS EC2"],
    link: { label: "Code", href: "https://github.com/harshit0571/ScrapeMaster" },
  },
  {
    id: "cms",
    name: "Course Management System",
    tagline: "REST API + admin panel",
    context: "Side project",
    year: "2024",
    cats: ["fullstack"],
    cover: "api",
    bg: "mint",
    blurb:
      "A course platform API for administration, enrollment and progress tracking, with a separate admin panel.",
    highlights: ["Session auth with bcrypt-hashed passwords", "Course, enrollment and tracking endpoints", "Deployed on AWS EC2"],
    stack: ["Node.js", "Express", "MongoDB", "React", "AWS"],
    link: { label: "Code", href: "https://github.com/harshit0571/course-management-system" },
  },
  {
    id: "emailease",
    name: "EmailEase",
    tagline: "Transactional email on AWS SES",
    context: "Side project",
    year: "2023",
    cats: ["fullstack"],
    cover: "mail",
    bg: "tomato",
    blurb: "A lightweight app for sending transactional and bulk marketing email through AWS Simple Email Service.",
    highlights: ["AWS SES via the AWS SDK", "Upload a CSV of recipients for bulk sends", "Recipient table with MUI Data Grid"],
    stack: ["Next.js", "AWS SES", "MUI"],
    link: { label: "Code", href: "https://github.com/harshit0571/EmailEase" },
  },
];

export type StackGroup = { id: string; name: string; note: string; items: string[] };

export const stack: StackGroup[] = [
  {
    id: "ai",
    name: "AI & LLM systems",
    note: "Retrieval that's grounded, agents that are safe, and evals that prove it.",
    items: [
      "LLMs: OpenAI, Claude, Gemini",
      "RAG pipelines",
      "LangChain",
      "LangGraph",
      "Multi-agent systems",
      "Tool calling",
      "Human-in-the-loop",
      "Embeddings & pgvector",
      "Azure Cognitive Search",
      "Hybrid search + RRF",
      "Reranking",
      "LLM evals",
      "Prompt engineering",
      "n8n automation",
    ],
  },
  {
    id: "backend",
    name: "Backend & APIs",
    note: "Services that stay fast under load and cheap to run.",
    items: ["Python", "FastAPI", "Flask", "Node.js", "Express.js", "NestJS", "REST", "GraphQL", "QStash queues", "Puppeteer"],
  },
  {
    id: "frontend",
    name: "Frontend & mobile",
    note: "Product-grade UI on the web and in the app stores.",
    items: ["Next.js", "React", "React Native", "Expo", "TypeScript", "Tailwind CSS", "Framer Motion", "Webpack"],
  },
  {
    id: "cloud",
    name: "Data, cloud & DevOps",
    note: "From schema design to the deploy pipeline.",
    items: ["PostgreSQL", "Supabase (RLS)", "MongoDB", "Firebase", "AWS", "Azure", "Docker", "GitHub Actions", "Vercel", "Playwright"],
  },
];

export const services = [
  { name: "AI assistants on your data", v: "RAG over your docs, tickets or catalog — with citations, guardrails and a human handoff." },
  { name: "Agentic automation", v: "LangGraph or n8n workflows that take real actions in your systems, behind approvals." },
  { name: "Full-stack products", v: "Next.js web apps with Python or Node backends, from schema to deploy." },
  { name: "Mobile apps", v: "React Native apps for iOS and Android from a single codebase." },
];

export const achievements = [
  { v: "Top 1%", l: "Flipkart Grid 5.0, out of 10,000+ participants" },
  { v: "2,500+", l: "registrations for Octahacks, the hackathon I organized as GDSC Cloud Team Lead" },
  { v: "Maintainer", l: "Hacktoberfest 2022, maintainer and contributor" },
  { v: "Facilitator", l: "Google Cloud Facilitator Program, 2023" },
];

export const education = [
  { school: "Chitkara University", detail: "B.Tech, Computer Science · Rajpura, Punjab", period: "2021 – 2025", score: "CGPA 9.62 / 10" },
  { school: "DAV Public School", detail: "Class 12 (CBSE) · Ambala, Haryana", period: "2021", score: "89%" },
];
