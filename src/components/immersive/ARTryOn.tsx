"use client";
import { useEffect, useRef, useState } from "react";
import { Camera, Camera as CameraIcon, FlipHorizontal, Sparkles } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { fashionImg, avatarImg } from "@/lib/data";
import { toast } from "@/components/Toast";

const GARMENTS = [0, 5, 3, 1, 8, 6, 9, 2];

export function ARTryOn() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [demo, setDemo] = useState(false);
  const [garment, setGarment] = useState(0);
  const [opacity, setOpacity] = useState(0.85);
  const [scale, setScale] = useState(1);
  const [mirror, setMirror] = useState(true);
  const [pos, setPos] = useState({ x: 0, y: 10 });
  const drag = useRef<{ ox: number; oy: number; px: number; py: number } | null>(null);
  const [flash, setFlash] = useState(false);

  const stop = () => { streamRef.current?.getTracks().forEach((t) => t.stop()); streamRef.current = null; };
  useEffect(() => () => stop(), []);

  const enable = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play().catch(() => {}); }
      setDemo(false); setOn(true);
    } catch {
      setDemo(true); setOn(true);
      toast("Camera unavailable — demo mode", "info");
    }
  };

  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { ox: e.clientX, oy: e.clientY, px: pos.x, py: pos.y };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    const dx = ((e.clientX - drag.current.ox) / r.width) * 100;
    const dy = ((e.clientY - drag.current.oy) / r.height) * 100;
    setPos({ x: drag.current.px + dx, y: drag.current.py + dy });
  };
  const onUp = () => { drag.current = null; };

  const capture = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 220);
    toast("Snapshot saved to your looks");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {/* Stage */}
      <div ref={stageRef} className="glass-card relative aspect-[3/4] select-none overflow-hidden">
        {!demo ? (
          <video ref={videoRef} playsInline muted className="h-full w-full object-cover" style={{ transform: mirror ? "scaleX(-1)" : "none", opacity: on ? 1 : 0 }} />
        ) : (
          <SmartImage src={avatarImg(1)} seed={1} className="h-full w-full" />
        )}

        {!on && (
          <div className="absolute inset-0 grid place-items-center bg-black/30 p-6 text-center">
            <div>
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/15 text-white"><Camera className="h-8 w-8" /></span>
              <p className="mt-4 font-display text-lg font-semibold text-white">AR Try-On</p>
              <p className="mx-auto mt-1 max-w-xs text-sm text-white/70">Project garments onto yourself in real time. Drag to position, pinch the sliders to fit.</p>
              <button onClick={enable} className="btn-primary mx-auto mt-5"><Camera className="h-4 w-4" /> Launch AR</button>
            </div>
          </div>
        )}

        {on && (
          <>
            {/* holographic garment overlay */}
            <div
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              className="absolute left-1/2 top-1/2 w-1/2 cursor-grab touch-none active:cursor-grabbing"
              style={{ transform: `translate(-50%,-50%) translate(${pos.x}%, ${pos.y}%) scale(${scale})`, opacity }}
            >
              <div className="overflow-hidden rounded-2xl border border-teal-light/60 shadow-[0_0_30px_rgba(28,180,176,0.5)]" style={{ mixBlendMode: "screen" }}>
                <SmartImage src={fashionImg(GARMENTS[garment])} seed={garment} className="aspect-[3/4] w-full" />
              </div>
              <span className="mt-1 block text-center text-[10px] uppercase tracking-widest text-teal-light">AR layer · drag</span>
            </div>
            <div className="grain pointer-events-none absolute inset-0 opacity-20" />
            {flash && <div className="absolute inset-0 bg-white" />}
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 text-xs text-white backdrop-blur"><span className="h-2 w-2 animate-pulse rounded-full bg-teal-light" /> AR live{demo ? " · demo" : ""}</div>
            {/* bottom controls */}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-4 p-5">
              <button onClick={() => setMirror((m) => !m)} className="grid h-12 w-12 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"><FlipHorizontal className="h-5 w-5" /></button>
              <button onClick={capture} className="grid h-16 w-16 place-items-center rounded-full border-4 border-white bg-white/20 text-white backdrop-blur hover:bg-white/30"><CameraIcon className="h-7 w-7" /></button>
              <button onClick={() => setGarment((g) => (g + 1) % GARMENTS.length)} className="grid h-12 w-12 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"><Sparkles className="h-5 w-5" /></button>
            </div>
          </>
        )}
      </div>

      {/* Controls */}
      <div className="space-y-5">
        <div className="glass-card p-6 text-white">
          <h3 className="font-display text-lg font-semibold">Choose a garment</h3>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {GARMENTS.map((n, i) => (
              <button key={i} onClick={() => setGarment(i)} className={`overflow-hidden rounded-xl border-2 ${garment === i ? "border-teal-light" : "border-transparent"}`}>
                <SmartImage src={fashionImg(n)} seed={n} className="aspect-[3/4] w-full" />
              </button>
            ))}
          </div>
        </div>
        <div className="glass-card space-y-5 p-6 text-white">
          <h3 className="font-display text-lg font-semibold">Fit & blend</h3>
          <Slider label="Size" value={scale} min={0.5} max={1.8} step={0.01} onChange={setScale} display={`${Math.round(scale * 100)}%`} disabled={!on} />
          <Slider label="Opacity" value={opacity} min={0.2} max={1} step={0.01} onChange={setOpacity} display={`${Math.round(opacity * 100)}%`} disabled={!on} />
          <p className="text-xs text-white/60">Tip: drag the garment on the canvas to align it with your body, then tap the shutter to save the look.</p>
        </div>
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step, onChange, display, disabled }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; display: string; disabled?: boolean }) {
  return (
    <div className={disabled ? "opacity-50" : ""}>
      <div className="flex justify-between text-sm"><span>{label}</span><span className="text-white/70">{display}</span></div>
      <input type="range" min={min} max={max} step={step} value={value} disabled={disabled} onChange={(e) => onChange(+e.target.value)} className="mt-2 w-full accent-teal-light" />
    </div>
  );
}
