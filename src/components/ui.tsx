"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import * as Icons from "lucide-react";

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 24,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Stars({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i < Math.round(value) ? "fill-amber-400 text-amber-400" : "text-ink-30"}`}
        />
      ))}
    </span>
  );
}

export const money = (n: number) => `$${n.toLocaleString()}`;

export function LucideIcon({ name, className }: { name: string; className?: string }) {
  const I = (Icons as Record<string, any>)[name] ?? Icons.Sparkles;
  return <I className={className} />;
}
