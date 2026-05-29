"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/app/Sidebar";
import { Topbar } from "@/components/app/Topbar";
import { StylistFab } from "@/components/app/StylistFab";
import { useStore } from "@/lib/store";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const authed = useStore((s) => s.authed);
  const router = useRouter();

  // hydrate guard: zustand persist rehydrates on mount
  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready && !authed) router.replace("/login");
  }, [ready, authed, router]);

  if (!ready) {
    return (
      <div className="app-bg grid place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/30 border-t-white" />
      </div>
    );
  }

  return (
    <div className="app-bg flex">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex min-h-screen w-full flex-1 flex-col overflow-x-hidden">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="flex-1 text-white">{children}</main>
      </div>
      <StylistFab />
    </div>
  );
}
