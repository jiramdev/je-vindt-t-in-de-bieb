"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SCENES } from "@/data/biebData";
import { Wordmark } from "./Wordmark";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-[#FFFFFF]/15 bg-[#000000]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Wordmark href="/scenes/gaming" showSlogan />
        <nav aria-label="Hoofdnavigatie" className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {SCENES.map((s) => {
            const href = `/scenes/${s.slug}`;
            const active = pathname === href;
            return (
              <Link key={s.slug} href={href} className={`px-2.5 py-1.5 text-xs font-bold transition-colors sm:px-3 sm:text-sm ${active ? "bg-[#C5F451] text-[#000000]" : "border border-[#FFFFFF]/20 text-[#FFFFFF] hover:border-[#7546E8] hover:bg-[#7546E8]"}`}>
                <span className="mr-1 opacity-75">{s.number}</span>{s.name.split(" ")[0]}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}