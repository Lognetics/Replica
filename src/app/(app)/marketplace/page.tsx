"use client";
import Link from "next/link";
import { useState } from "react";
import { Search, ShoppingCart, ChevronDown, Tag } from "lucide-react";
import { ProductCard } from "@/components/app/ProductCard";
import { SiteFooter } from "@/components/app/SiteFooter";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Marketplace() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const cart = useStore((s) => s.cart);

  const items = PRODUCTS.filter((p) => (cat === "All" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()));
  const title = cat === "All" ? "Discover Style That Speaks to You" : cat;

  return (
    <>
      <div className="space-y-6 p-5 sm:p-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-[34px]">{title}</h1>
          {cat === "All" && <p className="mt-1 text-white/75">Browse curated looks, explore trending fashion, and connect with designers shaping tomorrow’s style</p>}
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} className="w-full rounded-2xl bg-white/90 py-3.5 pl-11 pr-4 text-sm text-ink outline-none placeholder:text-ink-40" placeholder="Search for styles, colors , occassions" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => setCat("All")} className={`tab ${cat === "All" ? "bg-white text-brand-deep" : "text-white/70 hover:text-white"}`}>All</button>
          <Link href="/fashion-hub/vendor" className="tab text-white/70 hover:text-white">Sell</Link>
          <Link href="/marketplace/cart" className="tab flex items-center gap-1.5 text-white/70 hover:text-white">
            <ShoppingCart className="h-4 w-4" /> Cart {cart.length > 0 && <span className="rounded-full bg-warn px-1.5 text-[11px] text-brand-deep">{cart.length}</span>}
          </Link>
          <div className="relative">
            <button onClick={() => setOpen((v) => !v)} className="tab flex items-center gap-2 bg-white/10 text-white">
              {cat === "All" ? "Categories" : cat} <ChevronDown className="h-4 w-4" />
            </button>
            {open && (
              <div className="absolute z-40 mt-2 w-56 overflow-hidden rounded-xl border border-black/5 bg-white py-1 shadow-card">
                {CATEGORIES.map((c) => (
                  <button key={c} onClick={() => { setCat(c); setOpen(false); }} className="block w-full px-4 py-2.5 text-left text-sm text-ink hover:bg-black/[0.04]">{c}</button>
                ))}
              </div>
            )}
          </div>
          {cat === "Beauty Enhancements" && (
            <Link href="/style-services" className="ml-auto flex items-center gap-1.5 font-medium text-white hover:underline">
              <Tag className="h-4 w-4" /> Book a makeup artist
            </Link>
          )}
        </div>

        {items.length ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        ) : (
          <p className="py-16 text-center text-white/60">No products match your search.</p>
        )}
      </div>
      <SiteFooter />
    </>
  );
}
