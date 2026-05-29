"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Check } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { toast } from "@/components/Toast";

const rules = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "One number", test: (p: string) => /\d/.test(p) },
  { label: "One special character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export default function CreatePassword() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const ok = rules.every((r) => r.test(pw)) && pw === confirm;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ok) return toast("Password doesn’t meet requirements", "info");
    toast("Password created");
    router.push("/welcome");
  };

  return (
    <AuthShell back={{ href: "/verify-email" }}>
      <h1 className="font-display text-2xl font-bold text-ink">Create password</h1>
      <p className="mt-1.5 text-sm text-ink-80">Secure your account with a strong password.</p>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <div>
          <label className="label">New password</label>
          <div className="relative">
            <input className="input pr-11" type={show ? "text" : "password"} placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
            <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-60">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div>
          <label className="label">Confirm password</label>
          <input className="input" type={show ? "text" : "password"} placeholder="Re-enter password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>

        <ul className="grid grid-cols-2 gap-2">
          {rules.map((r) => {
            const pass = r.test(pw);
            return (
              <li key={r.label} className={`flex items-center gap-2 text-xs ${pass ? "text-teal-brand" : "text-ink-60"}`}>
                <span className={`grid h-4 w-4 place-items-center rounded-full ${pass ? "bg-teal-brand text-white" : "bg-neutralbg-50"}`}>
                  <Check className="h-2.5 w-2.5" />
                </span>
                {r.label}
              </li>
            );
          })}
        </ul>

        <button type="submit" className={`btn-primary w-full ${!ok ? "opacity-60" : ""}`}>
          Create password
        </button>
      </form>
    </AuthShell>
  );
}
