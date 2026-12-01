import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { SCENES, getSceneBySlug, getActivitiesByScene } from "@/data/biebData";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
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
      <Header />
      <main>
        <section className="bg-[#FFFFFF] pt-24 text-[#000000]">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 md:items-center md:py-16">
            <div className="md:col-span-6">
              <div className="inline-flex items-center gap-2 bg-[#7546E8] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
                <span>Scene {scene.number}</span><span>—</span><span>{scene.name}</span>
              </div>
              <h1 className="mt-4 text-4xl font-extrabold leading-none tracking-tight sm:text-6xl">{scene.headline}</h1>
              <p className="mt-4 text-base leading-relaxed text-[#000000]/85 sm:text-lg">{scene.description}</p>
              <div className="mt-6 inline-flex items-start gap-2.5 bg-[#000000] p-4 text-sm text-[#FFFFFF]">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]" />
                <span>{scene.discoverSummary}</span>
              </div>
            </div>
          <div className="md:col-span-6">
              <CornerFrame src={scene.heroImage} alt={scene.heroAlt} aspectClass="aspect-[4/3]" priority />
            </div>
          </div>
        </section>
        <section className="bg-[#7546E8] text-[#FFFFFF]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block bg-[#C5F451] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#000000]">Programma</span>
                <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Activiteiten in deze scene</h2>
              </div>
              <p className="text-sm text-[#FFFFFF]/90">Kies een sessie voor het programma en om je direct aan te melden.</p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {activities.map((a) => <ActivityCard key={a.slug} activity={a} />)}
            </div>
          </div>
        </section>

        <section className="bg-[#FFFFFF] text-[#000000]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-[#000000] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#C5F451]">
                  <Sparkles className="h-3.5 w-3.5" />Niet gezocht. Wel gevonden.
                </span>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Meer ontdekken in de bieb</h2>
              </div>
              <p className="max-w-md text-sm font-medium text-[#000000]/75">Nieuwsgierig naar wat er nog meer gebeurt? Stap direct over naar een van de andere scenes.</p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {otherScenes.map((o) => (
                <Link key={o.slug} href={`/scenes/${o.slug}`} className="group flex flex-col justify-between border-2 border-[#000000] bg-[#FFFFFF] p-6 text-[#000000] transition-all hover:-translate-y-1 hover:bg-[#000000] hover:text-[#FFFFFF] hover:shadow-[6px_6px_0px_#7546E8]">
                  <div>
                    <span className="inline-block bg-[#C5F451] px-2 py-0.5 font-mono text-xs font-bold text-[#000000]">{o.number} — {o.name}</span>
                    <h3 className="mt-3 text-2xl font-extrabold">{o.headline}</h3>
                    <p className="mt-2 text-sm opacity-80">{o.discoverSummary}</p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#7546E8] group-hover:text-[#C5F451]">
                    <span>Ontdek scene</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}