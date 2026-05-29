"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "./Logo";
import { SmartImage } from "./SmartImage";
import { IMG } from "@/lib/data";

export function AuthShell({
  children,
  back,
  showImage = true,
}: {
  children: React.ReactNode;
  back?: { href: string; label?: string };
  showImage?: boolean;
}) {
  return (
    <div className="flex min-h-screen bg-white p-3 sm:p-5">
      {/* Left visual */}
      <div className="relative hidden w-1/2 overflow-hidden rounded-2xl lg:block">
        {showImage ? (
          <>
            <SmartImage src={IMG.heroTryon} seed={0} className="absolute inset-0 h-full w-full" alt="AI try-on" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-10">
              <h2 className="font-display text-2xl font-bold text-white">Your Body, Your Style. Instantly Visualized</h2>
              <p className="mt-2 max-w-md text-sm text-white/80">Generate a realistic avatar, visualize outfits, and explore custom designs that fit you.</p>
              <div className="mt-4 flex gap-2">
                <span className="h-1.5 w-8 rounded-full bg-white" />
                <span className="h-1.5 w-3 rounded-full bg-white/40" />
                <span className="h-1.5 w-3 rounded-full bg-white/40" />
              </div>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 bg-app-gradient" />
        )}
      </div>

      {/* Right form */}
      <div className="flex w-full flex-col lg:w-1/2">
        <div className="flex items-center justify-between p-4 lg:hidden">
          <Link href="/"><Logo tone="color" /></Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 py-10">
          <div className="w-full max-w-md">
            {back && (
              <Link href={back.href} className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink-60 hover:text-brand-teal">
                <ArrowLeft className="h-4 w-4" /> {back.label || "Back"}
              </Link>
            )}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SocialButtons() {
  return (
    <div className="flex items-center justify-center gap-3">
      <button className="grid h-12 w-12 place-items-center rounded-full border border-black/10 hover:bg-black/[0.03]">
        <svg className="h-5 w-5" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
          <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
        </svg>
      </button>
      <button className="grid h-12 w-12 place-items-center rounded-full bg-black text-white hover:bg-black/90">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.36 1c.08 1.04-.34 2.06-.99 2.79-.7.79-1.84 1.4-2.94 1.31-.1-1 .39-2.05 1-2.72C14.15 1.6 15.34 1.04 16.36 1Zm3.38 16.5c-.55 1.27-.82 1.84-1.53 2.96-.99 1.56-2.39 3.5-4.12 3.51-1.54.02-1.94-1.01-4.03-1-2.09.01-2.53 1.02-4.07 1-1.73-.02-3.05-1.77-4.04-3.33-2.77-4.37-3.06-9.5-1.35-12.23 1.21-1.94 3.13-3.07 4.93-3.07 1.84 0 3 1.01 4.52 1.01 1.48 0 2.38-1.01 4.51-1.01 1.6 0 3.3.87 4.51 2.38-3.96 2.17-3.32 7.83.67 9.79Z" />
        </svg>
      </button>
    </div>
  );
}
