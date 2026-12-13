import type { Metadata, Viewport } from "next";
import { Anton, Caveat_Brush, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Anton({ subsets: ["latin"], variable: "--font-display", weight: "400", display: "swap" });
const script = Caveat_Brush({ subsets: ["latin"], variable: "--font-script", weight: "400", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "700"], display: "swap" });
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
  themeColor: "#FBF6EA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
