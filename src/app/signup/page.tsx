"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { AuthShell, SocialButtons } from "@/components/AuthShell";
import { Logo } from "@/components/Logo";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

export default function SignUp() {
  const router = useRouter();
  const login = useStore((s) => s.login);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", referral: "", agree: false });

  const valid = form.name && form.email.includes("@") && form.password.length >= 6 && form.agree;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return toast("Please complete all required fields", "info");
    login(form.email, form.name);
    toast("Account created — verify your email");
    router.push("/verify-email");
  };

  return (
    <AuthShell>
      <div className="mb-6 flex flex-col items-center text-center">
        <Logo tone="color" />
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Create an account</h1>
        <p className="mt-1.5 text-sm text-ink-60">Enter your personal details below to create an account now.</p>
      </div>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <div>
          <label className="label">Full name</label>
          <input className="input" placeholder="Enter full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="label">Email address</label>
          <input className="input" type="email" placeholder="Enter email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className="label">Password</label>
          <div className="relative">
            <input className="input pr-11" type={show ? "text" : "password"} placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-60">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Phone number</label>
            <input className="input" placeholder="🇳🇬 +234" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="label">Referral code</label>
            <input className="input" placeholder="Enter referral code" value={form.referral} onChange={(e) => setForm({ ...form, referral: e.target.value })} />
          </div>
        </div>
        <label className="flex items-start gap-2.5 text-sm text-ink-80">
          <input type="checkbox" checked={form.agree} onChange={(e) => setForm({ ...form, agree: e.target.checked })} className="mt-0.5 h-4 w-4 accent-brand" />
          <span>
            I agree to the <span className="font-semibold text-brand">terms of service</span> and{" "}
            <span className="font-semibold text-brand">privacy policy</span>
          </span>
        </label>

        <button type="submit" className={`btn-primary w-full ${!valid ? "opacity-60" : ""}`}>
          Create an account
        </button>

        <div className="flex items-center gap-3 py-1">
          <span className="h-px flex-1 bg-neutralbg-50" />
          <span className="text-xs text-ink-60">Or Sign Up With</span>
          <span className="h-px flex-1 bg-neutralbg-50" />
        </div>
        <SocialButtons />
      </form>

      <p className="mt-6 text-center text-sm text-ink-80">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
