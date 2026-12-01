import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Mail } from "lucide-react";
import { ACTIVITIES, SCENES } from "@/data/biebData";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="border-t-4 border-[#C5F451] bg-[#000000] text-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <Wordmark href="/scenes/gaming" showSlogan />
            <p className="text-sm leading-relaxed text-[#FFFFFF]/75">
              Geen stoffige boekenkasten, maar een open creatieve hub voor gaming, beats, beweging en ontwerp. Stap binnen en ontdek wat bij jou past.
            </p>
            <div className="inline-block border border-[#C5F451] bg-[#000000] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#C5F451]">
              Vrije toegang voor 18–24 jaar
            </div>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5F451]">Alle Scenes</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SCENES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/scenes/${s.slug}`} className="group inline-flex items-center gap-1.5 text-[#FFFFFF]/85 hover:text-[#C5F451]">
                    <span className="font-mono text-xs text-[#C5F451]">{s.number}</span>
                    <span>{s.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5F451]">Uitgelichte Sessies</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ACTIVITIES.slice(0, 4).map((a) => (
                <li key={a.slug}>
                  <Link href={`/activities/${a.slug}`} className="text-[#FFFFFF]/80 hover:text-[#C5F451]">
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#C5F451]">Bezoek & Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#FFFFFF]/80">
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]" /><span>Centrale Bibliotheek</span></li>
              <li className="flex items-start gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]" /><span>Ma–Za 10:00–22:00<br/>Zo 12:00–18:00</span></li>
              <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]" /><span>halindttindebieb.nl</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#FFFFFF]/15 pt-6 text-xs text-[#FFFFFF]/60 sm:flex-row">
          <span>© {new Date().getFullYear()} Je vindt ’t in de bieb</span>
          <span className="font-bold uppercase tracking-widest text-[#C5F451]">Niet gezocht. Wel gevonden.</span>
        </div>
      </div>
    </footer>
  );
}