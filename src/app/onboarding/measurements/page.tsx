"use client";
import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/OnboardingShell";
import { toast } from "@/components/Toast";

const GROUPS = [
  { h: "Upper Body", fields: ["Bust (fullest part)", "Underbust", "Shoulder width", "Sleeve length", "Upper arm circumference", "Neck circumference"] },
  { h: "Torso", fields: ["Waist (natural/smallest part)", "Back length (nape to waist)", "Front length (shoulder to waist)"] },
  { h: "Hips & Lower Body", fields: ["Hip circumference (fullest part)", "Thigh circumference)", "Inseam (crotch to ankle)"] },
  { h: "Height & Fit", fields: ["Overall Height", "Dress length", "Skirt Length"] },
];

function BodySilhouette() {
  return (
    <svg viewBox="0 0 120 220" className="h-full w-1/2" stroke="white" strokeWidth="1.4" fill="none" opacity="0.85">
      <circle cx="60" cy="24" r="15" />
      <path d="M45 38 C40 60 38 70 34 110 M75 38 C80 60 82 70 86 110" />
      <path d="M44 40 L76 40 L80 95 L72 130 L66 200 L54 200 L48 130 L40 95 Z" />
      <path d="M34 110 L30 150 M86 110 L90 150" />
    </svg>
  );
}

export default function Measurements() {
  const router = useRouter();
  return (
    <OnboardingShell
      title="Let's Get Your Perfect Fit"
      subtitle="We’ll use your measurements and body photos to generate your personal avatar and offer the best styling suggestions tailored to you"
      footer={
        <>
          <span className="text-white/80">Need help measuring? <button onClick={() => router.push("/onboarding/guide")} className="font-semibold text-white underline">View Measurement Guide</button></span>
          <button onClick={() => router.push("/onboarding/avatar")} className="btn-primary">Proceed</button>
        </>
      }
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="glass-card flex items-center justify-center gap-4 p-8"><BodySilhouette /><BodySilhouette /></div>
        <div>
          <p className="mb-4 font-display text-lg font-semibold text-white">Enter Your Measurements</p>
          <div className="space-y-6">
            {GROUPS.map((g) => (
              <div key={g.h}>
                <p className="mb-2 font-display font-semibold text-white">{g.h}</p>
                <div className="grid gap-4 sm:grid-cols-3">
                  {g.fields.map((f) => (
                    <div key={f}>
                      <label className="mb-1 block text-xs text-white/70">{f}</label>
                      <input className="input-glass py-2.5" placeholder="cm" inputMode="numeric" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </OnboardingShell>
  );
}
