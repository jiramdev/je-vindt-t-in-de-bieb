import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["800"], variable: "--font-syne" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans" });

export const metadata: Metadata = {
  title: "Je vindt ’t in de bieb — Niet gezocht. Wel gevonden.",
  description: "Ontdek activiteiten, workshops en creatieve spaces in de bibliotheek op basis van jouw interesses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-[#000000] text-[#FFFFFF] antialiased selection:bg-[#C5F451] selection:text-[#000000]">
        {children}
      </body>
    </html>
  );
}
