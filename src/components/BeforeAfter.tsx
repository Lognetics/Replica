"use client";
import { useState, useRef } from "react";
import { SmartImage } from "./SmartImage";

export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[3/4] w-full select-none overflow-hidden rounded-2xl"
      onMouseMove={(e) => e.buttons === 1 && move(e.clientX)}
      onTouchMove={(e) => move(e.touches[0].clientX)}
    >
      <SmartImage src={after} seed={1} className="absolute inset-0 h-full w-full" alt="After" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <SmartImage src={before} seed={3} className="absolute inset-0 h-full w-full" alt="Before" />
        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold text-white">BEFORE</span>
      </div>
      <span className="absolute right-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold text-white">AFTER</span>
      <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-white" />
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(+e.target.value)}
          className="absolute left-1/2 top-1/2 h-2 w-64 max-w-[80vw] -translate-x-1/2 -translate-y-1/2 -rotate-0 cursor-ew-resize appearance-none opacity-0"
        />
        <span className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-card">
          <svg width="16" height="16" viewBox="0 0 24 24" className="text-brand"><path fill="currentColor" d="m9 7-5 5 5 5V7Zm6 0v10l5-5-5-5Z" /></svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(+e.target.value)}
        className="absolute bottom-3 left-1/2 w-3/4 -translate-x-1/2 accent-brand"
      />
    </div>
  );
}
