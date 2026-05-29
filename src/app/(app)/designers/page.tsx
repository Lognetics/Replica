"use client";
import { useEffect, useRef, useState } from "react";
import { Search, MapPin, Star, Check, Paperclip, Send, ImageIcon } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { SiteFooter } from "@/components/app/SiteFooter";
import { avatarImg } from "@/lib/data";
import { useStore, newId } from "@/lib/store";
import { toast } from "@/components/Toast";

const TABS = ["Find Designer", "Request Design", "Active Request"] as const;
type Tab = (typeof TABS)[number];

const DESIGNERS = Array.from({ length: 4 }).map((_, i) => ({
  id: "d" + i,
  name: "Tee Reb Couture",
  specialty: "Bridal & Special Occasion",
  available: i !== 2,
  avatar: 3,
}));
const STEPS = ["Request Received", "In Tailoring", "In final stitch", "Ready for Delivery"];

export default function Designers() {
  const [tab, setTab] = useState<Tab>("Find Designer");
  const addRequest = useStore((s) => s.addRequest);

  // request form
  const [form, setForm] = useState({ event: "", date: "", budget: "", prefs: "", notes: "" });
  // chat
  const [msgs, setMsgs] = useState([
    { role: "them", text: "Hello! I'm excited to work on your wedding outfit design.", time: "09:00 AM" },
    { role: "me", text: "How much do you charge.", time: "09:00 AM" },
  ]);
  const [input, setInput] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = () => {
    if (!input.trim()) return;
    setMsgs((m) => [...m, { role: "me", text: input, time: "Now" }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, { role: "them", text: "Great! I'll prepare a quote and a few concepts for you shortly.", time: "Now" }]), 900);
  };

  const submitRequest = () => {
    if (!form.event || !form.prefs) return toast("Add event type and design preferences");
    addRequest({ id: newId("r"), designer: "Tee Reb Couture", brief: `${form.event} — ${form.prefs}`, stage: 0, createdAt: Date.now() });
    toast("Design request submitted");
    setTab("Active Request");
  };

  return (
    <>
      <div className="space-y-6 p-5 sm:p-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-[34px]">Find Your Designer</h1>
          <p className="mt-1 text-white/75">Browse curated looks, explore trending fashion, and connect with designers shaping tomorrow’s style</p>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-40" />
          <input className="w-full rounded-2xl bg-white/90 py-3.5 pl-11 pr-4 text-sm text-ink outline-none placeholder:text-ink-40" placeholder="Search for styles, colors , occassions" />
        </div>
        <div className="inline-flex gap-2 rounded-full bg-white/10 p-1.5">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`tab ${tab === t ? "bg-white text-brand-deep" : "text-white/60 hover:text-white"}`}>{t}</button>
          ))}
        </div>

        {tab === "Find Designer" && (
          <div className="grid gap-5 lg:grid-cols-2">
            {DESIGNERS.map((d) => (
              <div key={d.id} className="glass-card p-5 text-white">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <SmartImage src={avatarImg(d.avatar)} seed={d.avatar} className="h-12 w-12 rounded-full" rounded="rounded-full" />
                    <div><p className="font-semibold">{d.name}</p><p className="text-sm text-white/70">{d.specialty}</p></div>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs ${d.available ? "bg-white/15 text-white" : "bg-critical/20 text-critical"}`}>{d.available ? "Available Now" : "Unavailable"}</span>
                </div>
                <p className="mt-4 flex items-center gap-1 text-sm text-white/70"><MapPin className="h-4 w-4" /> 2km from you</p>
                <div className="mt-2 flex items-center gap-2"><span className="flex">{[0,1,2,3].map((s)=><Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400"/>)}<Star className="h-4 w-4 text-white/30"/></span><span className="text-sm">4.8 (100 reviews)</span></div>
                <p className="mt-2 text-sm text-white/80">Experience: 8+ Years</p>
                <div className="mt-3 flex flex-wrap gap-2">{["Bridal wear","Asoebi","Wedding Gowns"].map((t)=><span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs">{t}</span>)}</div>
                <button onClick={() => setTab("Active Request")} className="mt-4 w-full rounded-lg bg-white py-2.5 text-sm font-semibold text-brand-deep">View</button>
              </div>
            ))}
          </div>
        )}

        {tab === "Request Design" && (
          <div className="glass-card p-6 text-white">
            <h2 className="font-display text-2xl font-bold">Custom Design Request</h2>
            <p className="mt-1 text-sm text-white/70">Submit your design request to Tee Reb Couture</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div><label className="label-w">Event Type</label><select value={form.event} onChange={(e)=>setForm({...form,event:e.target.value})} className="input-glass [&>option]:text-ink"><option value="">Select an event type</option><option>Wedding</option><option>Gala</option><option>Birthday</option><option>Photoshoot</option></select></div>
              <div><label className="label-w">Event Date (Optional)</label><input type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} className="input-glass" /></div>
              <div><label className="label-w">Budget</label><input value={form.budget} onChange={(e)=>setForm({...form,budget:e.target.value})} className="input-glass" placeholder="Enter your budget range" /></div>
            </div>
            <div className="mt-4"><label className="label-w">Design Preferences</label><textarea value={form.prefs} onChange={(e)=>setForm({...form,prefs:e.target.value})} rows={3} className="input-glass resize-none" placeholder="Describe your design preferences, style, colors, fabrics, e.t.c" /></div>
            <div className="mt-4"><label className="label-w">Additional Notes (Optional)</label><textarea value={form.notes} onChange={(e)=>setForm({...form,notes:e.target.value})} rows={2} className="input-glass resize-none" placeholder="Any additional information you’d like to share" /></div>
            <div className="mt-4"><label className="label-w">Upload Reference Images</label><div className="grid place-items-center rounded-2xl border-2 border-dashed border-white/25 bg-white/[0.04] p-8 text-center"><ImageIcon className="h-7 w-7" /><p className="mt-2 text-sm text-white/70">Upload images of styles you like or inspiration for your custom design</p><span className="mt-2 text-sm font-semibold">Add image</span></div></div>
            <div className="mt-6 flex justify-end gap-6"><button onClick={()=>setTab("Find Designer")} className="font-medium">Cancel</button><button onClick={submitRequest} className="btn-primary">Submit Request</button></div>
          </div>
        )}

        {tab === "Active Request" && (
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Tracker */}
            <div className="glass-card p-6 text-white">
              <div className="flex items-center justify-between"><div><h2 className="font-display text-xl font-bold">Design Status</h2><p className="text-sm text-white/70">Track the progress of your custom design</p></div><span className="rounded-full bg-white/15 px-3 py-1 text-xs">In Tailoring</span></div>
              <div className="mt-5 flex items-center gap-3"><SmartImage src={avatarImg(3)} seed={3} className="h-12 w-12 rounded-full" rounded="rounded-full" /><div><p className="font-semibold">Tee Reb Couture</p><p className="text-sm text-white/70">Bridal & Special Occasion</p></div></div>
              <div className="mt-5"><div className="flex justify-between text-sm"><span>Progress</span><span>25%</span></div><div className="mt-2 h-2 rounded-full bg-white/20"><div className="h-full w-1/4 rounded-full bg-royal-brand" /></div></div>
              <ol className="mt-5 space-y-4">
                {STEPS.map((s, i) => (
                  <li key={s} className="flex items-center gap-3">
                    <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${i < 2 ? "bg-white text-brand-deep" : "bg-white/20"}`}>{i < 2 ? <Check className="h-3.5 w-3.5" /> : i + 1}</span>
                    <div><p className="text-sm font-medium">{s}</p>{i === 1 && <p className="text-xs text-warn">⏱ Estimated completion: May 25, 2024</p>}</div>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-xs text-white/60">Request submitted: May 10, 2024<br />Estimated completion: May 25, 2024</p>
            </div>
            {/* Chat */}
            <div className="glass-card flex flex-col p-6 text-white">
              <div className="flex items-center justify-between"><div className="flex items-center gap-3"><SmartImage src={avatarImg(3)} seed={3} className="h-11 w-11 rounded-full" rounded="rounded-full" /><div><p className="font-semibold">Tee Reb Couture</p><p className="text-xs text-white/70">Bridal & Special Occasion</p></div></div><span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs"><span className="h-2 w-2 rounded-full bg-green-400" /> Online</span></div>
              <div className="mt-4 flex-1 space-y-3 overflow-y-auto" style={{ minHeight: 260 }}>
                {msgs.map((m, i) => (
                  <div key={i} className={`flex ${m.role === "me" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${m.role === "me" ? "bg-white/15" : "border border-white/15 bg-white/5"}`}>{m.text}<span className="mt-1 block text-[10px] text-white/50">{m.time}</span></div>
                  </div>
                ))}
                <div ref={end} />
              </div>
              <form onSubmit={(e) => { e.preventDefault(); send(); }} className="mt-3 flex items-center gap-2">
                <button type="button" className="grid h-10 w-10 place-items-center rounded-lg bg-white text-ink"><Paperclip className="h-4 w-4" /></button>
                <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 rounded-lg bg-white px-3 py-2.5 text-sm text-ink outline-none" placeholder="Type a message here…….." />
                <button type="submit" className="grid h-10 w-10 place-items-center rounded-lg bg-btn-gradient"><Send className="h-4 w-4" /></button>
              </form>
            </div>
          </div>
        )}
      </div>
      <SiteFooter />
    </>
  );
}
