import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, MapPin, Tag, CheckCircle2, Users } from "lucide-react";
import { ACTIVITIES, getActivityBySlug, getSceneBySlug } from "@/data/biebData";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CornerFrame } from "@/components/CornerFrame";
import { SignupBox } from "@/components/SignupBox";

export function generateStaticParams() { return ACTIVITIES.map((a) => ({ slug: a.slug })); }

export default async function ActivityDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) notFound();
  const parentScene = getSceneBySlug(activity.sceneSlug);

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF]">
      <Header />
      <main>
        {/* Violet Split Hero */}
        <section className="bg-[#7546E8] pt-24 text-[#FFFFFF]">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            {parentScene && (
              <Link href={`/scenes/${parentScene.slug}`} className="inline-flex items-center gap-2 bg-[#000000] px-3.5 py-2 text-xs font-bold text-[#C5F451] transition-colors hover:bg-[#C5F451] hover:text-[#000000]">
                <ArrowLeft className="h-4 w-4" />
                <span>Terug naar {parentScene.number} {parentScene.name}</span>
              </Link>
            )}
            <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-[#C5F451] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#000000]">{activity.category}</span>
                  <span className="bg-[#000000]/80 px-2.5 py-0.5 text-xs font-bold text-[#FFFFFF]">{activity.level}</span>
                </div>
                <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">{activity.title}</h1>
                <p className="mt-4 text-base leading-relaxed text-[#FFFFFF]/95 sm:text-lg">{activity.shortDescription}</p>
              </div>
              <div className="md:col-span-6">
                <CornerFrame src={activity.image} alt={activity.imageAlt} aspectClass="aspect-[16/10]" priority />
              </div>
            </div>
          </div>
        </section>

        {/* Wit Content & Aanmeld-blok */}
        <section className="bg-[#FFFFFF] text-[#000000]">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 md:py-16">
            <div className="space-y-8 md:col-span-7">
              <div>
                <span className="inline-block bg-[#000000] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#C5F451]">Over deze sessie</span>
                <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Wat ga je doen?</h2>
                <p className="mt-3 text-base leading-relaxed text-[#000000]/85">{activity.detailedDescription}</p>
              </div>

              <div className="border-t-2 border-[#000000] pt-6">
                <h3 className="text-xl font-extrabold">Dit neem je mee</h3>
                <ul className="mt-4 space-y-3">
                  {activity.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#7546E8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t-2 border-[#000000] pt-6">
                <h3 className="text-xl font-extrabold">Programma & opbouw</h3>
                <div className="mt-4 divide-y divide-[#000000]/15 border-2 border-[#000000]">
                  {activity.schedule.map((slot) => (
                    <div key={slot.time} className="flex items-center gap-4 p-4">
                      <span className="bg-[#C5F451] px-2.5 py-1 font-mono text-xs font-bold text-[#000000]">{slot.time}</span>
                      <span className="text-sm font-bold">{slot.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-6 md:col-span-5">
              <div className="border-2 border-[#000000] bg-[#000000] p-6 text-[#FFFFFF]">
                <h2 className="text-lg font-extrabold text-[#C5F451]">Praktische details</h2>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="flex items-start gap-3"><Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]" /><div><dt className="text-xs uppercase text-[#FFFFFF]/60">Datum</dt><dd className="font-bold">{activity.date}</dd></div></div>
                  <div className="flex items-start gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]" /><div><dt className="text-xs uppercase text-[#FFFFFF]/60">Tijd</dt><dd className="font-bold">{activity.time}</dd></div></div>
                  <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]" /><div><dt className="text-xs uppercase text-[#FFFFFF]/60">Locatie</dt><dd className="font-bold">{activity.location}</dd></div></div>
                  <div className="flex items-start gap-3"><Users className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]" /><div><dt className="text-xs uppercase text-[#FFFFFF]/60">Niveau</dt><dd className="font-bold">{activity.level}</dd></div></div>
                  <div className="flex items-start gap-3"><Tag className="mt-0.5 h-4 w-4 shrink-0 text-[#C5F451]" /><div><dt className="text-xs uppercase text-[#FFFFFF]/60">Toegang</dt><dd className="font-bold">{activity.price}</dd></div></div>
                </dl>
              </div>
              <SignupBox title={activity.title} spots={activity.spots} />
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}