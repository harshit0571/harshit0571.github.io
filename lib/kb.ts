// Tiny in-browser "RAG" over this portfolio: keyword + synonym scoring,
// pick the best chunks, answer with citations, hand off when confidence is low.
// It mirrors the shape of the real VendHub pipeline — without calling an LLM.

export type Chunk = {
  id: string;
  source: string; // label shown as citation
  href: string; // anchor on the page
  terms: string[];
  answer: string;
};

export const chunks: Chunk[] = [
  {
    id: "projects",
    source: "Selected work",
    href: "#work",
    terms: ["project", "projects", "work", "portfolio", "built", "build", "made", "case", "studies", "example", "examples", "past", "previous", "done", "clients"],
    answer:
      "15 projects in the Work section. Highlights: VendHub (the operating system for vending operators — $30K → $1M+ monthly GMV), the VendHub AI Assistant (production RAG + LangGraph agents), an agentic policy assistant over 10,000+ pages, Anumaan (his own exam-intelligence product with a Python + LLM pipeline), the Cygnus crypto-payments SDK, and React Native apps Hobbes Health and EFG.",
  },
  {
    id: "skills",
    source: "Tech stack",
    href: "#stack",
    terms: ["skill", "skills", "stack", "tech", "technology", "technologies", "tools", "language", "languages", "framework", "frameworks", "expertise", "expert", "good", "strength", "strengths", "speciality", "specialty"],
    answer:
      "Core stack: AI & LLM systems (RAG, LangChain, LangGraph, OpenAI, pgvector), backend in Python (FastAPI, Flask) and Node.js (Express, GraphQL), frontend and mobile in Next.js, React and React Native, and data/cloud on PostgreSQL, Supabase, AWS, Azure and Docker.",
  },
  {
    id: "about",
    source: "About",
    href: "#top",
    terms: ["about", "who", "summary", "introduce", "introduction", "overview", "profile", "background", "bio", "himself", "harshit", "chadha", "do"],
    answer:
      "Harshit is a full-stack and forward-deployed AI engineer — SDE III at GeekyAnts. He works directly with clients, turns the business problem into a system and ships it: RAG assistants, agent workflows, and the web and mobile apps around them.",
  },
  {
    id: "rag",
    source: "VendHub AI Support Assistant",
    href: "#work-vendhub-ai",
    terms: ["rag", "retrieval", "assistant", "chatbot", "bot", "support", "langgraph", "langchain", "vector", "pgvector", "embedding", "search", "citation", "llm", "gpt", "openai", "claude", "gemini", "knowledge", "docs", "hallucination", "grounded", "production"],
    answer:
      "He built and runs a production RAG support assistant for VendHub: hybrid pgvector + full-text retrieval merged with Reciprocal Rank Fusion, LLM reranking, and a LangGraph graph that cites sources and hands off to a human when confidence is low.",
  },
  {
    id: "agents",
    source: "VendHub AI · safe actions",
    href: "#work-vendhub-ai",
    terms: ["agent", "agents", "agentic", "tool", "tools", "automation", "automate", "workflow", "n8n", "action", "actions", "human", "approval", "loop"],
    answer:
      "His agents take real actions — order status, credits, add to cart, reorder — but every data-changing step pauses for human confirmation, and queries stay org-scoped behind row-level security. He also ships LLM + n8n workflows that automate business processes.",
  },
  {
    id: "evals",
    source: "VendHub AI · evaluation",
    href: "#work-vendhub-ai",
    terms: ["eval", "evals", "evaluation", "test", "testing", "quality", "accuracy", "faithfulness", "monitor", "monitoring", "latency", "cost", "cheap", "reliable"],
    answer:
      "Quality is measured, not assumed: CI-gated evals (hit@5, faithfulness, handoff accuracy), per-turn latency logging, and incremental indexing that keeps a full re-index under $0.01.",
  },
  {
    id: "gmv",
    source: "Vendhub & VendInsights",
    href: "#work-vendhub",
    terms: ["vendhub", "vending", "gmv", "growth", "scale", "scaled", "revenue", "ecommerce", "commerce", "marketplace", "vendor", "supplier", "platform", "payments", "orders", "result", "results", "impact", "biggest", "achievement"],
    answer:
      "As architect and lead engineer he took VendHub — the operating system for vending operators (vendhubhq.com) — from zero to production and from $30K to over $1M in monthly GMV within a year: supplier marketplace, leads & routing, payments and the data layer underneath.",
  },
  {
    id: "data",
    source: "Vendhub · data layer",
    href: "#work-vendhub",
    terms: ["data", "database", "postgres", "postgresql", "supabase", "schema", "queue", "queues", "qstash", "analytics", "dashboard", "dashboards", "charts", "realtime", "sync", "mongodb"],
    answer:
      "He designs the data layer himself: normalized, deduplicated schemas in PostgreSQL/Supabase, QStash batching and retry queues for supplier imports, LLM auto-categorization, and real-time analytics dashboards.",
  },
  {
    id: "mobile",
    source: "Hobbes Health · EFG",
    href: "#work-hobbes",
    terms: ["mobile", "app", "apps", "make", "ios", "android", "react", "native", "expo", "health", "healthcare", "kyc", "fintech", "firebase", "push", "notifications", "deep"],
    answer:
      "Yes — he ships React Native apps to iOS and Android: Hobbes Health (onboarding and health analytics) and EFG, a multi-level KYC flow running on iOS, Android and Web with Firebase notifications and deep linking.",
  },
  {
    id: "python",
    source: "Tech stack · backend",
    href: "#stack",
    terms: ["python", "fastapi", "flask", "backend", "api", "apis", "server", "rest", "graphql", "node", "express", "microservice", "services"],
    answer:
      "On the backend he works in Python (FastAPI, Flask) and Node.js (Express), building REST and GraphQL APIs, Postgres RPC functions and async queue workers.",
  },
  {
    id: "frontend",
    source: "Tech stack · frontend",
    href: "#stack",
    terms: ["frontend", "front", "web", "website", "nextjs", "next", "ui", "ux", "tailwind", "typescript", "javascript", "sdk", "npm"],
    answer:
      "On the web he builds with Next.js, React and TypeScript, styled with Tailwind — and has published a TypeScript payments SDK to npm and a CDN.",
  },
  {
    id: "cloud",
    source: "Tech stack · cloud",
    href: "#stack",
    terms: ["cloud", "aws", "azure", "docker", "deploy", "deployment", "devops", "ci", "cd", "pipeline", "github", "actions", "infra", "infrastructure", "hosting"],
    answer:
      "He handles deployment too: AWS, Azure, Docker, Supabase and Firebase, with CI/CD in GitHub Actions — including CI jobs that re-embed only changed documents.",
  },
  {
    id: "client",
    source: "Experience · GeekyAnts",
    href: "#experience",
    terms: ["client", "clients", "communication", "lead", "leadership", "experience", "years", "senior", "work", "hire", "why", "role", "geekyants", "promotion", "promoted", "forward", "deployed", "team", "who"],
    answer:
      "He's an SDE III at GeekyAnts (since May 2024), double-promoted from SDE I in 12 months. He's the primary technical voice in client planning meetings and turns requirements straight into architecture and sprint plans.",
  },
  {
    id: "policy",
    source: "Agentic Policy Assistant",
    href: "#work-azdes",
    terms: ["policy", "azure", "cognitive", "crawl", "crawler", "pages", "government", "document", "documents", "intelligence", "accuracy"],
    answer:
      "He built an agentic policy assistant that crawls and indexes 10,000+ web pages with Azure Cognitive Search and vector RAG — 90%+ answer accuracy, fallback to alternate record sets when confidence is low, and an admin portal that cut query resolution time by 25%.",
  },
  {
    id: "anumaan",
    source: "Anumaan",
    href: "#work-anumaan",
    terms: ["anumaan", "exam", "exams", "education", "edtech", "startup", "own", "founder", "pipeline", "python", "corpus", "ssc", "jee", "clat"],
    answer:
      "Anumaan is his own product: exam intelligence for SSC CGL, CHSL, JEE Main and CLAT. A Python pipeline ingests, extracts, tags and analyzes 62,000+ previous-year questions; the Next.js + Supabase site enforces paid access in SQL and takes payments via Razorpay.",
  },
  {
    id: "crypto",
    source: "Cygnus Crypto Payments",
    href: "#work-cygnus",
    terms: ["crypto", "cryptocurrency", "blockchain", "web3", "bitcoin", "payment", "payments", "sdk", "npm", "checkout", "wallet", "fintech"],
    answer:
      "He built Cygnus, a drop-in crypto checkout SDK published to npm and a CDN for React, plain JS and PHP stores, plus the merchant dashboard and admin panel with wallet monitoring.",
  },
  {
    id: "side",
    source: "Side projects",
    href: "#work",
    terms: ["side", "personal", "hobby", "fun", "companion", "genius", "bracket", "image", "dalle", "scraper", "scrape", "scraping", "puppeteer", "email", "ses", "estimator", "estimation"],
    answer:
      "Side projects include Companion AI (chat with AI personalities), Genius AI (multi-modal AI SaaS), Bracket Battle (LLM-curated tournaments), a text-to-image studio, an AI project estimator, ScrapeMaster (Puppeteer scraping API on AWS) and EmailEase (bulk email on AWS SES).",
  },
  {
    id: "awards",
    source: "Wins & community",
    href: "#education",
    terms: ["award", "awards", "achievement", "achievements", "hackathon", "flipkart", "grid", "gdsc", "google", "hacktoberfest", "community", "open", "source", "competition"],
    answer:
      "Top 1% at Flipkart Grid 5.0 (10,000+ participants), GDSC Cloud Team Lead who organized the Octahacks hackathon (2,500+ registrations), Hacktoberfest 2022 maintainer, and Google Cloud Facilitator in 2023.",
  },
  {
    id: "edu",
    source: "Education",
    href: "#education",
    terms: ["education", "degree", "college", "university", "chitkara", "cgpa", "gpa", "study", "studied", "btech", "graduate"],
    answer: "B.Tech in Computer Science from Chitkara University (2021–2025) with a 9.62/10 CGPA.",
  },
  {
    id: "contact",
    source: "Contact",
    href: "#contact",
    terms: ["contact", "email", "reach", "available", "availability", "remote", "hire", "rate", "price", "pricing", "cost", "start", "timezone", "call", "meet"],
    answer:
      "He's open to remote work worldwide. The fastest way to start is an email — harshitchadha65@gmail.com — with a line about what you want to build.",
  },
];

