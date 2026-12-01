import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, MapPin, Tag, CheckCircle2, Info } from "lucide-react";
import { ACTIVITIES, getActivityBySlug, getSceneBySlug } from "@/data/biebData";
import { Wordmark } from "@/components/Wordmark";
import { CornerFrame } from "@/components/CornerFrame";
import { InterestButton } from "@/components/InterestButton";

export function generateStaticParams() { return ACTIVITIES.map((a) => ({ slug: a.slug })); }

export default async function ActivityDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) notFound();
  const parentScene = getSceneBySlug(activity.sceneSlug);

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF]">
      <header className="border-b border-[#FFFFFF]/15">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Wordmark href={parentScene ? `/scenes/${parentScene.slug}` : "/scenes/gaming"} />
          {parentScene && (
            <Link className="inline-flex items-center gap-2 bg-[#7546E8] px-3.5 py-2 text-xs font-bold text-[#FFFFFF] hover:bg-[#C5F451] hover:text-[#000000] sm:text-sm" href={`/scenes/${parentScene.slug}`}>
              <ArrowLeft className="h-4 w-4"/><span>Terug naar {parentScene.name}</span>
            </Link>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <div role="note" className="mb-6 flex items-start gap-2.5 border border-[#7546E8] bg-[#7546E8]/20 p-3.5 text-xs sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]"/>
          <p><strong>Demonstratie-inhoud:</strong> Deze activiteit, datum, locatie en prijs dienen als voorbeeld binnen het Proof of Concept <em>Je vindt ’t in de bieb</em>.</p>
        </div>
        {parentScene && <div className="mb-3 inline-block bg-[#C5F451] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#0000]">Scene {parentScene.number} — {parentScene.name}</div>}
        <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{activity.title}</h1>
        <p className="mt-4 text-lg font-medium leading-relaxed text-[#FFFFFF]/90">{activity.shortDescription}</p>
        <div className="mt-8"><CornerFrame alt="{activity.imageAlt}" aspectClass="aspect-[16/9]" priority src="{activity.image}"/></div>
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <div className="space-y-6 md:col-span-7">
            <section><h2 className="text-xl font-extrabold text-[#C5F451] sm:text-2xl">Over deze activiteit</h2><p className="mt-3 text-base leading-relaxed text-[#FFFFFF]/90">{activity.detailedDescription}</p></section>
            <section>
              <h2 className="text-xl font-extrabold">Wat kun je verwachten</h2>
              <ul className="mt-3 space-y-2.5">{activity.highlights.map((item) => (<li key={item} className="flex items-start gap-2.5 text-sm sm:text-base"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C5F451]"/><span>{item}</span></li>))}</ul>
            </section>
          </div>
          <aside className="space-y-6 md:col-span-5">
            <div className="border border-[#FFFFFF]/20 p-5">
              <h2 className="text-lg font-extrabold">Praktische informatie</h2>
              <dl className="mt-4 space-y-3.5 text-sm">
                {activity.date && <div className="flex items-start gap-3"><Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]"/><div><dt className="text-xs uppercase text-[#FFFFFF]/60">Datum</dt><dd>{activity.date}</dd></div></div>}
                {activity.time && <div className="flex items-start gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]"/><div><dt className="text-xs uppercase text-[#FFFFFF]/60">Tijd</dt><dd>{activity.time}</dd></div></div>}
                {activity.location && <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]"/><div><dt className="text-xs uppercase text-[#FFFFFF]/60">Locatie</dt><dd>{activity.location}</dd></div></div>}
                {activity.price && <div className="flex items-start gap-3"><Tag className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]"/><div><dt className="text-xs uppercase text-[#FFFFFF]/60">Kosten</dt><dd>{activity.price}</dd></div></div>}
              </dl>
            </div>
            <InterestButton activityTitle={activity.title}/>
          </aside>
        </div>
      </main>
    </div>
  );
}
