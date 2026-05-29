"use client";
import { create } from "zustand";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, X } from "lucide-react";

type Toast = { id: number; text: string; kind: "success" | "info" };
type ToastState = { toasts: Toast[]; push: (text: string, kind?: "success" | "info") => void; dismiss: (id: number) => void };

let n = 0;
export const useToast = create<ToastState>((set) => ({
  toasts: [],
  push: (text, kind = "success") => {
    const id = ++n;
    set((s) => ({ toasts: [...s.toasts, { id, text, kind }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 2800);
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

// convenience
export const toast = (text: string, kind?: "success" | "info") => useToast.getState().push(text, kind);

export function ToastHost() {
  const { toasts, dismiss } = useToast();
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[100] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-white shadow-card"
          >
            {t.kind === "success" ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-brand" />
            ) : (
              <Info className="h-5 w-5 shrink-0 text-brand-40" />
            )}
            <span className="flex-1 font-body">{t.text}</span>
            <button onClick={() => dismiss(t.id)} className="text-white/50 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
