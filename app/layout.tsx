import type { Metadata, Viewport } from "next";
import { Anton, Caveat_Brush, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Anton({ subsets: ["latin"], variable: "--font-display", weight: "400", display: "swap" });
const script = Caveat_Brush({ subsets: ["latin"], variable: "--font-script", weight: "400", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "700"], display: "swap" });
const description =
  "Full-stack & AI engineer (SDE III). I build production RAG assistants, AI agents, Next.js web apps, React Native mobile apps and Python/Node backends — including a platform that grew from $30K to $1M+ monthly GMV.";

const SITE = "https://harshit0571.github.io";
const TITLE = "Harshit Chadha — Full-stack & AI Engineer";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Harshit Chadha",
    title: TITLE,
    description,
    locale: "en_US",
    images: [{ url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Harshit Chadha — Full-stack & AI engineer portfolio" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#FBF6EA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
