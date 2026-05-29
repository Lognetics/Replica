"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { OnboardingShell } from "@/components/OnboardingShell";
import { SmartImage } from "@/components/SmartImage";
import { fashionImg } from "@/lib/data";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

export default function Suggestions() {
  const router = useRouter();
  const setOnboarded = useStore((s) => s.setOnboarded);
  const [sel, setSel] = useState<number[]>([]);

  const finish = () => {
    setOnboarded(true);
    toast("Welcome to Replica!");
    router.push("/dashboard");
  };

  return (
    <OnboardingShell
      title="Design Suggestions Ready"
      subtitle="These AI-generated concepts align with your style profile and current fashion trends. Pick your favorites to personalize your feed."
      footer={
        <>
          <button onClick={() => router.push("/onboarding/preferences")} className="font-medium text-white">Modify</button>
          <button onClick={finish} className="btn-primary"><Sparkles className="h-4 w-4" /> Finish setup</button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => {
          const on = sel.includes(i);
          return (
            <button key={i} onClick={() => setSel((s) => (on ? s.filter((x) => x !== i) : [...s, i]))} className={`relative overflow-hidden rounded-2xl border-2 ${on ? "border-white" : "border-transparent"}`}>
              <SmartImage src={fashionImg(i)} seed={i} className="aspect-[3/4] w-full" />
              <span className={`absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full ${on ? "bg-white text-brand-deep" : "bg-black/30 text-white"}`}><Check className="h-4 w-4" /></span>
            </button>
          );
        })}
      </div>
    </OnboardingShell>
  );
}
