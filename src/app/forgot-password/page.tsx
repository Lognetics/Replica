"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Check, MailCheck } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { Logo } from "@/components/Logo";
import { toast } from "@/components/Toast";

export default function ForgotPassword() {
  const router = useRouter();
  const [step, setStep] = useState(0); // 0 email, 1 otp, 2 reset, 3 done
  const [email, setEmail] = useState("");
  const [code, setCode] = useState(["", "", "", ""]);
  const [pw, setPw] = useState("");
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const setOtp = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const n = [...code];
    n[i] = v;
    setCode(n);
    if (v && i < 3) refs.current[i + 1]?.focus();
  };

  return (
    <AuthShell showImage={false}>
      <div className="mb-6 flex justify-center"><Logo tone="color" /></div>
      {step === 0 && (
        <>
          <h1 className="font-display text-2xl font-bold text-ink">Forgot password?</h1>
          <p className="mt-1.5 text-sm text-ink-80">Enter your email and we’ll send a reset code.</p>
          <div className="mt-6">
            <label className="label">Email address</label>
            <input className="input" type="email" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button onClick={() => (email.includes("@") ? setStep(1) : toast("Enter a valid email", "info"))} className="btn-primary mt-6 w-full">
            Send reset code
          </button>
        </>
      )}

      {step === 1 && (
        <>
          <h1 className="font-display text-2xl font-bold text-ink">Enter reset code</h1>
          <p className="mt-1.5 text-sm text-ink-80">Sent to {email || "your email"}.</p>
          <div className="mt-8 flex gap-3">
            {code.map((c, i) => (
              <input
                key={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                value={c}
                onChange={(e) => setOtp(i, e.target.value)}
                inputMode="numeric"
                maxLength={1}
                className="h-16 w-full rounded-xl border border-neutralbg-50 bg-white text-center font-display text-2xl font-bold outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
              />
            ))}
          </div>
          <button onClick={() => (code.join("").length === 4 ? setStep(2) : toast("Enter the 4-digit code", "info"))} className="btn-primary mt-8 w-full">
            Verify code
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <h1 className="font-display text-2xl font-bold text-ink">Set new password</h1>
          <p className="mt-1.5 text-sm text-ink-80">Choose a strong new password.</p>
          <div className="mt-6 space-y-4">
            <div>
              <label className="label">New password</label>
              <input className="input" type="password" placeholder="New password" value={pw} onChange={(e) => setPw(e.target.value)} />
            </div>
          </div>
          <button onClick={() => (pw.length >= 6 ? setStep(3) : toast("Password too short", "info"))} className="btn-primary mt-6 w-full">
            Reset password
          </button>
        </>
      )}

      {step === 3 && (
        <div className="text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-teal-brand/10 text-teal-brand">
            <MailCheck className="h-10 w-10" />
          </div>
          <h1 className="mt-6 font-display text-2xl font-bold text-ink">Password reset!</h1>
          <p className="mt-1.5 text-sm text-ink-80">Your password has been updated successfully.</p>
          <Link href="/login" className="btn-primary mt-6 inline-flex w-full justify-center">
            <Check className="h-4 w-4" /> Back to log in
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
