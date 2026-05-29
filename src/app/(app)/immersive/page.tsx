"use client";
import { useState } from "react";
import { ScanLine, Camera, Glasses, Sparkles } from "lucide-react";
import { BodyScan } from "@/components/immersive/BodyScan";
import { ARTryOn } from "@/components/immersive/ARTryOn";
import { VRRunway } from "@/components/immersive/VRRunway";

const TABS = [
  { key: "scan", label: "Live Body Scan", icon: ScanLine },
  { key: "ar", label: "AR Try-On", icon: Camera },
  { key: "vr", label: "VR Runway", icon: Glasses },
] as const;

export default function Immersive() {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("scan");

  return (
    <div className="space-y-6 p-5 sm:p-8">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white"><Sparkles className="h-3.5 w-3.5" /> Immersive Studio</span>
        <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-[34px]">Scan, Try-On & Step Into VR</h1>
        <p className="mt-1 max-w-2xl text-white/75">Use your camera to scan your body for fit-matched outfits, project garments onto yourself in AR, or explore a 360° VR runway.</p>
      </div>

      <div className="inline-flex flex-wrap gap-2 rounded-full bg-white/10 p-1.5">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`tab flex items-center gap-2 ${tab === t.key ? "bg-white text-brand-deep" : "text-white/70 hover:text-white"}`}>
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === "scan" && <BodyScan />}
      {tab === "ar" && <ARTryOn />}
      {tab === "vr" && <VRRunway />}
    </div>
  );
}
