import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Palt Init - Generate Project Specs for AI Coding Assistants",
  description:
    "Create requirements, rules, specs, and schema files to guide AI coding assistants like Claude Code, Cursor, GitHub Copilot, and Codex. Start vibe coding with confidence.",
  keywords: [
    "vibe coding",
    "AI coding assistant",
    "Claude Code",
    "Cursor",
    "GitHub Copilot",
    "project requirements",
    "coding rules",
    "technical specification",
    "schema generator",
  ],
  authors: [{ name: "Palt Init" }],
  openGraph: {
    title: "Palt Init - Generate Project Specs for Vibe Coding",
    description:
      "Create requirements, rules, specs, and schema files to guide AI coding assistants.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Palt Init - Generate Project Specs for Vibe Coding",
    description:
      "Create requirements, rules, specs, and schema files to guide AI coding assistants.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
