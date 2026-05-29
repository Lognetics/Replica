"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ScanLine, Check, RefreshCw, Sparkles, Shirt, Ruler, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SmartImage } from "@/components/SmartImage";
import { fashionImg, avatarImg, BODY_TYPES } from "@/lib/data";
import { toast } from "@/components/Toast";

type Phase = "idle" | "live" | "scanning" | "done";
const STEPS = ["Detecting silhouette…", "Mapping shoulders & waist…", "Measuring proportions…", "Analyzing body type…", "Matching fit profiles…"];

export function BodyScan() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [demo, setDemo] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [resultIdx, setResultIdx] = useState(0);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };
  useEffect(() => () => stopCamera(), []);

  const enableCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: 1280, height: 720 }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setDemo(false);
      setPhase("live");
    } catch {
      setDemo(true);
      setPhase("live");
      toast("Camera unavailable — running demo scan", "info");
    }
  };

  const startScan = () => {
    setPhase("scanning");
    setProgress(0);
    setStepIdx(0);
    const started = performance.now();
    const total = 3800;
    const tick = (now: number) => {
      const p = Math.min(100, ((now - started) / total) * 100);
      setProgress(p);
      setStepIdx(Math.min(STEPS.length - 1, Math.floor((p / 100) * STEPS.length)));
      if (p < 100) requestAnimationFrame(tick);
      else {
        setResultIdx((i) => (i + 1) % BODY_TYPES.length);
        setPhase("done");
        toast("Scan complete — fit profile ready");
      }
    };
    requestAnimationFrame(tick);
  };

  const rescan = () => { setPhase("live"); setProgress(0); };
  const result = BODY_TYPES[resultIdx];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Camera viewport */}
      <div className="glass-card relative aspect-[3/4] overflow-hidden">
        {/* live video or demo image */}
        {!demo ? (
          <video ref={videoRef} playsInline muted className={`h-full w-full object-cover ${phase === "idle" ? "opacity-0" : "opacity-100"}`} />
        ) : (
          <SmartImage src={avatarImg(4)} seed={4} className="h-full w-full" />
        )}

        {/* idle overlay */}
        {phase === "idle" && (
          <div className="absolute inset-0 grid place-items-center bg-black/30 p-6 text-center">
            <div>
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/15 text-white"><Camera className="h-8 w-8" /></span>
              <p className="mt-4 font-display text-lg font-semibold text-white">Live Body Scan</p>
              <p className="mx-auto mt-1 max-w-xs text-sm text-white/70">Stand ~2m back, full body in frame. We analyze your proportions on-device — nothing is uploaded.</p>
              <button onClick={enableCamera} className="btn-primary mx-auto mt-5"><Camera className="h-4 w-4" /> Enable Camera</button>
            </div>
          </div>
        )}

        {/* scan reticle overlay */}
        {(phase === "live" || phase === "scanning") && (
          <>
            {/* corner brackets */}
            <div className="pointer-events-none absolute inset-5">
              {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "left-0 bottom-0 border-l-2 border-b-2", "right-0 bottom-0 border-r-2 border-b-2"].map((c, i) => (
                <span key={i} className={`absolute h-10 w-10 rounded-sm border-teal-light ${c}`} />
              ))}
            </div>
            {/* body outline */}
            <svg viewBox="0 0 120 220" className="pointer-events-none absolute inset-0 mx-auto h-full opacity-40" stroke="#1CB4B0" strokeWidth="1" fill="none">
              <circle cx="60" cy="30" r="16" />
              <path d="M44 46 L76 46 L82 100 L72 140 L68 210 L52 210 L48 140 L38 100 Z" />
              <path d="M44 50 L30 120 M76 50 L90 120" />
            </svg>
            {phase === "scanning" && (
              <motion.div initial={{ top: "8%" }} animate={{ top: "88%" }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }} className="pointer-events-none absolute inset-x-4 h-0.5 bg-teal-light shadow-[0_0_20px_4px_rgba(28,180,176,0.7)]" />
            )}
            <div className="grain pointer-events-none absolute inset-0 opacity-30" />
            {/* status pill */}
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 text-xs text-white backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-light" /> {phase === "scanning" ? "Scanning" : "Camera live"}{demo ? " · demo" : ""}
            </div>
            {/* controls */}
            <div className="absolute inset-x-0 bottom-0 p-5">
              {phase === "live" ? (
                <button onClick={startScan} className="btn-primary w-full"><ScanLine className="h-4 w-4" /> Start Body Scan</button>
              ) : (
                <div className="rounded-2xl bg-black/40 p-4 backdrop-blur">
                  <div className="flex items-center justify-between text-sm text-white"><span>{STEPS[stepIdx]}</span><span>{Math.round(progress)}%</span></div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/20"><div className="h-full rounded-full bg-teal-light transition-[width]" style={{ width: `${progress}%` }} /></div>
                </div>
              )}
            </div>
          </>
        )}

        {phase === "done" && (
          <div className="absolute inset-0 grid place-items-center bg-black/45">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-center text-white">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal-brand/80"><Check className="h-9 w-9" strokeWidth={3} /></span>
              <p className="mt-3 font-display text-xl font-bold">{result.name}</p>
              <p className="text-sm text-white/70">Body type identified</p>
              <button onClick={rescan} className="btn-glass mx-auto mt-4"><RefreshCw className="h-4 w-4" /> Rescan</button>
            </motion.div>
          </div>
        )}
      </div>

      {/* Results panel */}
      <div className="space-y-5">
        <AnimatePresence mode="wait">
          {phase !== "done" ? (
            <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card p-6 text-white">
              <h3 className="font-display text-lg font-semibold">How it works</h3>
              <ol className="mt-4 space-y-4">
                {[["Enable your camera", "On-device only — your video never leaves your phone."], ["Stand back & hold still", "Get your full body in the frame for 3 seconds."], ["Get your fit profile", "We detect your body type and match outfits that flatter it."]].map(([t, d], i) => (
                  <li key={i} className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 text-sm">{i + 1}</span><div><p className="font-medium">{t}</p><p className="text-sm text-white/60">{d}</p></div></li>
                ))}
              </ol>
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <div className="glass-card p-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-btn-gradient px-3 py-1 text-xs font-semibold"><Sparkles className="h-3.5 w-3.5" /> Your Fit Profile</span>
                <h3 className="mt-3 font-display text-2xl font-bold">{result.name}</h3>
                <p className="mt-1 text-sm text-white/75">{result.blurb}</p>
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {result.measurements.map((m) => (
                    <div key={m.label} className="rounded-xl bg-white/[0.06] p-3 text-center"><p className="font-display text-lg font-bold">{m.value}</p><p className="text-[11px] text-white/60">{m.label}</p></div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {result.tips.map((t) => <span key={t} className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs"><Ruler className="h-3 w-3" /> {t}</span>)}
                </div>
              </div>

              <div className="glass-card p-6 text-white">
                <div className="flex items-center justify-between"><h3 className="font-display text-lg font-semibold">Outfits that fit you</h3><Link href="/marketplace" className="text-sm text-white/80">Shop all</Link></div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  {result.looks.map((l, i) => (
                    <Link key={i} href="/style-my-look" className="group">
                      <div className="overflow-hidden rounded-xl"><SmartImage src={fashionImg(l.img)} seed={l.img} className="aspect-[3/4] w-full transition group-hover:scale-105" /></div>
                      <p className="mt-2 text-sm font-medium">{l.name}</p>
                      <p className="text-xs text-white/60">{l.reason}</p>
                    </Link>
                  ))}
                </div>
                <Link href="/style-my-look" className="btn-primary mt-5 inline-flex w-full justify-center"><Shirt className="h-4 w-4" /> Style these on my avatar <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
