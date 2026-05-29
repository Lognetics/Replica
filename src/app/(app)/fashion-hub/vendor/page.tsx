"use client";
import { useState } from "react";
import { Pencil, Plus, TrendingUp, Upload, X, Check } from "lucide-react";
import { toast } from "@/components/Toast";

const STATS = [
  { l: "Post Impressions", v: "700" },
  { l: "Profile Viewers", v: "1000" },
  { l: "Followers", v: "5000" },
  { l: "Search Appearances", v: "50" },
];
const ROWS = [
  { sn: "1.", name: "Jane Smith", act: "Inquiry", prod: "Gold Ankara Dress", date: "25/05/2025", msg: '"Hi, is this still available?"' },
  { sn: "2", name: "David Yusuf", act: "Custom Request", prod: '"Leather Handbag"', date: "25/05/2025", msg: '"Do you deliver to Kano?"' },
];

export default function VendorDashboard() {
  const [upload, setUpload] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <div className="space-y-6 p-5 sm:p-8 text-white">
      <div className="flex justify-end gap-6 text-sm font-medium">
        <button onClick={() => toast("Edit store profile")} className="flex items-center gap-1.5"><Pencil className="h-4 w-4" /> Edit Store Profile</button>
        <button onClick={() => setUpload(true)} className="flex items-center gap-1.5"><Plus className="h-4 w-4" /> Upload New Products</button>
      </div>
      <div>
        <h1 className="font-display text-3xl font-bold sm:text-[40px]">Welcome to Your Vendor Dashboard!</h1>
        <p className="mt-2 max-w-3xl text-white/75">Manage your products, respond to customer requests, and update your store information — all in one place. This is your hub to grow, connect, and thrive as a fashion vendor.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chart */}
        <section className="glass-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold">Product Performance</h3>
            <div className="flex items-center gap-4 text-sm text-white/70"><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-teal-light" /> Visitors</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warn" /> Impressions</span><span>This Month ▾</span></div>
          </div>
          <svg viewBox="0 0 600 240" className="mt-4 w-full">
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="30" y1={20 + i * 45} x2="590" y2={20 + i * 45} stroke="rgba(255,255,255,0.12)" />)}
            {["1K", "2K", "3K", "4K", "0"].map((t, i) => <text key={t} x="0" y={26 + i * 45} fill="rgba(255,255,255,0.6)" fontSize="11">{["4K", "3K", "2K", "1K", "0"][i]}</text>)}
            <polyline fill="none" stroke="#1CB4B0" strokeWidth="2.5" points="40,180 150,150 260,170 370,90 480,120 580,130" />
            <polyline fill="none" stroke="#F2C14E" strokeWidth="2.5" strokeDasharray="5 4" points="40,200 150,140 260,150 370,180 480,80 580,40" />
            {["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5"].map((t, i) => <text key={t} x={120 + i * 110} y="232" fill="rgba(255,255,255,0.6)" fontSize="11">{t}</text>)}
          </svg>
        </section>
        {/* Stat boxes */}
        <section className="space-y-4">
          {STATS.map((s) => (
            <div key={s.l} className="glass-soft p-4">
              <p className="text-sm text-white/70">{s.l}</p>
              <p className="font-display text-2xl font-bold">{s.v} <span className="align-middle text-xs font-normal text-teal-light"><TrendingUp className="inline h-3.5 w-3.5" /> +15% past 7 days</span></p>
            </div>
          ))}
        </section>
      </div>

      {/* Recent client activity */}
      <section className="glass-card p-6" id="products">
        <div className="flex items-center justify-between"><h3 className="font-display text-lg font-semibold">Recent Client Activity</h3><button onClick={() => toast("See more")} className="text-sm text-white/80">See More</button></div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-white/70"><tr className="border-b border-white/15">{["S/N", "Client Name", "Activity", "Product Name", "Date", "Message Preview", "Actions"].map((h) => <th key={h} className="py-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.sn} className="border-b border-white/10 last:border-0">
                  <td className="py-4">{r.sn}</td><td className="py-4">{r.name}</td><td className="py-4">{r.act}</td><td className="py-4">{r.prod}</td><td className="py-4">{r.date}</td><td className="py-4 text-white/70">{r.msg}</td>
                  <td className="py-4"><button onClick={() => toast("View message")} className="font-medium">View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {upload && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/50 p-6" onClick={() => { setUpload(false); setDone(false); }}>
          <div className="relative w-full max-w-2xl rounded-3xl bg-white/[0.06] p-7 text-white backdrop-blur-2xl ring-1 ring-white/20" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => { setUpload(false); setDone(false); }} className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-white/30"><X className="h-4 w-4" /></button>
            {!done ? (
              <>
                <h3 className="font-display text-2xl font-bold">Product Upload Section</h3>
                <p className="mt-1 text-sm text-white/70">Add at least 2 products to activate your store.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div><label className="label-w">Product Name *</label><input className="input-glass" placeholder="Styled by Naya" /></div>
                  <div><label className="label-w">Price *</label><input className="input-glass" placeholder="N10,000" /></div>
                  <div><label className="label-w">Discount (optional)</label><input className="input-glass" placeholder="%" /></div>
                  <div><label className="label-w">Product Variants</label><input className="input-glass" placeholder="Sizes (e.g., S, M, L, XL)" /></div>
                  <div><label className="label-w">Stock Availability</label><input className="input-glass" placeholder="20" /></div>
                  <div><label className="label-w">Discount (optional)</label><input className="input-glass" placeholder="%" /></div>
                </div>
                <div className="mt-4"><label className="label-w">Product Description *</label><textarea rows={3} className="input-glass resize-none" placeholder="Highlight features, available sizes or color variants" /></div>
                <div className="mt-4 grid place-items-center rounded-2xl border-2 border-dashed border-white/25 bg-white/[0.04] p-8 text-center">
                  <button className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-ink"><Upload className="mr-1 inline h-4 w-4" /> Select File</button>
                  <p className="mt-3 font-semibold">Upload Product Images</p>
                  <p className="text-sm text-white/60">Upload at least one image per product. Recommended 3-5 images.</p>
                </div>
                <div className="mt-6 flex justify-end gap-6"><button onClick={() => setUpload(false)} className="font-medium">Cancel</button><button onClick={() => setDone(true)} className="btn-primary">Save</button></div>
              </>
            ) : (
              <div className="grid place-items-center py-12 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-teal-brand/30"><Check className="h-7 w-7" /></div>
                <h3 className="mt-4 font-display text-xl font-bold">Vendor account created successfully!</h3>
                <p className="mt-2 max-w-sm text-sm text-white/70">Thanks for signing up! Your vendor profile has been successfully submitted. You’re all set to start managing your store.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
