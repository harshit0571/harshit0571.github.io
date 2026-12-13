import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700", "800"],
  display: "swap",
});
const body = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const description =
  "Full-stack & forward-deployed AI engineer (SDE III). Production RAG, LangGraph agents, Next.js, React Native, Python/FastAPI and Node.js — architect of a platform that grew from $30K to $1M+ monthly GMV.";

export const metadata: Metadata = {
  title: "Harshit Chadha — Full-stack & AI Engineer",
  description,
  openGraph: {
    title: "Harshit Chadha — Full-stack & AI Engineer",
    description,
    type: "website",
  },
  twitter: { card: "summary", title: "Harshit Chadha — Full-stack & AI Engineer", description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EDF0F7" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1120" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
