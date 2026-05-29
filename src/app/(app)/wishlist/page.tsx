"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import { PageHead } from "@/components/app/PageHead";
import { ProductCard } from "@/components/app/ProductCard";
import { PRODUCTS } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Wishlist() {
  const wishlist = useStore((s) => s.wishlist);
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="space-y-6 p-5 sm:p-8">
      <PageHead title="My Wishlist" subtitle="Pieces you’ve saved to come back to." />
      {items.length ? (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      ) : (
        <div className="glass-card grid place-items-center p-16 text-center text-white">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15"><Heart className="h-7 w-7" /></span>
          <p className="mt-3 font-display font-semibold">Your wishlist is empty</p>
          <p className="text-sm text-white/60">Tap the heart on any product to save it here.</p>
          <Link href="/marketplace" className="btn-primary mt-5">Browse marketplace</Link>
        </div>
      )}
    </div>
  );
}
