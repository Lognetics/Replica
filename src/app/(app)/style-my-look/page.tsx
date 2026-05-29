"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { fashionImg } from "@/lib/data";
import { useStore, newId as makeId } from "@/lib/store";
import { toast } from "@/components/Toast";

const TABS = ["Ai Suggestions", "Manual Styling", "Edit Description"] as const;
type Tab = (typeof TABS)[number];

const LOOKS = [0, 3, 5, 1, 9, 6, 7, 8];
const FABRICS = ["cotton", "chiffon", "Satin", "wool blends", "Linen"];
const COLORS = [
  { name: "Warm Navy", hex: "#3A4A5A" },
  { name: "Cream", hex: "#F3EAC2" },
  { name: "Brick Red", hex: "#9C1B1B" },
  { name: "Terracotta", hex: "#E08A6B" },
  { name: "Mustard", hex: "#E2A615" },
];

export default function StyleMyLook() {
  const [tab, setTab] = useState<Tab>("Ai Suggestions");
  const [center, setCenter] = useState(0);
  const [fabric, setFabric] = useState("Satin");
  const [color, setColor] = useState("Terracotta");
  const [desc, setDesc] = useState("");
  const addRequest = useStore((s) => s.addRequest);
  const router = useRouter();

  const head: Record<Tab, { title: string; sub: string }> = {
    "Ai Suggestions": {
      title: "Meet Your Virtual Fit Twin",
      sub: "Based on your measurements and photos, we’ve created a 3D version of you to personalize your fashion experience",
    },
    "Manual Styling": { title: "Refine Your Look", sub: "Not quite what you had in mind? Choose how you’d like to adjust your outfit" },
    "Edit Description": { title: "Describe Your Style Intent", sub: "Tell us the vibe or purpose of this look to refine the design direction" },
  };

  const sendToDesigner = () => {
    addRequest({ id: makeId("r"), designer: "Tee Reb Couture", brief: desc || "Custom styled look", stage: 0, createdAt: Date.now() });
    toast("Sent to designer");
    router.push("/designers");
  };

  return (
    <div className="space-y-6 p-5 sm:p-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-[34px]">{head[tab].title}</h1>
        <p className="mt-1 max-w-3xl text-white/75">{head[tab].sub}</p>
      </div>

      <section className="glass-card p-5 sm:p-7">
        {/* Tabs */}
        <div className="inline-flex rounded-full bg-white/10 p-1.5">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`tab ${tab === t ? "bg-white/15 text-white shadow-inner" : "text-white/60 hover:text-white"} ${tab === t ? "border-b-2 border-white" : ""}`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Ai Suggestions" && (
          <div className="mt-6 flex flex-col gap-6 lg:flex-row">
            <div className="relative flex flex-1 items-center justify-center gap-4">
              <button onClick={() => setCenter((c) => (c - 1 + LOOKS.length) % LOOKS.length)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <SmartImage src={fashionImg(LOOKS[(center + 7) % LOOKS.length])} seed={2} className="hidden h-56 w-36 rounded-2xl opacity-80 sm:block" />
              <SmartImage src={fashionImg(LOOKS[center])} seed={0} className="h-80 w-56 rounded-2xl border border-white/20 shadow-glass" />
              <SmartImage src={fashionImg(LOOKS[(center + 1) % LOOKS.length])} seed={3} className="hidden h-56 w-36 rounded-2xl opacity-80 sm:block" />
              <button onClick={() => setCenter((c) => (c + 1) % LOOKS.length)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="glass-soft w-full p-4 lg:w-64">
              <div className="grid grid-cols-2 gap-3">
                {LOOKS.slice(0, 6).map((n, i) => (
                  <button key={i} onClick={() => setCenter(i)} className={`overflow-hidden rounded-xl border-2 ${center === i ? "border-white" : "border-transparent"}`}>
                    <SmartImage src={fashionImg(n)} seed={n} className="aspect-[3/4] w-full" />
                  </button>
                ))}
              </div>
              <button onClick={() => toast("Loading more concepts")} className="mt-3 w-full text-center text-sm font-medium text-white/80 hover:text-white">
                See More
              </button>
            </div>
          </div>
        )}

        {tab === "Manual Styling" && (
          <div className="mt-6 flex flex-col gap-8 lg:flex-row">
            <SmartImage src={fashionImg(LOOKS[center])} seed={0} className="h-96 w-72 shrink-0 self-center rounded-2xl border border-white/20" />
            <div className="flex-1 space-y-7">
              <div>
                <p className="mb-3 font-display text-lg font-semibold text-white">Select Fabric</p>
                <div className="flex flex-wrap gap-5">
                  {FABRICS.map((f, i) => (
                    <button key={f} onClick={() => setFabric(f)} className="flex flex-col items-center gap-2">
                      <SmartImage src={fashionImg(i + 4)} seed={i} className={`h-14 w-14 rounded-full border-2 ${fabric === f ? "border-white" : "border-white/20"}`} rounded="rounded-full" />
                      <span className="text-xs text-white/80">{f}</span>
                    </button>
                  ))}
                  <button onClick={() => toast("Add custom fabric")} className="flex flex-col items-center gap-2">
                    <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-dashed border-white/40 text-white"><Plus className="h-5 w-5" /></span>
                    <span className="text-xs text-white/80">Add</span>
                  </button>
                </div>
              </div>
              <div>
                <p className="mb-3 font-display text-lg font-semibold text-white">Pick Colors</p>
                <div className="grid grid-cols-5 gap-4">
                  {[...COLORS, ...COLORS].map((c, i) => (
                    <button key={i} onClick={() => setColor(c.name)} className="flex flex-col items-center gap-1.5">
                      <span className={`h-12 w-12 rounded-full border-2 ${color === c.name ? "border-white ring-2 ring-white/40" : "border-white/20"}`} style={{ background: c.hex }} />
                      <span className="text-[11px] text-white/80">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "Edit Description" && (
          <div className="mt-6 flex flex-col gap-8 lg:flex-row">
            <SmartImage src={fashionImg(LOOKS[center])} seed={0} className="h-96 w-72 shrink-0 self-center rounded-2xl border border-white/20" />
            <div className="flex-1">
              <label className="label-w">
                Generate Style <span className="text-critical">*</span>
              </label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={12}
                className="input-glass resize-none"
                placeholder="Describe your style"
              />
            </div>
          </div>
        )}
      </section>

      {/* Footer actions */}
      <div className="flex items-center justify-end gap-6">
        {tab === "Edit Description" ? (
          <>
            <button onClick={() => toast("Changes saved")} className="font-semibold text-white">Save Changes</button>
            <button onClick={() => (desc ? toast("Generating refreshed look…") : toast("Describe your style first"))} className="btn-primary">
              Generate Style
            </button>
          </>
        ) : tab === "Manual Styling" ? (
          <>
            <button onClick={() => toast("Changes saved")} className="font-semibold text-white">Save Changes</button>
            <button onClick={sendToDesigner} className="btn-primary">Send to Designer</button>
          </>
        ) : (
          <>
            <button onClick={() => setTab("Manual Styling")} className="font-semibold text-white">Modify Design</button>
            <button onClick={sendToDesigner} className="btn-primary">Send to Designer</button>
          </>
        )}
      </div>
    </div>
  );
}
