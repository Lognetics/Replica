"use client";
import { useState } from "react";
import { Gift, Users, Award, UserPlus, Mail, Send, Copy, Check, Megaphone, ClipboardCheck, Facebook, Instagram } from "lucide-react";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

const STAGES = [
  { label: "Stage 1: Rising Star", range: "0-299 Points", pct: 60 },
  { label: "Stage 2: Influencer", range: "300-699 Points", pct: 0 },
  { label: "Stage 3: Style Icon", range: "700-1000 Points", pct: 0 },
];
const TIERS = [
  ["Daily Login", "+5 points", "Once per day"],
  ["Referral (Completed Registration)", "+5 points per user", "Unlimited"],
  ["Follow on social media", "+2 points per platform", "One-time per platform"],
  ["Successful Purchase", "+10 points per N50,000+ spent", "Per transaction"],
  ["Service Delivery (Design/Sale)", "+10 points", "Per delivery"],
  ["Login Streak – 7 Days", "+15 bonus points", "Weekly"],
  ["Login Streak – 14 Days", "+30 bonus points", "Bi-weekly"],
];

export default function Referrals() {
  const name = useStore((s) => s.profile.name);
  const link = `replica.style/join/${name.toLowerCase().replace(/\s/g, "") || "fatima23"}`;
  const [copied, setCopied] = useState(false);

  const copy = () => { navigator.clipboard?.writeText(link).catch(() => {}); setCopied(true); toast("Link copied"); setTimeout(() => setCopied(false), 1600); };

  return (
    <div className="space-y-7 p-5 sm:p-8 text-white">
      <div className="flex justify-end">
        <button onClick={() => toast("Refer a friend")} className="flex items-center gap-2 text-sm font-medium text-white/90"><Gift className="h-4 w-4" /> Refer A Friend</button>
      </div>

      {/* Invite hero */}
      <section>
        <h1 className="font-display text-2xl font-bold sm:text-[34px]">Invite Friends. Earn Rewards</h1>
        <p className="mt-1 max-w-3xl text-white/75">Turn your network into perks. Share your referral link and unlock exclusive rewards when your friends join and create their style with Replica.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            { i: Megaphone, t: "Send Invitations", d: "Invite your friends using your link." },
            { i: ClipboardCheck, t: "Registration", d: "They sign up and create their first avatar." },
            { i: Gift, t: "Unlock Reward", d: "from exclusive outfit packs to premium avatar slots" },
          ].map((s) => (
            <div key={s.t} className="text-center">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-white/10"><s.i className="h-9 w-9 text-white" /></div>
              <p className="mt-3 font-display font-semibold">{s.t}</p>
              <p className="mt-1 text-sm text-white/70">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Invite link + email */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-lg font-semibold">Invite Your Friends</h3>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex flex-1 items-center justify-between rounded-xl border border-white/30 bg-white/[0.06] px-4 py-3">
              <span className="text-sm">{link}</span>
              <button onClick={copy} className="text-sm font-medium">{copied ? <Check className="h-4 w-4" /> : "Copy Link"}</button>
            </div>
            <button onClick={() => toast("Shared to Facebook")} className="grid h-10 w-10 place-items-center rounded-full border border-white/30"><Facebook className="h-4 w-4" /></button>
            <button onClick={() => toast("Shared to Instagram")} className="grid h-10 w-10 place-items-center rounded-full border border-white/30"><Instagram className="h-4 w-4" /></button>
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold">Invite Friends Via Email</h3>
          <form onSubmit={(e) => { e.preventDefault(); toast("Invite sent"); }} className="mt-3 flex items-center gap-2">
            <div className="relative flex-1"><Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" /><input className="input-glass pl-9" placeholder="Email Address" /></div>
            <button className="grid h-11 w-11 place-items-center rounded-xl bg-btn-gradient"><Send className="h-5 w-5" /></button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-5 sm:grid-cols-3">
        {[{ i: UserPlus, l: "Invitations Sent", v: 7 }, { i: Award, l: "Rewards Earned", v: 7 }, { i: Users, l: "Signups via You", v: 7 }].map((s) => (
          <div key={s.l} className="flex items-center gap-4 rounded-2xl bg-white p-5 text-ink">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-brand/10 text-teal-brand"><s.i className="h-6 w-6" /></span>
            <div><p className="text-sm text-ink-60">{s.l}</p><p className="font-display text-2xl font-bold">{s.v}</p></div>
          </div>
        ))}
      </section>

      {/* Journey tracker */}
      <section>
        <h2 className="font-display text-2xl font-bold">Style Journey Tracker</h2>
        <div className="mt-4 space-y-5">
          {STAGES.map((s) => (
            <div key={s.label} className="glass-soft p-4">
              <div className="flex items-center justify-between"><span className="font-semibold">{s.label}</span><span className="text-sm">{s.pct}%</span></div>
              <div className="mt-2 h-2 w-full rounded-full bg-white/20"><div className="h-full rounded-full bg-teal-brand" style={{ width: `${s.pct}%` }} /></div>
              <p className="mt-1 text-xs text-white/60">{s.range}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reward tiers */}
      <section className="glass-card p-6">
        <h3 className="font-display text-lg font-semibold">Reward Tiers</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-white/70"><tr className="border-b border-white/15"><th className="py-3 font-medium">Action</th><th className="py-3 font-medium">Points Earned</th><th className="py-3 font-medium">Frequency</th></tr></thead>
            <tbody>
              {TIERS.map((r) => (
                <tr key={r[0]} className="border-b border-white/10 last:border-0"><td className="py-3.5">{r[0]}</td><td className="py-3.5">{r[1]}</td><td className="py-3.5">{r[2]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
