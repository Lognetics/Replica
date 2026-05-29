"use client";
import Link from "next/link";
import { User, Plus, PersonStanding } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { fashionImg } from "@/lib/data";
import { toast } from "@/components/Toast";

const STATS = [
  { l: "Total Clients", v: 7 },
  { l: "New Requests", v: 7 },
  { l: "Ongoing Designs", v: 7 },
  { l: "Avatars Styled", v: 7 },
];
const ACTIVITY = [
  { sn: 1, name: "Jane Smith", act: "New measurement update", date: "25/05/2025" },
  { sn: 2, name: "Jane Smith", act: "Uploaded reference photo", date: "25/05/2025" },
];

export default function FashionHub() {
  return (
    <div className="space-y-6 p-5 sm:p-8 text-white">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-bold sm:text-[40px]">Welcome to your Fashion Hub!</h1>
          <p className="mt-2 text-white/75">You’re now part of our exclusive community of verified fashion designers. Manage clients, style avatars, and handle requests—all in one place.</p>
        </div>
        <div className="flex gap-5 text-sm font-medium">
          <button onClick={() => (window.location.href = "/style-my-look")} className="flex items-center gap-1.5"><PersonStanding className="h-4 w-4" /> Create Avatar</button>
          <button onClick={() => toast("Add new client")} className="flex items-center gap-1.5"><Plus className="h-4 w-4" /> Add New Client</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.l} className="flex items-center gap-4 rounded-2xl bg-white p-5 text-ink">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-brand/10 text-teal-brand"><User className="h-6 w-6" /></span>
            <div><p className="text-sm text-ink-60">{s.l}</p><p className="font-display text-2xl font-bold">{s.v}</p></div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Designs in progress */}
        <section className="glass-card p-6">
          <div className="flex items-center justify-between"><h3 className="font-display text-lg font-semibold">Designs in Progress</h3><button onClick={() => toast("See all")} className="text-sm text-white/80">See All</button></div>
          <div className="mt-4 space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="glass-soft flex items-center gap-4 p-4">
                <div className="flex-1">
                  <p className="font-semibold">Funmi</p>
                  <div className="mt-2 flex items-center gap-2"><div className="h-2 flex-1 rounded-full bg-white/20"><div className="h-full w-3/5 rounded-full bg-royal-brand" /></div><span className="text-sm">60%</span></div>
                  <p className="mt-1 text-xs text-warn">⏱ Estimated completion: May 25, 2024</p>
                </div>
                <button onClick={() => toast("Opening design")} className="text-sm font-medium">View</button>
              </div>
            ))}
          </div>
        </section>

        {/* Client directory */}
        <section className="glass-card p-6">
          <div className="flex items-center justify-between"><h3 className="font-display text-lg font-semibold">Client Directory</h3><button onClick={() => toast("See all")} className="text-sm text-white/80">See All</button></div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <SmartImage src={fashionImg(0)} seed={0} className="aspect-square w-full rounded-2xl" />
            {Array.from({ length: 5 }).map((_, i) => (
              <button key={i} onClick={() => toast("Add client")} className="grid aspect-square place-items-center rounded-2xl border-2 border-dashed border-white/30 text-white/50 hover:border-white/60"><Plus className="h-7 w-7" /></button>
            ))}
          </div>
        </section>
      </div>

      {/* Recent client activity */}
      <section className="glass-card p-6">
        <div className="flex items-center justify-between"><h3 className="font-display text-lg font-semibold">Recent Client Activity</h3><button onClick={() => toast("See more")} className="text-sm text-white/80">See More</button></div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-white/70"><tr className="border-b border-white/15"><th className="py-3 font-medium">S/N</th><th className="py-3 font-medium">Client Name</th><th className="py-3 font-medium">Activity</th><th className="py-3 font-medium">Date</th><th className="py-3 font-medium">Status</th><th className="py-3 font-medium">Actions</th></tr></thead>
            <tbody>
              {ACTIVITY.map((r) => (
                <tr key={r.sn} className="border-b border-white/10 last:border-0">
                  <td className="py-4">{r.sn}.</td><td className="py-4">{r.name}</td><td className="py-4">{r.act}</td><td className="py-4">{r.date}</td>
                  <td className="py-4"><span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-warn">In Progress</span></td>
                  <td className="py-4"><button onClick={() => toast("View activity")} className="font-medium">View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
