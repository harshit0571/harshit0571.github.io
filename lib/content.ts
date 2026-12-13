// Single source of truth for everything on the page.
// Edit this file to update the site; the "Ask" widget retrieves from it too.

export const profile = {
  name: "Harshit Chadha",
  role: "Full-stack & forward-deployed AI engineer",
  title: "SDE III at GeekyAnts",
  location: "India · open to remote, worldwide",
  email: "harshitchadha65@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshit-chadha-682794214",
  github: "https://github.com/harshit0571",
  summary:
    "I work directly with clients, turn the business problem into a system, and ship it. Two-plus years building production Next.js, React Native, Node.js and Python apps on PostgreSQL — with AI at the core: RAG assistants, LangGraph agents and GPT-4 automation.",
};

export const receipts = [
  { value: "$30K → $1M+", label: "monthly GMV on the platform I architected, in one year" },
  { value: "SDE I → III", label: "double promotion inside 12 months" },
  { value: "< $0.01", label: "to fully re-index the production RAG knowledge base" },
  { value: "9.62 / 10", label: "CGPA, B.Tech Computer Science" },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  note: string;
  points: { k: string; v: string }[];
};

export const experience: Experience[] = [
  {
    role: "Software Development Engineer III",
    company: "GeekyAnts",
    period: "May 2024 – Present",
    note: "Promoted from SDE I to SDE III within 12 months for platform ownership and technical leadership.",
    points: [
      {
        k: "AI systems in production",
        v: "Designed, deployed and maintain a RAG support assistant and agentic GPT-4 workflows (n8n, custom Postgres RPC functions) that automate support and business processes.",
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
];

export type Project = {
  id: string;
  name: string;
  kind: string;
  blurb: string;
  outcome?: string;
  details: { k: string; v: string }[];
  stack: string[];
  pipeline?: boolean;
};

export const projects: Project[] = [
  {
    id: "vendhub-ai",
    name: "VendHub AI Support Assistant",
    kind: "Production RAG · agentic tools",
    blurb:
      "A support assistant for buyers across 7 product modules. Answers cite their sources, take real actions behind confirmation, and hand off to a human when retrieval confidence is low.",
    outcome: "Live in production, evaluated in CI on every change",
    pipeline: true,
    details: [
      {
        k: "Ingestion",
        v: "~200 help articles, heading-based chunking with contextual headers, batched OpenAI embeddings. Content-hash change detection means CI only re-embeds edited articles — a full re-index costs under $0.01.",
      },
      {
        k: "Retrieval",
        v: "Hybrid search: pgvector + Postgres full-text, merged with Reciprocal Rank Fusion, then LLM reranking — tuned on a golden set of real support questions.",
      },
      {
        k: "Orchestration",
        v: "LangGraph state graph (guard → rewrite → route → retrieve → grade → generate) with an agent ⇄ tools loop and Postgres-checkpointed multi-turn memory.",
      },
      {
        k: "Safe actions",
        v: "Session-scoped tools (order status, subscription, credits, add to cart, reorder). A human-in-the-loop interrupt() gates every data-changing action; queries are org-scoped behind row-level security.",
      },
      {
        k: "Evaluation",
        v: "CI-gated evals (hit@5, faithfulness, handoff accuracy), per-turn route and latency logging, and an unanswered-questions report that drives new help content.",
      },
    ],
    stack: ["LangGraph", "LangChain", "TypeScript", "Next.js", "Supabase pgvector", "OpenAI", "GitHub Actions"],
  },
  {
    id: "vendhub",
    name: "Vendhub & VendInsights",
    kind: "Multi-supplier commerce · vendor analytics",
    blurb:
      "A multi-supplier platform built from the ground up — vendor and shipping-provider onboarding, operations, orders and payments — plus an analytics product that unifies supplier data in one place.",
    outcome: "Grew from $30K to $1M+ monthly GMV in one year",
    details: [
      {
        k: "Data layer",
        v: "Normalized, deduplicated product and vendor schemas fed by QStash batching and retry queues, with GPT-4 auto-categorization of incoming catalog data.",
      },
      {
        k: "Analytics",
        v: "Data-intensive dashboards with custom charts, location mapping and real-time sync across suppliers.",
      },
      {
        k: "Commerce flows",
        v: "Order automations and payments covering store credits, refunds and cancellations.",
      },
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Supabase", "QStash", "GPT-4", "n8n"],
  },
  {
    id: "hobbes",
    name: "Hobbes Health",
    kind: "Healthcare · cross-platform mobile",
    blurb:
      "A cross-platform React Native healthcare app with guided onboarding and health-analytics dashboards.",
    details: [
      { k: "Mobile", v: "One React Native codebase shipping to iOS and Android." },
      { k: "Analytics", v: "Health dashboards that turn user data into readable trends." },
    ],
    stack: ["React Native", "TypeScript", "Node.js"],
  },
  {
    id: "efg",
    name: "EFG KYC",
    kind: "Fintech onboarding · iOS, Android, Web",
    blurb:
      "A multi-level KYC flow running on iOS, Android and Web from one codebase, with Firebase notifications and deep linking.",
    details: [
      { k: "Flow", v: "Step-by-step verification levels with resumable progress." },
      { k: "Engagement", v: "Firebase push notifications and deep links back into the exact step." },
    ],
    stack: ["React Native", "React Native Web", "Firebase"],
  },
  {
    id: "cygnus",
    name: "Cygnus Payments SDK",
    kind: "Developer tooling · crypto payments",
    blurb:
      "A TypeScript crypto-payment SDK published to npm and a CDN, with React, plain JS and PHP support — plus the merchant dashboard behind it.",
    details: [
      { k: "SDK", v: "Typed, Webpack-bundled package usable from React, vanilla JS or a PHP storefront." },
      { k: "Dashboard", v: "Merchant dashboard for payments and configuration." },
    ],
    stack: ["TypeScript", "Webpack", "React", "npm"],
  },
];

export type StackGroup = { id: string; name: string; note: string; items: string[] };

export const stack: StackGroup[] = [
  {
    id: "ai",
    name: "AI & LLM systems",
    note: "Retrieval that's grounded, agents that are safe, and evals that prove it.",
    items: [
      "RAG pipelines",
      "LangChain",
      "LangGraph",
      "Agents & tool calling",
      "Human-in-the-loop",
      "OpenAI GPT-4 / embeddings",
      "pgvector",
      "Hybrid search + RRF",
      "Reranking",
      "LLM evals (hit@k, faithfulness)",
      "Prompt engineering",
      "n8n automation",
    ],
  },
  {
    id: "backend",
    name: "Backend & APIs",
    note: "Services that stay fast under load and cheap to run.",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "Async queues (QStash)",
      "Postgres RPC functions",
    ],
  },
  {
    id: "frontend",
    name: "Frontend & mobile",
    note: "Product-grade UI on the web and in the app stores.",
    items: ["Next.js", "React", "React Native", "TypeScript", "JavaScript", "Tailwind CSS", "Webpack"],
  },
  {
    id: "cloud",
    name: "Data, cloud & DevOps",
    note: "From schema design to the deploy pipeline.",
    items: [
      "PostgreSQL",
      "Supabase (RLS)",
      "MongoDB",
      "Firebase",
      "AWS",
      "Azure",
      "Docker",
      "GitHub Actions",
      "CI/CD",
    ],
  },
];

export const services = [
  {
    name: "AI assistants on your data",
    v: "RAG over your docs, tickets or catalog — with citations, guardrails and a human handoff.",
  },
  {
    name: "Agentic automation",
    v: "LangGraph or n8n workflows that take real actions in your systems, behind approvals.",
  },
  {
    name: "Full-stack products",
    v: "Next.js web apps and Python or Node backends, from schema to deploy.",
  },
  {
    name: "Mobile apps",
    v: "React Native apps for iOS and Android from a single codebase.",
  },
];

export const education = [
  {
    school: "Chitkara University",
    detail: "B.Tech, Computer Science · Rajpura, Punjab",
    period: "2021 – 2025",
    score: "CGPA 9.62 / 10",
  },
  {
    school: "DAV Public School",
    detail: "Class 12 (CBSE) · Ambala, Haryana",
    period: "2021",
    score: "89%",
  },
];
