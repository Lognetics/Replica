"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Play, Pause, Maximize2, ChevronLeft, ChevronRight, Glasses, Rotate3d } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { fashionImg } from "@/lib/data";
import { toast } from "@/components/Toast";

const LOOKS = [0, 5, 3, 1, 8, 6, 9, 2];
const N = LOOKS.length;
const ANGLE = 360 / N;
const RADIUS = 340;

export function VRRunway() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const drag = useRef<{ ox: number; base: number } | null>(null);
  const raf = useRef<number>(0);

  // auto-rotate
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = now - last; last = now;
      setRot((r) => r + dt * 0.012);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [playing]);

  const onDown = (e: React.PointerEvent) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); drag.current = { ox: e.clientX, base: rot }; setPlaying(false); };
  const onMove = (e: React.PointerEvent) => { if (drag.current) setRot(drag.current.base + (e.clientX - drag.current.ox) * 0.35); };
  const onUp = () => { drag.current = null; };

  const snapTo = (dir: number) => { setPlaying(false); setRot((r) => Math.round(r / ANGLE) * ANGLE + dir * ANGLE); };

  const goFullscreen = () => { stageRef.current?.requestFullscreen?.().catch(() => toast("Fullscreen blocked by browser", "info")); };

  const enterVR = async () => {
    goFullscreen();
    const DOE: any = typeof DeviceOrientationEvent !== "undefined" ? DeviceOrientationEvent : null;
    if (DOE && typeof DOE.requestPermission === "function") {
      try { const res = await DOE.requestPermission(); if (res !== "granted") return toast("Motion access denied", "info"); } catch { return; }
    }
    const handler = (e: DeviceOrientationEvent) => setTilt({ x: (e.beta ?? 0) - 45, y: e.gamma ?? 0 });
    window.addEventListener("deviceorientation", handler);
    toast("VR mode — move your phone to look around");
  };

  const current = ((Math.round(-rot / ANGLE) % N) + N) % N;

  return (
    <div className="space-y-5">
      <div
        ref={stageRef}
        className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#10103a] via-[#161a5c] to-[#0b2f5c]"
      >
        {/* starfield + neon floor */}
        <div className="grain absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-teal-light/25 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-[140%] -translate-x-1/2 rounded-[100%] border-t border-teal-light/40 bg-teal-light/5 blur-[1px]" />

        {/* 3D scene */}
        <div
          className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          style={{ perspective: "1100px" }}
        >
          <div
            ref={sceneRef}
            className="absolute left-1/2 top-1/2 h-72 w-48"
            style={{ transformStyle: "preserve-3d", transform: `translate(-50%,-55%) rotateX(${-tilt.x * 0.3}deg) rotateY(${rot + tilt.y * 0.4}deg)` }}
          >
            {LOOKS.map((n, i) => (
              <div
                key={i}
                className="absolute inset-0 overflow-hidden rounded-2xl border border-white/20 shadow-[0_0_30px_rgba(28,180,176,0.25)]"
                style={{ transform: `rotateY(${i * ANGLE}deg) translateZ(${RADIUS}px)`, backfaceVisibility: "hidden" }}
              >
                <SmartImage src={fashionImg(n)} seed={n} className="h-full w-full" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <p className="text-sm font-semibold text-white">Look {i + 1}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HUD */}
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 text-xs text-white backdrop-blur"><Rotate3d className="h-3.5 w-3.5 text-teal-light" /> Drag to orbit · Look {current + 1}/{N}</div>
        <button onClick={enterVR} className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs text-white backdrop-blur hover:bg-white/25"><Glasses className="h-4 w-4" /> Enter VR</button>

        {/* bottom controls */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3 p-5">
          <button onClick={() => snapTo(1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"><ChevronLeft className="h-5 w-5" /></button>
          <button onClick={() => setPlaying((p) => !p)} className="grid h-12 w-12 place-items-center rounded-full bg-btn-gradient text-white">{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</button>
          <button onClick={() => snapTo(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"><ChevronRight className="h-5 w-5" /></button>
          <button onClick={goFullscreen} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"><Maximize2 className="h-5 w-5" /></button>
        </div>
      </div>

      <div className="glass-card flex flex-wrap items-center justify-between gap-4 p-5 text-white">
        <div>
          <h3 className="font-display text-lg font-semibold">Replica VR Runway</h3>
          <p className="text-sm text-white/70">Step inside a 360° showroom. Spin the carousel, enter VR on mobile to look around with your device, or shop the look you’re facing.</p>
        </div>
        <Link href={`/marketplace/p${(current % 12) + 1}`} className="btn-primary shrink-0">Shop Look {current + 1}</Link>
      </div>
    </div>
  );
}
