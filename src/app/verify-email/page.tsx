"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { AuthShell } from "@/components/AuthShell";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

export default function VerifyEmail() {
  const router = useRouter();
  const email = useStore((s) => s.profile.email) || "your email";
  const [code, setCode] = useState(["", "", "", ""]);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const set = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...code];
    next[i] = v;
    setCode(next);
    if (v && i < 3) refs.current[i + 1]?.focus();
  };

  const submit = () => {
    if (code.join("").length < 4) return toast("Enter the 4-digit code", "info");
    toast("Email verified");
    router.push("/create-password");
  };

  return (
    <AuthShell back={{ href: "/signup", label: "Back to sign up" }}>
      <h1 className="font-display text-2xl font-bold text-ink">Verify email address</h1>
      <p className="mt-1.5 text-sm text-ink-80">
        We sent a 4-digit code to <span className="font-semibold text-ink">{email}</span>. Enter it below.
      </p>

      <div className="mt-8 flex gap-3">
        {code.map((c, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={c}
            onChange={(e) => set(i, e.target.value)}
            onKeyDown={(e) => e.key === "Backspace" && !c && i > 0 && refs.current[i - 1]?.focus()}
            inputMode="numeric"
            maxLength={1}
            className="h-16 w-full rounded-xl border border-neutralbg-50 bg-white text-center font-display text-2xl font-bold text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
        ))}
      </div>

      <button onClick={submit} className="btn-primary mt-8 w-full">
        Verify
      </button>
      <p className="mt-5 text-center text-sm text-ink-80">
        Didn’t get a code?{" "}
        <button onClick={() => toast("Code resent")} className="font-semibold text-brand">
          Resend
        </button>
      </p>
    </AuthShell>
  );
}
