"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SCENES } from "@/data/biebData";
import { Wordmark } from "./Wordmark";

export function Header() {
  const pathname = usePathname();
  return (
    <div className="sticky top-3 z-50 h-0 overflow-visible px-3 sm:px-6">
      <header className="mx-auto flex max-w-6xl flex-col gap-3 border border-[#FFFFFF]/20 bg-[#000000]/90 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-md md:flex-row md:items-center md:justify-between md:px-6">
        <Wordmark href="/scenes/gaming" />
        <nav aria-label="Scenes navigatie" className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
          {SCENES.map((s) => {
            const href = `/scenes/${s.slug}`;
            const active = pathname === href;
            return (
              <Link key={s.slug} href={href} className={`shrink-0 px-3.5 py-2 text-xs font-bold tracking-wide transition-all sm:text-sm ${active ? "bg-[#C5F451] text-[#000000]" : "text-[#FFFFFF]/80 hover:bg-[#7546E8] hover:text-[#FFFFFF]"}`}>
                <span className={`mr-1.5 font-mono text-xs ${active ? "text-[#000000]" : "text-[#C5F451]"}`}>{s.number}</span>
                {s.name.split(" ")[0]}
              </Link>
            );
          })}
        </nav>
      </header>
    </div>
  );
}