const SYNONYMS: Record<string, string> = {
  ai: "llm",
  ml: "llm",
  genai: "llm",
  chat: "chatbot",
  chatgpt: "gpt",
  rn: "native",
  phone: "mobile",
  scale: "scaled",
  money: "gmv",
  sales: "gmv",
  pg: "postgres",
  sql: "postgres",
  fast: "fastapi",
  py: "python",
  django: "python",
  vercel: "deploy",
  k8s: "infra",
  kubernetes: "infra",
};

const STOP = new Set(
  "a an the is are was were did does can could has have he his him you your i me my to of in on for with and or what which how any some it this that be at by from tell show give list please explain describe know would will us our we all she her they their there here more much many kind sort type".split(" "),
);

export function rewrite(q: string): string[] {
  return q
    .toLowerCase()
    .replace(/next\.?js/g, "nextjs")
    .replace(/react[\s-]?native/g, "react native")
    .replace(/[^a-z0-9$\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t && !STOP.has(t))
    .map((t) => stem(SYNONYMS[t] ?? t));
}

// crude stemmer so "projects" matches "project", "apps" matches "app", etc.
export function stem(t: string): string {
  if (t.length > 4 && t.endsWith("ies")) return t.slice(0, -3) + "y";
  if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss")) return t.slice(0, -1);
  return t;
}

const STEMMED = new Map<string, string[]>();

export type Retrieved = { chunk: Chunk; score: number };

export function retrieve(tokens: string[]): Retrieved[] {
  const scored = chunks.map((chunk) => {
    let terms = STEMMED.get(chunk.id);
    if (!terms) {
      terms = [...new Set(chunk.terms.map(stem))];
      STEMMED.set(chunk.id, terms);
    }
    let score = 0;
    for (const t of new Set(tokens)) {
      for (const term of terms) {
        if (term === t) score += 2;
        else if (t.length > 3 && (term.startsWith(t) || t.startsWith(term))) score += 1;
      }
    }
    return { chunk, score };
  });
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score);
}

export const BLOCKED = /\b(password|address|salary|aadhaar|ssn|bank)\b/i;
