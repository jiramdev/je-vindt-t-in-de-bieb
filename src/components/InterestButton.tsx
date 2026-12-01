"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

interface InterestButtonProps {
  activityTitle: string;
}

export function InterestButton({ activityTitle }: InterestButtonProps) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="border border-[#C5F451] bg-[#000000] p-5">
      <button
        type="button"
        onClick={() => setSaved((prev) => !prev)}
        aria-pressed={saved}
        className={`flex w-full items-center justify-center gap-2 px-5 py-3.5 text-base font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] ${
          saved
            ? "bg-[#7546E8] text-[#FFFFFF]"
            : "bg-[#C5F451] text-[#000000] hover:bg-[#FFFFFF]"
        }`}
      >
        {saved ? (
          <>
            <Check className="h-5 w-5" aria-hidden="true" />
            <span>Opgeslagen in jouw ontdekkingen</span>
          </>
        ) : (
          <>
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <span>Ik heb interesse in deze activiteit</span>
          </>
        )}
      </button>
      <p className="mt-2.5 text-xs leading-relaxed text-[#FFFFFF]/75">
        {saved
          ? `PoC-demonstratie: "${activityTitle}" is gemarkeerd als interesse. In een vervolgfase kan dit gekoppeld worden aan een vrijblijvende herinnering of aanmelding.`
          : "PoC-demonstratie: dit is een interactief prototype zonder definitieve boeking of betaling."}
      </p>
    </div>
  );
}
