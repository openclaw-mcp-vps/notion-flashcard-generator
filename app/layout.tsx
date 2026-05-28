import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NotionCards – Turn Notion Notes into Flashcards",
  description: "Convert your Notion pages into Anki-style spaced repetition flashcards automatically. Study smarter with AI-generated Q&A pairs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5cbcaa34-5a1c-4876-acde-b9b07a591f76"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
