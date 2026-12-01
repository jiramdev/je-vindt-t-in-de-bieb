import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Compass, QrCode } from "lucide-react";
import { SCENES, getSceneBySlug, getActivitiesByScene } from "@/data/biebData";
import { Wordmark } from "@/components/Wordmark";
import { CornerFrame } from "@/components/CornerFrame";
import { ActivityCard } from "@/components/ActivityCard";

export function generateStaticParams() { return SCENES.map((s) => ({ slug: s.slug })); }

export default async function ScenePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const scene = getSceneBySlug(slug);
  if (!scene) notFound();
  const activities = getActivitiesByScene(scene.slug);
  const otherScenes = SCENES.filter((i) => i.slug !== scene.slug);

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF]">
      <header className="border-b border-[#FFFFFF]/15">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Wordmark href="{`/scenes/${scene.slug}`}" showSlogan/>
          <Link className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/30 px-3 py-1.5 text-xs font-medium text-[#FFFFFF] hover:border-[#C5F451] hover:text-[#C5F451]" href="/qr">
            <QrCode className="h-3.5 w-3.5 text-[#C5F451]"/><span>QR Demo</span>
          </Link>
        </div>
      </header>
      <main>
        <section className="border-b border-[#FFFFFF]/15 bg-[#7546E8] text-[#FFFFFF]">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-6">
                <div className="inline-flex items-center gap-2 bg-[#000000] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C5F451]">
                  <span>Scene {scene.number}</span><span>—</span><span>{scene.name}</span>
                </div>
                <h1 className="mt-4 text-4xl font-extrabold leading-none tracking-tight sm:text-5xl lg:text-6xl">{scene.headline}</h1>
                <p className="mt-4 text-base leading-relaxed sm:text-lg">{scene.description}</p>
                <div className="mt-6 inline-flex items-start gap-2.5 bg-[#000000]/90 p-3.5 text-sm">
                  <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]"/><span>{scene.discoverSummary}</span>
                </div>
              </div>
              <div className="md:col-span-6"><CornerFrame alt={scene.heroAlt} aspectClass="aspect-[4/3]" priority src={scene.heroImage}/></div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
            <span className="inline-block bg-[#C5F451] px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-[#000000]">Activiteiten in deze scene</span>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Dit kun je nu ontdekken</h2>
            </div>
            <p className="text-xs text-[#FFFFFF]/70">Let op: onderstaande activiteiten zijn demonstratie-items voor dit PoC.</p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">{activities.map((a) => <ActivityCard activity={a} key={a.slug}/>)}</div>
        </section>
        <section className="border-t border-[#FFFFFF]/15 bg-[#000000]">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C5F451]">Niet gezocht. Wel gevonden.</p>
            <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">Meer ontdekken in de bieb</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {otherScenes.map((o) => (
                <Link className="group flex items-center justify-between border border-[#FFFFFF]/20 p-4 transition-colors hover:border-[#7546E8] hover:bg-[#7546E8]" href="{`/scenes/${o.slug}`}" key={o.slug}>
                  <div>
                    <span className="text-xs font-bold text-[#C5F451] group-hover:text-[#FFFFFF]">{o.number} — {o.name}</span>
                    <p className="mt-1 text-base font-extrabold">{o.headline}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#C5F451] group-hover:text-[#FFFFFF]"/>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#FFFFFF]/15 py-6 text-center text-xs text-[#FFFFFF]/60">Je vindt ’t in de bieb — Niet gezocht. Wel gevonden. (Fontys ICT × Amexio × KB PoC)</footer>
    </div>
  );
}
