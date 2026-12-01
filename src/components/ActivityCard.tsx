import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Users } from "lucide-react";
import { Activity } from "@/data/biebData";
import { CornerFrame } from "./CornerFrame";

export function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <article className="group flex flex-col justify-between border-2 border-[#FFFFFF]/20 bg-[#000000] p-5 transition-all hover:border-[#C5F451]">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="bg-[#7546E8] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">{activity.category}</span>
          <span className="text-xs font-bold text-[#C5F451]">{activity.spots}</span>
        </div>
        <CornerFrame src={activity.image} alt={activity.imageAlt} aspectClass="aspect-[16/10]" />
        <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#FFFFFF] group-hover:text-[#C5F451]">{activity.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#FFFFFF]/80">{activity.shortDescription}</p>
        <dl className="mt-4 space-y-1.5 border-t border-[#FFFFFF]/15 pt-3 text-xs text-[#FFFFFF]/85">
          <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-[#C5F451]" /><dd>{activity.date} · {activity.time}</dd></div>
          <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#C5F451]" /><dd>{activity.location}</dd></div>
          <div className="flex items-center gap-2"><Users className="h-4 w-4 text-[#C5F451]" /><dd>{activity.level} · {activity.price}</dd></div>
        </dl>
      </div>
      <Link href={`/activities/${activity.slug}`} className="mt-6 inline-flex w-full items-center justify-between bg-[#C5F451] px-4 py-3 text-sm font-bold text-[#000000] transition-colors hover:bg-[#FFFFFF]">
        <span>Bekijk & meld je aan</span>
        <ArrowUpRight className="h-w-4" />
      </Link>
    </article>
  );
}