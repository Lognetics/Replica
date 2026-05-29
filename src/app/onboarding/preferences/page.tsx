"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { OnboardingShell } from "@/components/OnboardingShell";
import { useStore } from "@/lib/store";

const OCCASIONS = [
  "Wedding", "Workwear / Office", "Wedding Guest", "Date Night", "Brunch / Hangout",
  "Evening Party", "Traditional / Cultural Event", "Religious Ceremony", "Birthday / Celebration",
  "Formal Event / Gala", "Beach / Resort", "Photoshoot", "Travel / Airport Look", "School / Campus",
  "Maternity / Postpartum", "Fitness / Activewear", "Home / Lounge", "Red Carpet / Fashion Show",
  "Funeral / Memorial", "Holiday / Festive Wear",
];

export default function Preferences() {
  const router = useRouter();
  const updateProfile = useStore((s) => s.updateProfile);
  const [sel, setSel] = useState<string[]>(["Wedding", "Traditional / Cultural Event", "Photoshoot"]);
  const toggle = (o: string) => setSel((s) => (s.includes(o) ? s.filter((x) => x !== o) : [...s, o]));

  return (
    <OnboardingShell
      variant="white"
      title="Outfit Ideas Tailored Just for You"
      subtitle="Select your occasion and explore style recommendations crafted to match your body shape, skin tone, and fit preferences. Each look is designed to highlight your best features — and it’s just the beginning."
      footer={
        <>
          <button onClick={() => router.push("/onboarding/avatar")} className="font-medium text-ink">Cancel</button>
          <button onClick={() => { updateProfile({ occasions: sel }); router.push("/onboarding/suggestions"); }} className="btn-primary">Continue to Styling</button>
        </>
      }
    >
      <div className="flex flex-wrap gap-4">
        {OCCASIONS.map((o) => {
          const on = sel.includes(o);
          return (
            <button
              key={o}
              onClick={() => toggle(o)}
              className={`rounded-full px-6 py-3 text-sm font-medium transition ${on ? "bg-btn-gradient text-white" : "border border-royal-brand/40 text-ink hover:border-royal-brand"}`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </OnboardingShell>
  );
}
