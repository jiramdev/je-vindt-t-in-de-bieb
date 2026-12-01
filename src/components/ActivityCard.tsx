import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Tag } from "lucide-react";
import { Activity } from "@/data/biebData";
import { CornerFrame } from "./CornerFrame";

interface ActivityCardProps {
  activity: Activity;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <article className="group flex flex-col justify-between border border-[#FFFFFF]/20 bg-[#000000] p-4 transition-colors hover:border-[#C5F451] sm:p-5">
      <div>
        <CornerFrame
          src={activity.image}
          alt={activity.imageAlt}
          aspectClass="aspect-[16/10]"
        />

        <div className="mt-4">
          <h3 className="font-[family-name:var(--font-syne)] text-xl font-extrabold leading-snug text-[#FFFFFF] group-hover:text-[#C5F451]">
            {activity.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#FFFFFF]/85 sm:text-base">
            {activity.shortDescription}
          </p>
        </div>

        <dl className="mt-4 space-y-1.5 border-t border-[#FFFFFF]/15 pt-3 text-xs text-[#FFFFFF]/80 sm:text-sm">
          {activity.date && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-[#C5F451]" aria-hidden="true" />
              <dt className="sr-only">Datum</dt>
              <dd>{activity.date}</dd>
            </div>
          )}
          {activity.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#C5F451]" aria-hidden="true" />
              <dt className="sr-only">Locatie</dt>
              <dd>{activity.location}</dd>
            </div>
          )}
          {activity.price && (
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 shrink-0 text-[#C5F451]" aria-hidden="true" />
              <dt className="sr-only">Prijs</dt>
              <dd>{activity.price}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-6">
        <Link
          href={`/activities/${activity.slug}`}
          className="inline-flex w-full items-center justify-between bg-[#C5F451] px-4 py-3 text-sm font-bold text-[#000000] transition-transform active:scale-[0.99] hover:bg-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
        >
          <span>Bekijk activiteit</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
