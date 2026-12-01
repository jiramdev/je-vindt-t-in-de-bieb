import Link from "next/link";
export function Wordmark({ href = "/scenes/gaming", showSlogan = false }: { href?: string; showSlogan?: boolean }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-3 focus:outline-none">
      <span aria-hidden="true" className="relative flex h-9 w-9 shrink-0 items-center justify-center bg-[#7546E8]">
        <span className="absolute left-1 top-1 h-2 w-2 border-l-2 border-t-2 border-[#C5F451]" />
        <span className="absolute right-1 top-1 h-2 w-2 border-r-2 border-t-2 border-[#C5F451]" />
        <span className="absolute bottom-1 left-1 h-2 w-2 border-b-2 border-l-2 border-[#C5F451]" />
        <span className="absolute bottom-1 right-1 h-2 w-2 border-b-2 border-r-2 border-[#C5F451]" />
        <span className="h-2 w-2 bg-[#FFFFFF] transition-transform group-hover:scale-125" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-[family-name:var(--font-syne)] text-base font-extrabold tracking-tight text-[#FFFFFF] sm:text-lg">
          Je vindt ’t in de <span className="text-[#C5F451]">bieb</span>
        </span>
        {showSlogan && <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]/70">Niet gezocht. Wel gevonden.</span>}
      </span>
    </Link>
  );
}