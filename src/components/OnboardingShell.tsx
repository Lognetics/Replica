"use client";
import Link from "next/link";
import { Bell, Mail, Search } from "lucide-react";
import { Logo } from "./Logo";

export function OnboardingShell({
  title,
  subtitle,
  children,
  footer,
  variant = "gradient",
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  variant?: "gradient" | "white";
}) {
  const white = variant === "white";
  return (
    <div className={white ? "min-h-screen bg-white" : "app-bg"}>
      {/* Top bar */}
      <header className="flex items-center gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="lg:hidden"><Logo tone={white ? "color" : "light"} /></Link>
        <div className="relative hidden flex-1 sm:block">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-40" />
          <input className={`w-full max-w-xl rounded-full py-3 pl-11 pr-4 text-sm outline-none ${white ? "bg-black/[0.04] text-ink" : "bg-white/90 text-ink"}`} placeholder="Type here" />
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className={`grid h-11 w-11 place-items-center rounded-full ${white ? "bg-[#1B2A66]" : "bg-[#1B2A66]"} text-white`}><Bell className="h-5 w-5" /></span>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1B2A66] text-white"><Mail className="h-5 w-5" /></span>
          <span className={`h-11 w-11 rounded-full ${white ? "bg-black/10" : "bg-white/30 ring-2 ring-white/60"}`} />
          <span className={`hidden font-medium sm:block ${white ? "text-ink" : "text-white"}`}>Teemah Jay</span>
        </div>
      </header>

      <main className="px-5 pb-28 sm:px-8">
        <h1 className={`font-display text-3xl font-bold sm:text-[40px] ${white ? "text-ink" : "text-white"}`}>{title}</h1>
        {subtitle && <p className={`mt-2 max-w-3xl ${white ? "text-ink-60" : "text-white/75"}`}>{subtitle}</p>}
        <div className="mt-8">{children}</div>
      </main>

      {footer && (
        <div className={`fixed inset-x-0 bottom-0 ${white ? "bg-white/90" : "bg-black/10"} backdrop-blur-md`}>
          <div className="flex items-center justify-end gap-6 px-5 py-4 sm:px-10">{footer}</div>
        </div>
      )}
    </div>
  );
}
