"use client";
import { useState } from "react";
import { Search, Heart, Share2, Download, MapPin, X, Check } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { SiteFooter } from "@/components/app/SiteFooter";
import { fashionImg } from "@/lib/data";
import { useStore, newId } from "@/lib/store";
import { toast } from "@/components/Toast";

const TABS = ["All", "Makeup Artist", "Stylist", "Become a Stylist", "Offer Makeup Services"] as const;
const TIMES = ["10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];
const SERVICES = [
  { t: "Personal Styling", d: "Get personalized fashion advise and style recommendations" },
  { t: "Wardrobe Consultation", d: "Review and refine your existing wardrobe for a fresh look" },
  { t: "Event Styling", d: "Find the perfect outfit for a special occassion" },
  { t: "Photoshoot Styling", d: "Professional styling for photoshoots and media appearances" },
];

type Pro = { id: string; name: string; type: "Make Up Artist" | "Fashion Stylist"; img: number };
const PROS: Pro[] = [
  { id: "g1", name: "Glam by Mo", type: "Make Up Artist", img: 5 },
  { id: "g2", name: "Glam by Mo", type: "Make Up Artist", img: 1 },
  { id: "s1", name: "Stylist", type: "Fashion Stylist", img: 9 },
  { id: "s2", name: "Stylist", type: "Fashion Stylist", img: 2 },
  { id: "s3", name: "Stylist", type: "Fashion Stylist", img: 6 },
  { id: "g3", name: "Glam by Mo", type: "Make Up Artist", img: 4 },
];

export default function StyleServices() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [booking, setBooking] = useState<Pro | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [service, setService] = useState(SERVICES[0].t);
  const [done, setDone] = useState(false);
  const addBooking = useStore((s) => s.addBooking);

  const items = PROS.filter((p) => (tab === "All" || tab === "Become a Stylist" || tab === "Offer Makeup Services" ? true : p.type === (tab === "Makeup Artist" ? "Make Up Artist" : "Fashion Stylist")));

  const confirm = () => {
    if (!date || !time) return toast("Pick a date and time");
    addBooking({ id: newId("bk"), proId: booking!.id, proName: booking!.name, date, time, service, status: "Confirmed" });
    setDone(true);
  };

  return (
    <>
      <div className="space-y-6 p-5 sm:p-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-[34px]">Transform Your Look with Expert Stylists</h1>
          <p className="mt-1 text-white/75">Book makeup artists and fashion stylists for any occasion — from everyday elegance to special event glamour.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-40" />
          <input className="w-full rounded-2xl bg-white/90 py-3.5 pl-11 pr-4 text-sm text-ink outline-none placeholder:text-ink-40" placeholder="Search for styles, colors , occassions" />
        </div>
        <div className="inline-flex flex-wrap gap-2 rounded-full bg-white/10 p-1.5">
          {TABS.map((t) => (
            <button key={t} onClick={() => (t === "Become a Stylist" || t === "Offer Makeup Services" ? (window.location.href = "/onboarding/stylist") : setTab(t))} className={`tab ${tab === t ? "bg-white/15 text-white" : "text-white/60 hover:text-white"}`}>{t}</button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <div key={p.id} className="group relative overflow-hidden rounded-2xl">
              <SmartImage src={fashionImg(p.img)} seed={p.img} className="aspect-[4/3] w-full transition group-hover:scale-105" alt={p.name} />
              <div className="absolute inset-x-0 bottom-0 bg-black/30 p-4 backdrop-blur-sm">
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] text-white">{p.type}</span>
                <div className="mt-2 flex items-center justify-between">
                  <button onClick={() => setBooking(p)} className="flex items-center gap-2 text-left text-white">
                    <span className="h-8 w-8 rounded-full bg-white/30" />
                    <span><span className="block font-semibold leading-tight">{p.name}</span><span className="flex items-center gap-1 text-xs text-white/70"><MapPin className="h-3 w-3" /> 3km away</span></span>
                  </button>
                  <span className="flex items-center gap-3 text-xs text-white/90">
                    <span className="flex items-center gap-1"><Heart className="h-4 w-4" /> 234</span>
                    <span className="flex items-center gap-1"><Share2 className="h-4 w-4" /> Share</span>
                    <span className="flex items-center gap-1"><Download className="h-4 w-4" /> Save</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <SiteFooter />

      {/* Booking modal */}
      {booking && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/50 p-6" onClick={() => { setBooking(null); setDone(false); }}>
          <div className="relative w-full max-w-2xl rounded-3xl bg-white/[0.06] p-7 backdrop-blur-2xl ring-1 ring-white/20" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => { setBooking(null); setDone(false); }} className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-white/30 text-white"><X className="h-4 w-4" /></button>
            {!done ? (
              <div className="text-white">
                <h3 className="font-display text-2xl font-bold">Book Your Styling Session</h3>
                <div className="mt-5"><label className="label-w">Select a Date</label><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-glass" /></div>
                <div className="mt-5"><p className="label-w">Select a Time</p><div className="flex flex-wrap gap-2">{TIMES.map((t) => <button key={t} onClick={() => setTime(t)} className={`rounded-lg border px-4 py-2 text-sm ${time === t ? "border-white bg-white/15" : "border-white/30"}`}>{t}</button>)}</div></div>
                <div className="mt-5"><p className="label-w">Choose Your Service</p><div className="space-y-3">{SERVICES.map((s) => (
                  <button key={s.t} onClick={() => setService(s.t)} className="flex w-full items-start gap-3 rounded-2xl border border-white/20 bg-white/[0.05] p-4 text-left">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${service === s.t ? "border-white" : "border-white/40"}`}>{service === s.t && <span className="h-2.5 w-2.5 rounded-full bg-white" />}</span>
                    <span><span className="block font-semibold">{s.t}</span><span className="text-sm text-white/70">{s.d}</span></span>
                  </button>
                ))}</div></div>
                <div className="mt-6 flex justify-end gap-6"><button onClick={() => setBooking(null)} className="font-medium text-white">Cancel</button><button onClick={confirm} className="btn-primary">Book Session</button></div>
              </div>
            ) : (
              <div className="grid place-items-center py-12 text-center text-white">
                <h3 className="font-display text-2xl font-bold">Your booking is confirmed!</h3>
                <p className="mt-2 max-w-sm text-sm text-white/75">Your booking with {booking.name} is confirmed for {date || "March 5th"} at {time || "2:00 PM"}. A reminder will be sent 24hrs before your session.</p>
                <button onClick={() => { setBooking(null); setDone(false); }} className="mt-6 font-semibold">View My Bookings</button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
