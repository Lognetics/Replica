"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutGrid,
  Scissors,
  Folder,
  ShoppingCart,
  Hand,
  Rocket,
  Gift,
  Droplet,
  Settings,
  LogOut,
  ChevronDown,
  ScanLine,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

type Item = {
  href: string;
  label: string;
  icon: any;
  children?: { href: string; label: string }[];
};

const NAV: Item[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/style-my-look", label: "Style My Look", icon: Scissors, children: [] },
  { href: "/immersive", label: "AR / VR Studio", icon: ScanLine },
  { href: "/inspiration", label: "Inspiration", icon: Folder },
  {
    href: "/marketplace",
    label: "Market Place",
    icon: ShoppingCart,
    children: [
      { href: "/fashion-hub/vendor", label: "Vendors Hub" },
      { href: "/fashion-hub/vendor#products", label: "My Products" },
    ],
  },
  { href: "/fashion-hub", label: "My Fashion Hub", icon: Hand },
  { href: "/style-services", label: "Style Services", icon: Rocket },
  { href: "/referrals", label: "Referrals", icon: Gift },
  { href: "/upgrade", label: "Upgrade Plans", icon: Droplet },
];

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useStore((s) => s.logout);
  const [expanded, setExpanded] = useState<string | null>("/marketplace");

  const doLogout = () => {
    logout();
    toast("Logged out");
    router.push("/login");
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-gradient-to-b from-[#2B2E83] via-[#2A4488] to-[#1C7D8E] text-white transition-transform lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Logo tone="light" />
          <button onClick={onClose} className="lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="px-6 pb-3 text-sm font-medium text-white/45">Overview</p>
        <nav className="flex-1 space-y-1 overflow-y-auto px-4 no-scrollbar">
          {NAV.map((n) => {
            const active = isActive(n.href);
            const hasChildren = n.children && n.children.length > 0;
            const isOpen = expanded === n.href;
            return (
              <div key={n.href}>
                <div className="flex items-center">
                  <Link
                    href={n.href}
                    onClick={onClose}
                    className={`flex flex-1 items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium transition ${
                      active ? "bg-btn-gradient text-white shadow-card" : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <n.icon style={{ width: 20, height: 20 }} strokeWidth={1.8} />
                    {n.label}
                  </Link>
                  {hasChildren && (
                    <button
                      onClick={() => setExpanded(isOpen ? null : n.href)}
                      className="ml-1 grid h-8 w-8 place-items-center rounded-lg text-white/70 hover:bg-white/10"
                    >
                      <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {hasChildren && isOpen && (
                  <div className="ml-9 mt-1 space-y-1">
                    {n.children!.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={onClose}
                        className="block rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="space-y-1 px-4 pb-5 pt-4">
          <Link
            href="/settings"
            onClick={onClose}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium transition ${
              isActive("/settings") ? "bg-btn-gradient text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Settings style={{ width: 20, height: 20 }} strokeWidth={1.8} /> Settings
          </Link>
          <button
            onClick={doLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut style={{ width: 20, height: 20 }} strokeWidth={1.8} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
