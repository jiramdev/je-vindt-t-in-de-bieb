"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";

export function SignupBox({ title, spots }: { title: string; spots?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border-2 border-[#000000] bg-[#C5F451] p-6 text-[#000000]">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <h3 className="text-xl font-extrabold">Je plek is gereserveerd</h3>
        </div>
        <p className="mt-2 text-sm font-medium leading-relaxed">
          Top{name ? `, ${name}` : ""}! We hebben je aanmelding voor <strong>{title}</strong> genoteerd{email ? ` en een bevestiging gestuurd naar ${email}` : ""}.
        </p>
        <button type="button" onClick={() => setSubmitted(false)} className="mt-4 border border-[#000000] px-3 py-1.5 text-xs font-bold uppercase tracking-wider hover:bg-[#000000] hover:text-[#FFFFFF]">
          Aanmelding wijzigen
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="border-2 border-[#000000] bg-[#FFFFFF] p-6 text-[#000000] shadow-[6px_6px_0px_#7546E8]">
      <div className="flex items-center justify-between gap-2">
        <span className="bg-[#7546E8] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">Direct aanmelden</span>
        {spots && <span className="inline-flex items-center gap-1 text-xs font-bold text-[#000000]"><Users className="h-3.5 w-3.5" />{spots}</span>}
      </div>
      <h3 className="mt-3 text-xl font-extrabold">Meld je aan voor deze sessie</h3>
      <p className="mt-1 text-sm text-[#000000]/75">Deelname is laagdrempelig. Laat je gegevens achter om je plek vast te zetten.</p>
      <div className="mt-4 space-y-3">
        <div>
          <label htmlFor="signup-name" className="block text-xs font-bold uppercase tracking-wider">Voornaam</label>
          <input id="signup-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Bijv. Sam" className="mt-1 w-full border-2 border-[#000000] bg-[#FFFFFF] px-3 py-2.5 text-sm font-medium focus:border-[#7546E8] focus:outline-none" />
        </div>
        <div>
          <label htmlFor="signup-email" className="block text-xs font-bold uppercase tracking-wider">E-mailadres</label>
          <input id="signup-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="sam@voorbeeld.nl" className="mt-1 w-full border-2 border-[#000000] bg-[#FFFFFF] px-3 py-2.5 text-sm font-medium focus:border-[#7546E8] focus:outline-none" />
        </div>
      </div>
      <button type="submit" className="mt-5 flex w-full items-center justify-between bg-[#000000] px-5 py-3.5 text-sm font-bold text-[#C5F451] transition-colors hover:bg-[#7546E8] hover:text-[#FFFFFF]">
        <span>Aanmelden voor activiteit</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}