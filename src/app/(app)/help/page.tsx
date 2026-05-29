"use client";
import { useState } from "react";
import { ChevronDown, LifeBuoy } from "lucide-react";
import { PageHead } from "@/components/app/PageHead";
import { toast } from "@/components/Toast";

const FAQ = [
  { q: "How does the AI virtual try-on work?", a: "Upload a selfie and full-body photo, enter your measurements, and Replica builds a photorealistic 3D avatar. Any garment you select is draped onto your avatar with realistic fabric and lighting." },
  { q: "How do I become a vendor or stylist?", a: "Go to My Fashion Hub → Become a Vendor, or Style Services → Become a Stylist. Fill in your profile, upload work samples, and publish — you’ll get your own storefront and dashboard." },
  { q: "What payment methods are supported?", a: "Cards, Pay on Delivery, and Bank Transfer (Paystack). Apple Pay and Google Pay are available on supported devices." },
  { q: "Can I request a custom design from a tailor?", a: "Yes. Open Designers → Request Design, describe your brief, and track progress through Request Received → In Tailoring → Final Stitch → Ready for Delivery." },
  { q: "How do referral rewards work?", a: "Share your link from Referrals. You earn points for signups, purchases and streaks that unlock free Pro and Premium time." },
];

export default function Help() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-6 p-5 sm:p-8">
      <PageHead title="Help Center / FAQ" subtitle="Answers to the questions we hear most. Still stuck? Reach our team." action={<button onClick={() => toast("Support chat opened")} className="btn-primary"><LifeBuoy className="h-4 w-4" /> Contact Support</button>} />
      <div className="mx-auto max-w-3xl space-y-3">
        {FAQ.map((f, i) => (
          <div key={i} className="glass-card overflow-hidden text-white">
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium">
              {f.q}<ChevronDown className={`h-5 w-5 shrink-0 transition ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="px-5 pb-5 text-sm text-white/75">{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
