"use client";
import Link from "next/link";
import { CalendarHeart, Clock, Check } from "lucide-react";
import { PageHead } from "@/components/app/PageHead";
import { useStore } from "@/lib/store";

export default function Bookings() {
  const bookings = useStore((s) => s.bookings);
  const list = bookings.length
    ? bookings
    : [{ id: "seed", proId: "m1", proName: "Amara Belle", date: "March 5th", time: "2:00 PM", service: "Bridal Glam", status: "Confirmed" }];

  return (
    <div className="space-y-6 p-5 sm:p-8">
      <PageHead title="My Bookings" subtitle="Your upcoming and past styling and makeup sessions." action={<Link href="/style-services" className="btn-primary">Book a session</Link>} />
      <div className="grid gap-4 sm:grid-cols-2">
        {list.map((b) => (
          <div key={b.id} className="glass-card flex items-center gap-4 p-5 text-white">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15"><CalendarHeart className="h-6 w-6" /></span>
            <div className="flex-1">
              <p className="font-display font-semibold">{b.service}</p>
              <p className="text-sm text-white/70">with {b.proName}</p>
              <p className="mt-1 flex items-center gap-1 text-sm text-white/80"><Clock className="h-3.5 w-3.5" /> {b.date} · {b.time}</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs"><Check className="h-3 w-3" /> {b.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
