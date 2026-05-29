"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

const PLANS = [
  { id: "starter", name: "Starter", monthly: 19, yearly: 182 },
  { id: "pro", name: "Pro", monthly: 79, yearly: 758 },
  { id: "premium", name: "Premium", monthly: 129, yearly: 1238 },
  { id: "studio", name: "Studio", monthly: 199, yearly: 1910 },
];
const FEATURES = ["Unlimited avatar creation", "HD AI renders", "Premium designer content", "Save & share style boards", "AI-powered outfit edits", "Priority stylist support"];

export default function Upgrade() {
  const [yearly, setYearly] = useState(true);
  const { setPlan } = useStore();

  return (
    <div className="space-y-8 p-5 sm:p-10 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-3xl font-bold sm:text-[40px] sm:leading-tight">Enjoy extra discounts and exclusive perks with an upgraded plan.</h1>
        <p className="mt-4 text-white/75">Access exclusive features with a single upgrade — including unlimited avatar creation, premium designer content, and personalized styling tools. Save, share, and explore style inspirations effortlessly. From AI-powered outfit edits to curated fashion boards, take full control of your look, your way</p>
        <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/10 px-2 py-2">
          <span className={`px-3 text-sm font-medium ${!yearly ? "text-white" : "text-white/60"}`}>Monthly Plan</span>
          <button onClick={() => setYearly((v) => !v)} className="relative h-7 w-12 rounded-full bg-white/30 p-1">
            <span className={`block h-5 w-5 rounded-full bg-teal-brand transition ${yearly ? "translate-x-5" : ""}`} />
          </button>
          <span className={`px-3 text-sm font-medium ${yearly ? "text-white" : "text-white/60"}`}>Yearly Plan</span>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        {PLANS.map((p) => (
          <div key={p.id} className="glass-card flex flex-col p-6">
            <span className="inline-flex w-fit rounded-full bg-btn-gradient px-4 py-1.5 text-xs font-semibold">{p.name}</span>
            <p className="mt-4 text-sm text-white/70">Lorem ipsum dolor sit amet consectetur. In lectus sed orci consectetur urna id ornare diam</p>
            <p className="mt-4 font-display text-5xl font-bold">${yearly ? p.yearly : p.monthly}<span className="text-base font-normal text-white/70">/{yearly ? "Year" : "Month"}</span></p>
            <ul className="mt-5 flex-1 space-y-3">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-white/85"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/15"><Check className="h-3.5 w-3.5" /></span>{f}</li>
              ))}
            </ul>
            <button onClick={() => { setPlan(p.id === "pro" || p.id === "premium" ? (p.id as any) : "pro"); toast(`You're now on ${p.name}`); }} className="btn-primary mt-6 w-full">Get Started Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}
