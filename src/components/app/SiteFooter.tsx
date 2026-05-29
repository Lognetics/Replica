"use client";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube, Twitter } from "lucide-react";
import { Logo } from "@/components/Logo";
import { toast } from "@/components/Toast";

export function SiteFooter() {
  return (
    <footer className="mt-10 px-5 pb-8 sm:px-8">
      <div className="glass-card p-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm text-white/70">Stay inspired. Get the latest style drops, trends, and tools.</p>
            <form onSubmit={(e) => { e.preventDefault(); toast("Subscribed"); }} className="mt-4 flex max-w-sm overflow-hidden rounded-lg bg-white">
              <input className="flex-1 px-3 py-2.5 text-sm text-ink outline-none" placeholder="Enter your email" />
              <button className="bg-white px-4 text-sm font-semibold text-brand-deep">Subscribe</button>
            </form>
            <p className="mt-3 max-w-sm text-[11px] text-white/50 underline">
              By subscribing you agree to with our Privacy Policy and provide consent to receive updates from our company.
            </p>
          </div>
          {[
            { h: "Quick Links", items: [["Home", "/"], ["Style Services", "/style-services"], ["Fashion Hub", "/fashion-hub"], ["Booking", "/bookings"], ["Help Center / FAQ", "/help"]] },
            { h: "For Professionals", items: [["Join as a Stylist", "/onboarding/stylist"], ["Join as a Makeup Artist", "/onboarding/stylist"], ["Fashion Hub Login", "/login"], ["Terms of Service", "/help"], ["Report a Problem", "/help"]] },
          ].map((col) => (
            <div key={col.h}>
              <p className="font-display font-semibold text-white">{col.h}</p>
              <ul className="mt-4 space-y-3">
                {col.items.map(([label, href]) => (
                  <li key={label}><Link href={href} className="text-sm text-white/70 hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="font-display font-semibold text-white">Follow Us</p>
            <ul className="mt-4 space-y-3">
              {[
                { i: Facebook, l: "Facebook" },
                { i: Instagram, l: "Instagram" },
                { i: Twitter, l: "X" },
                { i: Linkedin, l: "LinkedIn" },
                { i: Youtube, l: "Youtube" },
              ].map((s) => (
                <li key={s.l}><button onClick={() => toast(s.l)} className="flex items-center gap-2 text-sm text-white/70 hover:text-white"><s.i className="h-4 w-4" /> {s.l}</button></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-col items-center justify-between gap-2 text-xs text-white/60 sm:flex-row">
        <span>© 2025 Replica. All rights reserved.</span>
        <span className="flex gap-5 underline">
          <button onClick={() => toast("Privacy Policy")}>Privacy Policy</button>
          <button onClick={() => toast("Terms of Service")}>Terms of Service</button>
          <button onClick={() => toast("Cookies Settings")}>Cookies Settings</button>
        </span>
      </div>
    </footer>
  );
}
