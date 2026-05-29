"use client";
import Link from "next/link";
import { Plus, ScanLine, Camera, Glasses, ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { useStore } from "@/lib/store";
import { fashionImg } from "@/lib/data";

const STAGES = [
  { n: 1, label: "Request Received", sub: "" },
  { n: 2, label: "In Tailoring", sub: "Estimated completion: May 25, 2024" },
  { n: 3, label: "In final stitch", sub: "" },
  { n: 4, label: "Ready for Delivery", sub: "" },
];

export default function Dashboard() {
  const { profile, savedBoards } = useStore();
  const firstSaved = savedBoards.length ? fashionImg(0) : null;

  return (
    <div className="space-y-6 p-5 sm:p-8">
      {/* Greeting */}
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">Welcome back, {profile.name},</h1>
        <p className="mt-1 text-white/70">Design a look today that makes confidence your best accessory</p>
      </div>

      {/* Hero */}
      <section className="glass-card overflow-hidden p-7 sm:p-9">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-white sm:text-[40px] sm:leading-tight">
              Unlock Your Full Style Potential
            </h2>
            <p className="mt-3 max-w-xl text-white/75">
              Upgrade to premium and enjoy unlimited AI outfit suggestions, exclusive designer access, and
              real-time avatar styling tools. Your next signature look is just one click away.
            </p>
            <Link href="/upgrade" className="btn-primary mt-6 inline-flex">
              Go Premium
            </Link>
          </div>
          <SmartImage
            src={fashionImg(3)}
            seed={1}
            className="h-44 w-72 shrink-0 rounded-2xl border border-white/20 lg:h-48"
            alt="Style preview"
          />
        </div>
      </section>

      {/* Immersive studio promo */}
      <Link href="/immersive" className="group block">
        <section className="glass-card flex flex-col items-start justify-between gap-4 p-6 transition hover:border-white/40 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-btn-gradient text-white"><ScanLine className="h-6 w-6" /></span>
            <div>
              <p className="font-display text-lg font-semibold text-white">Immersive Studio — new</p>
              <p className="text-sm text-white/70">Scan your body for fit-matched looks, try garments on in AR, or step into the VR runway.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-white/80">
            <span className="flex items-center gap-1.5 text-sm"><Camera className="h-4 w-4" /> AR</span>
            <span className="flex items-center gap-1.5 text-sm"><Glasses className="h-4 w-4" /> VR</span>
            <span className="inline-flex items-center gap-1 font-semibold text-white">Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </div>
        </section>
      </Link>

      {/* Two columns */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Style boards */}
        <section className="glass-card p-6">
          <h3 className="font-display text-lg font-semibold text-white">Your Style Boards/Saved Outfits</h3>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <Link href="/inspiration" className="overflow-hidden rounded-2xl">
              {firstSaved ? (
                <SmartImage src={firstSaved} seed={0} className="aspect-square w-full" alt="Saved outfit" />
              ) : (
                <Placeholder />
              )}
            </Link>
            <Link href="/style-my-look" className="block"><Placeholder /></Link>
            <Link href="/style-my-look" className="block"><Placeholder /></Link>
            <Link href="/style-my-look" className="block"><Placeholder /></Link>
          </div>
        </section>

        {/* Workflow stages */}
        <section className="glass-card p-6">
          <h3 className="font-display text-lg font-semibold text-white">Workflow stages</h3>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-white/70">
              <span>Progress</span>
              <span>0%</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/20">
              <div className="h-full w-[2%] rounded-full bg-white" />
            </div>
          </div>
          <ol className="mt-6 space-y-5">
            {STAGES.map((s) => (
              <li key={s.n} className="flex items-start gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/20 text-sm font-semibold text-white">
                  {s.n}
                </span>
                <div>
                  <p className="font-medium text-white">{s.label}</p>
                  {s.sub && (
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-warn">
                      <span className="inline-block h-3 w-3 rounded-full border border-warn" /> {s.sub}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

function Placeholder() {
  return (
    <div className="grid aspect-square w-full place-items-center rounded-2xl border-2 border-dashed border-white/30 bg-white/[0.04] text-white/50 transition hover:border-white/60 hover:text-white">
      <Plus className="h-8 w-8" />
    </div>
  );
}
