"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#contact", label: "Contact Us" },
];

export function MarketingNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/"><Logo tone="light" /></Link>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-white/90 transition hover:text-white">{l.label}</a>
          ))}
        </nav>
        <Link href="/signup" className="hidden text-sm font-semibold text-white md:block">Sign Up</Link>
        <button className="text-white md:hidden" onClick={() => setOpen((v) => !v)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="mx-4 rounded-2xl bg-white/10 p-4 backdrop-blur-xl md:hidden">
          {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-white/90">{l.label}</a>)}
          <Link href="/signup" className="btn-primary mt-2 w-full">Sign Up</Link>
        </div>
      )}
    </header>
  );
}
