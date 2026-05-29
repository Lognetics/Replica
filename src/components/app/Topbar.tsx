"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Bell, Search, Mail, Menu, Heart, CalendarHeart, Settings, LogOut } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { avatarImg } from "@/lib/data";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const router = useRouter();
  const { profile, notifications, markAllRead, logout } = useStore();
  const [showNotif, setShowNotif] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  const doLogout = () => { logout(); toast("Logged out"); router.push("/login"); };

  const menu = [
    { label: "Profile & Settings", icon: Settings, href: "/settings" },
    { label: "My Bookings", icon: CalendarHeart, href: "/bookings" },
    { label: "My Wishlist", icon: Heart, href: "/wishlist" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-white/[0.03] backdrop-blur-md">
      <div className="flex items-center gap-4 px-4 py-4 sm:px-8">
        <button onClick={onMenu} className="text-white lg:hidden"><Menu className="h-6 w-6" /></button>

        <div className="relative hidden flex-1 sm:block">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-40" />
          <input className="w-full max-w-xl rounded-full bg-white/90 py-3 pl-11 pr-4 text-sm text-ink outline-none placeholder:text-ink-40 focus:bg-white" placeholder="Type here" />
        </div>

        <div className="flex flex-1 items-center justify-end gap-3 sm:flex-none">
          {/* Notifications */}
          <div className="relative">
            <button onClick={() => { setShowNotif((v) => !v); setShowMenu(false); if (!showNotif) markAllRead(); }} className="relative grid h-11 w-11 place-items-center rounded-full bg-[#1B2A66] text-white hover:bg-[#243a85]">
              <Bell className="h-5 w-5" />
              {unread > 0 && <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-critical" />}
            </button>
            {showNotif && (
              <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-card">
                <div className="border-b border-black/5 px-4 py-3"><p className="font-display font-bold text-ink">Notifications</p></div>
                <ul className="max-h-80 overflow-y-auto">{notifications.map((n) => (<li key={n.id} className="border-b border-black/5 px-4 py-3 last:border-0"><p className="text-sm text-ink">{n.text}</p><p className="mt-0.5 text-xs text-ink-40">{n.time}</p></li>))}</ul>
              </div>
            )}
          </div>

          {/* Messages */}
          <Link href="/designers" className="grid h-11 w-11 place-items-center rounded-full bg-[#1B2A66] text-white hover:bg-[#243a85]"><Mail className="h-5 w-5" /></Link>

          {/* Avatar menu */}
          <div className="relative">
            <button onClick={() => { setShowMenu((v) => !v); setShowNotif(false); }} className="flex items-center gap-2.5">
              <SmartImage src={avatarImg(1)} seed={1} className="h-11 w-11 rounded-full border-2 border-white/60" rounded="rounded-full" />
              <span className="hidden font-medium text-white sm:block">{profile.name}</span>
            </button>
            {showMenu && (
              <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-black/[0.06] bg-white py-1 shadow-card">
                {menu.map((m) => (
                  <Link key={m.label} href={m.href} onClick={() => setShowMenu(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-ink hover:bg-black/[0.04]"><m.icon className="h-4 w-4 text-ink-60" /> {m.label}</Link>
                ))}
                <button onClick={doLogout} className="flex w-full items-center gap-3 border-t border-black/5 px-4 py-3 text-sm text-critical hover:bg-black/[0.04]"><LogOut className="h-4 w-4" /> Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
