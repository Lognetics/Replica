"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { OnboardingShell } from "@/components/OnboardingShell";
import { SmartImage } from "@/components/SmartImage";
import { avatarImg } from "@/lib/data";
import { toast } from "@/components/Toast";

const TABS = ["Body Shape", "Season", "Skin Tone", "Weight"];
const OPTIONS: Record<string, string[]> = {
  "Body Shape": ["Hour Glass", "Hour Glass", "Pear", "Apple", "Diamond", "Oval"],
  Season: ["Spring", "Summer", "Autumn", "Winter"],
  "Skin Tone": ["Fair", "Light", "Medium", "Tan", "Brown", "Deep"],
  Weight: ["Slim", "Average", "Athletic", "Curvy", "Plus Size", "Full"],
};

export default function FitTwin() {
  const router = useRouter();
  const [tab, setTab] = useState("Body Shape");
  const [sel, setSel] = useState("Hour Glass");

  return (
    <OnboardingShell
      title="Meet Your Virtual Fit Twin"
      subtitle="Based on your measurements and photos, we’ve created a 3D version of you to personalize your fashion experience"
      footer={
        <>
          <button onClick={() => router.push("/onboarding/measurements")} className="font-medium text-white">Re-upload Photos</button>
          <button onClick={() => router.push("/onboarding/preferences")} className="btn-primary">Continue to Styling</button>
        </>
      }
    >
      <div className="glass-card p-5 sm:p-8">
        <div className="mx-auto flex w-fit gap-6 border-b border-white/15 pb-2">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`relative pb-2 text-sm font-medium ${tab === t ? "text-white" : "text-white/50"}`}>
              {t}{tab === t && <span className="absolute -bottom-[9px] left-0 h-0.5 w-full bg-white" />}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center gap-6 lg:flex-row">
          <button className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 text-white"><ChevronLeft className="h-5 w-5" /></button>
          <div className="flex flex-1 items-end justify-center gap-6">
            <div className="text-center"><span className="mb-2 block rounded-md bg-white/10 px-3 py-1 text-xs text-white">Side View</span><SmartImage src={avatarImg(1)} seed={1} className="h-64 w-32 rounded-2xl" /></div>
            <div className="text-center"><span className="mb-2 block rounded-md bg-white/15 px-3 py-1 text-xs text-white">Front View</span><SmartImage src={avatarImg(4)} seed={4} className="h-80 w-44 rounded-2xl border border-white/20" /></div>
            <div className="text-center"><span className="mb-2 block rounded-md bg-white/10 px-3 py-1 text-xs text-white">Back View</span><SmartImage src={avatarImg(5)} seed={5} className="h-64 w-32 rounded-2xl" /></div>
          </div>
          <button className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 text-white"><ChevronRight className="h-5 w-5" /></button>
          <div className="glass-soft grid w-full grid-cols-2 gap-3 p-4 lg:w-56">
            {OPTIONS[tab].map((o, i) => (
              <button key={i} onClick={() => setSel(o)} className="text-center">
                <SmartImage src={avatarImg(i)} seed={i} className={`aspect-[3/4] w-full rounded-xl border-2 ${sel === o ? "border-white" : "border-transparent"}`} />
                <span className="mt-1 block text-xs text-white/80">{o}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </OnboardingShell>
  );
}
