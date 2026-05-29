"use client";
import { useState } from "react";

const GRADIENTS = [
  "linear-gradient(135deg,#054A91,#0096FF)",
  "linear-gradient(135deg,#0096FF,#13B0B8)",
  "linear-gradient(135deg,#1A1A1A,#054A91)",
  "linear-gradient(135deg,#13B0B8,#054A91)",
  "linear-gradient(135deg,#5D7590,#0A3C7A)",
];

export function SmartImage({
  src,
  alt = "",
  className = "",
  seed = 0,
  rounded = "",
}: {
  src: string;
  alt?: string;
  className?: string;
  seed?: number;
  rounded?: string;
}) {
  const [err, setErr] = useState(false);
  if (err || !src) {
    return (
      <div
        aria-label={alt}
        className={`${className} ${rounded} grain flex items-end p-3`}
        style={{ background: GRADIENTS[seed % GRADIENTS.length] }}
      >
        <span className="text-[10px] font-display font-semibold uppercase tracking-widest text-white/70">
          Replica
        </span>
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setErr(true)}
      className={`${className} ${rounded} object-cover`}
    />
  );
}
