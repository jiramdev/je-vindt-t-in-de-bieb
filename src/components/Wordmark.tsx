import Link from "next/link";
export function Wordmark({ href = "/scenes/gaming", showSlogan = false }: { href?: string; showSlogan?: boolean }) {
  return (
    <Link href={href} className="group inline-flex flex-col leading-none focus:outline-none">
      <span className="font-[family-name:var(--font-syne)] text-lg font-extrabold tracking-tight text-[#FFFFFF] sm:text-xl">
        Je vindt ’t in de <span className="bg-[#C5F451] px-1.5 py-0.5 text-[#000000]">bieb</span>
      </span>
      {showSlogan && <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]/70">Niet gezocht. Wel gevonden.</span>}
    </Link>
  );
}