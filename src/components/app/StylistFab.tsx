"use client";
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X, Send, Wand2 } from "lucide-react";

type Msg = { role: "user" | "ai"; text: string };

const QUICK = ["Style me for a wedding", "What should I wear for dinner?", "Build a luxury streetwear fit", "Colors for my skin tone?"];

function reply(q: string): string {
  const l = q.toLowerCase();
  if (l.includes("wedding"))
    return "For a wedding I'd suggest a tailored midnight-blue suit or a flowing satin gown in a jewel tone. Pair with minimal gold accessories and a structured clutch. Want me to generate the full look on your avatar?";
  if (l.includes("dinner"))
    return "A dinner date calls for relaxed elegance — try a silk slip dress with a cropped blazer, or dark tailored trousers with a fine-knit top. Add sculptural heels. Shall I pull matching pieces from the marketplace?";
  if (l.includes("streetwear"))
    return "Luxury streetwear: an oversized wool coat over a graphic tee, tapered cargos, chunky sneakers and a quilted crossbody. Keep the palette monochrome with one bold accent. I can render this now.";
  if (l.includes("color"))
    return "Based on your style DNA, deep blues, warm cream and a single bold accent (terracotta or teal) will flatter you most. Want a capsule wardrobe in this palette?";
  return "Love the brief! I'd build a cohesive look around your saved palette and body shape, then refine fit on your avatar. Tap ‘Style My Look’ and I'll generate options instantly.";
}

export function StylistFab() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "ai", text: "Hi, I'm your Replica stylist ✨ What are you wearing today? Ask me anything — occasions, colors, full outfits." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { role: "ai", text: reply(text) }]);
    }, 1100);
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-brand-gradient-r text-white shadow-card transition hover:scale-105"
        aria-label="AI Stylist"
      >
        {open ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            className="fixed bottom-24 right-6 z-50 flex h-[32rem] w-[22rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-3xl border border-neutralbg-40 bg-white shadow-card"
          >
            <div className="flex items-center gap-3 bg-hero-gradient p-4 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
                <Wand2 className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-bold leading-tight">AI Stylist</p>
                <p className="text-xs text-white/70">Fashion-expert · always on</p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-neutralbg-10 p-4">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${m.role === "user" ? "bg-brand-gradient-r text-white" : "border border-neutralbg-40 bg-white text-ink"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl border border-neutralbg-40 bg-white px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-ink-40" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {msgs.length <= 1 && (
              <div className="flex flex-wrap gap-2 px-4 pb-2">
                {QUICK.map((q) => (
                  <button key={q} onClick={() => send(q)} className="chip border border-neutralbg-50 bg-white text-ink-80 hover:border-brand hover:text-brand">
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-neutralbg-40 p-3"
            >
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask your stylist…" className="input py-2.5" />
              <button type="submit" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient-r text-white">
                <Send className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
