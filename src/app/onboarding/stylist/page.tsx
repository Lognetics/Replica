"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Upload, Check } from "lucide-react";
import { OnboardingShell } from "@/components/OnboardingShell";
import { toast } from "@/components/Toast";

export default function StylistOnboarding() {
  const router = useRouter();
  const [role, setRole] = useState("Fashion Stylist");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="app-bg grid place-items-center px-6">
        <div className="glass-card w-full max-w-lg p-12 text-center text-white">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-brand/30"><Check className="h-7 w-7" /></div>
          <h1 className="mt-4 font-display text-2xl font-bold">You’re all set!</h1>
          <p className="mt-2 text-sm text-white/75">Your pro profile has been submitted. Welcome to the Replica Fashion Hub.</p>
          <button onClick={() => router.push("/fashion-hub")} className="btn-primary mt-6">Go to Fashion Hub</button>
        </div>
      </div>
    );
  }

  return (
    <OnboardingShell
      title="Let’s Set Up Your Pro Stylist Profile"
      subtitle="Tell us about your creative expertise so we can showcase your skills to the right audience"
      footer={
        <>
          <button onClick={() => router.push("/style-services")} className="font-medium text-white">Cancel</button>
          <button onClick={() => setDone(true)} className="btn-primary">Publish My Profile</button>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-4">
        <div><label className="label-w">Brand Name *</label><input className="input-glass" placeholder="Styled by Naya" /></div>
        <div><label className="label-w">Phone number *</label><input className="input-glass" placeholder="🇳🇬 | 234" /></div>
        <div><label className="label-w">Years of Experience *</label><input className="input-glass" placeholder="3" /></div>
        <div><label className="label-w">National Identity Number *</label><input className="input-glass" placeholder="0000000" /></div>
      </div>
      <div className="mt-5">
        <label className="label-w">Add Service Description *</label>
        <div className="flex flex-wrap gap-6 rounded-xl border border-white/25 bg-white/[0.05] px-5 py-4">
          {["Fashion Stylist", "Makeup Artist", "Both"].map((r) => (
            <label key={r} className="flex items-center gap-2 text-sm text-white">
              <button onClick={() => setRole(r)} className={`grid h-5 w-5 place-items-center rounded border ${role === r ? "border-white bg-white/20" : "border-white/40"}`}>{role === r && <Check className="h-3 w-3" />}</button>
              {r}
            </label>
          ))}
        </div>
      </div>
      <div className="mt-5"><label className="label-w">Bio / About You *</label><textarea rows={3} className="input-glass resize-none" placeholder="Share a brief description of your style, journey, or what makes your brand unique" /></div>
      <div className="mt-5 grid place-items-center rounded-2xl border-2 border-dashed border-white/25 bg-white/[0.04] p-10 text-center text-white">
        <button className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-ink"><Upload className="mr-1 inline h-4 w-4" /> Select File</button>
        <p className="mt-3 font-semibold">Show us your style in action!</p>
        <p className="text-sm text-white/60">Upload at least two samples of your past fashion work.</p>
      </div>
    </OnboardingShell>
  );
}
