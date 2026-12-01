"use client";
import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

export function InterestButton({ activityTitle }: { activityTitle: string }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="border border-[#C5F451] bg-[#000000] p-5">
      <button type="button" onClick={() => setSaved((p) => !p)} aria-pressed={saved} className={`flex w-full items-center justify-center gap-2 px-5 py-3.5 text-base font-bold transition-colors ${saved ? "bg-[#7546E8] text-[#FFFFFF]" : "bg-[#C5F451] text-[#000000] hover:bg-[#FFFFFF]"}`}>
        {saved ? <><Check className="h-5 w-5" /><span>Opgeslagen in jouw ontdekkingen</span></> : <><Sparkles className="h-5 w-5" /><span>Ik heb interesse in deze activiteit</span></>}
      </button>
      <p className="mt-2.5 text-xs leading-relaxed text-[#FFFFFF]/75">
        {saved ? `Je ontvangt een vrijblijvende herinnering voor ${activityTitle}.` : "Vrijblijvend je interesse doorgeven — je zit nergens aan vast."}
      </p>
    </div>
  );
}