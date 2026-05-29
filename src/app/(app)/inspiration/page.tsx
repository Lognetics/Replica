"use client";
import { useState } from "react";
import { Search, Heart, Share2, Download, Plus, Minus, X } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { fashionImg } from "@/lib/data";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

const FILTERS = ["All", "Trending", "Seasonal", "Saved"] as const;

type Look = { id: string; title: string; desc: string; tags: string[]; img: number; tag: string };
const LOOKS: Look[] = [
  { id: "i1", title: "Urban Street Style", desc: "Bold colors and oversized silhouettes for a contemporary urban look.", tags: ["Street", "Urban"], img: 2, tag: "Trending" },
  { id: "i2", title: "Urban Street Style", desc: "Bold colors and oversized silhouettes for a contemporary urban look.", tags: ["Street", "Urban"], img: 5, tag: "Trending" },
  { id: "i3", title: "Elegant Evening Wear", desc: "Sophisticated ensemble perfect for formal events and evening gatherings.", tags: ["Street", "Urban"], img: 0, tag: "Seasonal" },
  { id: "i4", title: "Formal", desc: "Vibrant color combinations that make a strong fashion statement.", tags: ["Formal"], img: 8, tag: "Saved" },
  { id: "i5", title: "Summer Casual Chic", desc: "Light fabrics and neutral tones for a perfect summer day outfit", tags: ["Casual"], img: 6, tag: "Seasonal" },
  { id: "i6", title: "Urban Street Style", desc: "Bold colors and oversized silhouettes for a contemporary urban look.", tags: ["Street", "Urban"], img: 3, tag: "Trending" },
  { id: "i7", title: "Urban Street Style", desc: "Bold colors and oversized silhouettes for a contemporary urban look.", tags: ["Street", "Urban"], img: 1, tag: "Trending" },
  { id: "i8", title: "Urban Street Style", desc: "Bold colors and oversized silhouettes for a contemporary urban look.", tags: ["Street", "Urban"], img: 9, tag: "Saved" },
  { id: "i9", title: "Formal", desc: "Vibrant color combinations that make a strong fashion statement.", tags: ["Formal"], img: 11, tag: "Seasonal" },
];

export default function Inspiration() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const { savedBoards, toggleBoard } = useStore();
  const [zoom, setZoom] = useState<Look | null>(null);

  const items = LOOKS.filter((l) => (filter === "All" ? true : filter === "Saved" ? savedBoards.includes(l.id) : l.tag === filter));

  return (
    <div className="space-y-6 p-5 sm:p-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-[34px]">Fashion Inspiration</h1>
        <p className="mt-1 text-white/75">Discover trending styles and outfit ideas from our community</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-40" />
        <input className="w-full rounded-2xl bg-white/90 py-3.5 pl-11 pr-4 text-sm text-ink outline-none placeholder:text-ink-40" placeholder="Search for styles, colors , occassions" />
      </div>

      <div className="inline-flex gap-2 rounded-full bg-white/10 p-1.5">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`tab ${filter === f ? "bg-white text-brand-deep" : "text-white/70 hover:text-white"}`}>
            {f}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="py-16 text-center text-white/60">No looks saved yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l) => {
            const saved = savedBoards.includes(l.id);
            return (
              <div key={l.id} className="group relative overflow-hidden rounded-2xl">
                <button onClick={() => setZoom(l)} className="block w-full">
                  <SmartImage src={fashionImg(l.img)} seed={l.img} className="aspect-[4/5] w-full transition group-hover:scale-105" alt={l.title} />
                </button>
                {/* text overlay */}
                <div className="pointer-events-none absolute inset-x-0 top-0 p-4">
                  <p className="font-display text-lg font-semibold text-white drop-shadow">{l.title}</p>
                  <p className="mt-1 max-w-[80%] text-sm text-white/90 drop-shadow">{l.desc}</p>
                </div>
                {/* footer bar */}
                <div className="absolute inset-x-0 bottom-0 bg-black/25 px-4 py-3 backdrop-blur-sm">
                  <div className="mb-2 flex gap-2">
                    {l.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] text-white">{t}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-medium text-white">
                      <span className="h-6 w-6 rounded-full bg-white/30" /> Tee Reb Couture
                    </span>
                    <span className="flex items-center gap-3 text-xs text-white/90">
                      <button onClick={() => toggleBoard(l.id)} className="flex items-center gap-1 hover:text-white">
                        <Heart className={`h-4 w-4 ${saved ? "fill-critical text-critical" : ""}`} /> 234
                      </button>
                      <button onClick={() => toast("Shared")} className="flex items-center gap-1"><Share2 className="h-4 w-4" /> Share</button>
                      <button onClick={() => { toggleBoard(l.id); toast(saved ? "Removed" : "Saved"); }} className="flex items-center gap-1"><Download className="h-4 w-4" /> Save</button>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Zoom modal */}
      {zoom && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-6" onClick={() => setZoom(null)}>
          <div className="relative w-full max-w-xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setZoom(null)} className="absolute -right-2 -top-10 text-white"><X className="h-6 w-6" /></button>
            <SmartImage src={fashionImg(zoom.img)} seed={zoom.img} className="aspect-[4/5] w-full rounded-3xl" />
            <div className="absolute bottom-4 right-4 flex flex-col gap-2">
              <button className="grid h-11 w-11 place-items-center rounded-xl bg-white text-brand-deep"><Plus className="h-5 w-5" /></button>
              <button className="grid h-11 w-11 place-items-center rounded-xl bg-white text-brand-deep"><Minus className="h-5 w-5" /></button>
            </div>
            <button onClick={() => { toggleBoard(zoom.id); toast("Saved"); }} className="absolute right-0 -top-10 mr-10 font-semibold text-white">Save</button>
          </div>
        </div>
      )}
    </div>
  );
}
