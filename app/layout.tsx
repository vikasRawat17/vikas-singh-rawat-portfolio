import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vikassinghrawat.dev"),
  title: "Vikas Singh Rawat — Full-Stack Engineer",
  description:
    "Full-stack engineer at Outbox Labs. I build SaaS products end-to-end — ColdStats, ReachInbox, PostMagnet. Available for senior / mid full-stack roles.",
  keywords: [
    "Vikas Singh Rawat",
    "Full-stack engineer",
    "MERN developer",
    "Next.js engineer",
    "ColdStats",
    "ReachInbox",
    "PostMagnet",
    "Outbox Labs",
  ],
  authors: [{ name: "Vikas Singh Rawat" }],
  openGraph: {
    title: "Vikas Singh Rawat — Full-Stack Engineer",
    description:
      "Full-stack engineer at Outbox Labs. Building ColdStats, shipping ReachInbox + PostMagnet. Open to opportunities.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vikas Singh Rawat — Full-Stack Engineer",
    description:
      "Full-stack engineer at Outbox Labs. Building ColdStats end-to-end.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
