"use client";
import Link from "next/link";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Heart, Share2, Download, Send, Minus, Plus, Star, MessageSquare, ShieldCheck, Search } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { SiteFooter } from "@/components/app/SiteFooter";
import { naira, fashionImg, avatarImg, PRODUCTS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

const SWATCHES = ["#FFFFFF", "#C0136B", "#3A4A5A", "#F3E1B0", "#EBD7A0"];
const REVIEWS = [
  { name: "Teema Jay", img: 1, text: "Beautiful craftsmanship. The leather feels high-end, and the gold detailing adds a nice touch. I wish it had a shoulder strap option, but overall, a gorgeous bag." },
  { name: "Teema Jay", img: 4, text: "I’m obsessed with this bag! The green is even more stunning in person – so rich and elegant. It gives luxury without being too loud." },
];

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const p = PRODUCTS.find((x) => x.id === id) ?? PRODUCTS[0];
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [active, setActive] = useState(0);
  const [color, setColor] = useState(0);
  const [qty, setQty] = useState(1);
  const wished = wishlist.includes(p.id);
  const gallery = [p.img, (p.img + 4) % 12, (p.img + 7) % 12, (p.img + 2) % 12];
  const title = "Emerald Luxe Leather Satchel – Birkin-Inspired";

  return (
    <>
      <div className="space-y-8 p-5 sm:p-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-[30px]">Discover Style That Speaks to You</h1>
          <p className="mt-1 text-white/70">Browse curated looks, explore trending fashion, and connect with designers shaping tomorrow’s style</p>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-40" />
          <input className="w-full rounded-2xl bg-white/90 py-3.5 pl-11 pr-4 text-sm text-ink outline-none placeholder:text-ink-40" placeholder="Search for styles, colors , occassions" />
        </div>

        {/* Top: gallery + buy box */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <SmartImage src={fashionImg(gallery[active])} seed={gallery[active]} className="aspect-square w-full rounded-3xl" alt={title} />
            <div className="mt-3 grid grid-cols-4 gap-3">
              {gallery.map((g, i) => (
                <button key={i} onClick={() => setActive(i)} className={`overflow-hidden rounded-xl border-2 ${active === i ? "border-white" : "border-transparent"}`}>
                  <SmartImage src={fashionImg(g)} seed={g} className="aspect-square w-full" />
                </button>
              ))}
            </div>
          </div>

          <div className="text-white">
            <h2 className="font-display text-2xl font-bold">{title}</h2>
            <p className="mt-2 max-w-md text-sm text-white/70">Elevate your wardrobe with the timeless elegance of the Emerald Luxe Leather Satchel – a refined reinterpretation of the iconic Birkin silhouette.</p>
            <div className="mt-3 flex items-center gap-2">
              <Stars value={4.8} /><span className="text-sm text-white/80">4.8 (100 reviews)</span>
            </div>
            <p className="mt-4 font-display text-3xl font-bold">N200,000</p>
            <div className="my-5 h-px bg-white/15" />
            <p className="label-w">Choose a Color</p>
            <div className="flex gap-3">
              {SWATCHES.map((s, i) => (
                <button key={i} onClick={() => setColor(i)} className={`h-9 w-9 rounded-full border-2 ${color === i ? "border-warn ring-2 ring-warn/40" : "border-white/30"}`} style={{ background: s }} />
              ))}
            </div>
            <div className="my-5 h-px bg-white/15" />
            <p className="label-w">Quantity</p>
            <div className="inline-flex items-center gap-5 rounded-xl bg-white/10 px-4 py-2.5">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-warn"><Minus className="h-5 w-5" /></button>
              <span className="w-6 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="text-warn"><Plus className="h-5 w-5" /></button>
            </div>
            <button
              onClick={() => { for (let i = 0; i < qty; i++) addToCart(p); toast("Added to cart"); }}
              className="btn-primary mt-6 w-full"
            >
              Add to Cart
            </button>
          </div>
        </div>

        {/* Detailed description */}
        <div className="text-white">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold">{title}</h2>
              <p className="mt-1 font-display text-2xl font-bold">N200,000</p>
              <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">2km from you</p>
            </div>
            <div className="flex items-center gap-5 text-sm text-white/90">
              <button onClick={() => toggleWishlist(p.id)} className="flex items-center gap-1.5"><Heart className={`h-5 w-5 ${wished ? "fill-critical text-critical" : ""}`} /> 234</button>
              <button onClick={() => toast("Shared")} className="flex items-center gap-1.5"><Share2 className="h-5 w-5" /> Share</button>
              <button onClick={() => toast("Saved")} className="flex items-center gap-1.5"><Download className="h-5 w-5" /> Save</button>
              <button onClick={() => toast("Offer sent")} className="flex items-center gap-1.5"><Send className="h-5 w-5" /> Send Offer</button>
            </div>
          </div>
          <h3 className="mt-6 font-display text-xl font-semibold">Description</h3>
          <p className="mt-3 max-w-3xl text-white/80">Elevate your wardrobe with the timeless elegance of the Emerald Luxe Leather Satchel – a refined reinterpretation of the iconic Birkin silhouette. Crafted from premium full-grain leather in a striking deep green hue, this structured masterpiece blends classic sophistication with modern allure.</p>
          <p className="mt-3 max-w-3xl text-white/80">The bag features polished gold-tone hardware, a secure turn-lock closure, and a spacious interior lined with soft suede for your daily essentials. Whether paired with a power suit or a casual dress, this satchel commands attention with subtle luxury and effortless grace.</p>
        </div>

        {/* Seller */}
        <div className="text-white">
          <h3 className="font-display text-xl font-semibold">Seller Information</h3>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <SmartImage src={avatarImg(3)} seed={3} className="h-12 w-12 rounded-full" rounded="rounded-full" />
              <div>
                <p className="flex items-center gap-2 font-semibold">Tee Reb Couture <span className="inline-flex items-center gap-1 text-xs text-white/70"><ShieldCheck className="h-3.5 w-3.5" /> Verified ID</span></p>
                <div className="mt-1 flex items-center gap-2"><Stars value={4.8} /><span className="text-sm text-white/70">4.8 (100 reviews)</span></div>
              </div>
            </div>
            <button onClick={() => router.push("/designers")} className="btn-glass"><MessageSquare className="h-4 w-4" /> Chat</button>
          </div>
        </div>

        {/* Reviews */}
        <div className="text-white">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold">Reviews/Feedback</h3>
            <button onClick={() => toast("All reviews")} className="text-sm font-medium text-white/80">See All</button>
          </div>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {REVIEWS.map((r, i) => (
              <div key={i} className="flex gap-4 glass-soft p-4">
                <SmartImage src={avatarImg(r.img)} seed={r.img} className="h-20 w-20 shrink-0 rounded-xl" />
                <div>
                  <div className="flex items-center gap-2"><Stars value={4} /><span className="text-xs text-white/70">On March 19, 2025</span></div>
                  <p className="mt-2 text-sm text-white/85">“{r.text}”</p>
                  <p className="mt-2 flex items-center gap-2 text-sm font-semibold">{r.name} <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-normal text-white/80"><ShieldCheck className="h-3 w-3" /> Verified Purchase</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`h-4 w-4 ${i < Math.round(value) ? "fill-amber-400 text-amber-400" : "text-white/30"}`} />
      ))}
    </span>
  );
}
