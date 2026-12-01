import Link from "next/link";
import { SCENES } from "@/data/biebData";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-[#FFFFFF]/15 bg-[#000000] text-[#FFFFFF]">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12">
        <div className="space-y-3 md:col-span-5">
          <Wordmark href="/scenes/gaming" showSlogan />
          <p className="text-sm leading-relaxed text-[#FFFFFF]/75">
            De bibliotheek als open makerspace en ontmoetingsplek. Ontdek workshops, studio’s en sessies die passen bij wat jij al tof vindt.
          </p>
        </div>
        <div className="md:col-span-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5F451]">Ontdek per scene</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {SCENES.map((s) => (
            <li key={s.slug}>
                <Link href={`/scenes/${s.slug}`} className="text-[#FFFFFF]/80 transition-colors hover:text-[#C5F451]">
                  {s.number} — {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5F451]">De Bieb</h2>
          <ul className="mt-3 space-y-2 text-sm text-[#FFFFFF]/75">
            <li>Centrale Bibliotheek</li>
            <li>Ma – Za: 10:00 – 22:00</li>
            <li>Zo: 12:00 – 18:00</li>
            <li className="pt-1 text-[#FFFFFF]">Vrije inloop voor jongeren</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#FFFFFF]/10 py-5">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 px-4 text-xs text-[#FFFFFF]/60 sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} Je vindt ’t in de bieb</span>
          <span>NieWel gevonden.</span>
        </div>
      </div>
    </footer>
  );
}