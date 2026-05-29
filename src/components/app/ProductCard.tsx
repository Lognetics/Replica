"use client";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { naira, fashionImg, type Product } from "@/lib/data";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/marketplace/${p.id}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl">
        <SmartImage src={fashionImg(p.img)} seed={p.img} className="aspect-square w-full transition group-hover:scale-[1.03]" alt={p.name} />
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-brand-deep shadow">
          {p.badge}
        </span>
      </div>
      <div className="mt-3">
        <p className="font-medium text-white">{p.name}</p>
        <p className="mt-1 font-display font-bold text-white">{naira(p.price)}</p>
        <p className="mt-1 flex items-center gap-1 text-sm text-white/70">
          <MapPin className="h-3.5 w-3.5" /> {p.location}
        </p>
      </div>
    </Link>
  );
}
