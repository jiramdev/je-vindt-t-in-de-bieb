"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { ArrowUpRight } from "lucide-react";
import { SCENES } from "@/data/biebData";
import { Wordmark } from "@/components/Wordmark";

export default function QrOverviewPage() {
  const [origin, setOrigin] = useState("https://je-vindt-t-in-de-bieb.vercel.app");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF]">
      <header className="border-b border-[#FFFFFF]/15">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Wordmark href="/scenes/gaming" showSlogan />
          <span className="bg-[#7546E8] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
            QR Routing Overzicht
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-2xl">
          <span className="inline-block bg-[#C5F451] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#000000]">
            Poster naar Scene Routing
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-syne)] text-3xl font-extrabold sm:text-4xl">
            Directe QR-codes per scene
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#FFFFFF]/85">
            Elke fysieke poster verwijst zonder tussenliggend keuzescherm direct naar de bijbehorende scene-URL. Na deployment op Vercel verwijzen deze QR-codes automatisch naar de live productie-URL’s.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {SCENES.map((scene) => {
            const fullUrl = `${origin}/scenes/${scene.slug}`;
            return (
              <div
                key={scene.slug}
                className="flex flex-col justify-between border border-[#FFFFFF]/20 bg-[#000000] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C5F451]">
                      Poster {scene.number} — {scene.name}
                    </span>
                  </div>
                  <h2 className="mt-1 font-[family-name:var(--font-syne)] text-2xl font-extrabold">
                {scene.headline}
                  </h2>

                  <div className="my-6 inline-block border-4 border-[#C5F451] bg-[#FFFFFF] p-4">
                    <QRCodeSVG
                      value={fullUrl}
                      size={180}
                      bgColor="#FFFFFF"
                      fgColor="#000000"
                      level="M"
                    />
                  </div>

                  <p className="break-all font-mono text-xs text-[#FFFFFF]/75">
                    {fullUrl}
                  </p>
                </div>

                <div className="mt-5">
                  <Link
                    href={`/scenes/${scene.slug}`}
                    className="inline-flex w-full items-center justify-between bg-[#7546E8] px-4 py-3 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#C5F451] hover:text-[#000000]"
                  >
                    <span>Open {scene.name}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
