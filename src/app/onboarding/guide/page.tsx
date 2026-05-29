"use client";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { OnboardingShell } from "@/components/OnboardingShell";

const GUIDE = Array.from({ length: 6 }).map(() => ({
  title: "Shoulder Width",
  how: "Measure from the tip of one shoulder across the back to the other.",
  tip: "Use a straight line; don’t curve around the back.",
}));

export default function Guide() {
  const router = useRouter();
  return (
    <OnboardingShell
      variant="white"
      title="Take Perfect Measurements for a Flawless Fit"
      subtitle="Follow this step-by-step guide to capture precise body measurements. All you need is a measuring tape, a mirror, and a few minutes — we’ll handle the rest to ensure your custom avatar and outfits fit like a glove."
    >
      <button onClick={() => router.back()} className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-black/[0.04] px-3 py-2 text-sm text-ink"><ChevronLeft className="h-4 w-4" /> Back</button>
      <div className="grid gap-6 md:grid-cols-3">
        {GUIDE.map((g, i) => (
          <div key={i}>
            <h3 className="font-display text-xl font-semibold text-ink">{g.title}</h3>
            <p className="mt-2 text-sm text-ink-80"><span className="font-semibold text-ink">How:</span> {g.how}</p>
            <div className="my-3 grid aspect-square place-items-center rounded-2xl bg-black/[0.04] text-ink-40">{i === 0 ? "🧍" : ""}</div>
            <p className="text-sm text-ink-80"><span className="font-semibold text-ink">Tip:</span> {g.tip}</p>
          </div>
        ))}
      </div>
    </OnboardingShell>
  );
}
