"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { AuthShell, SocialButtons } from "@/components/AuthShell";
import { Logo } from "@/components/Logo";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

export default function LogIn() {
  const router = useRouter();
  const { login, onboarded } = useStore();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", remember: true });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.includes("@") || form.password.length < 4) return toast("Enter valid credentials", "info");
    login(form.email);
    toast("Welcome back to Replica");
    router.push(onboarded ? "/dashboard" : "/onboarding/measurements");
  };

  return (
    <AuthShell>
      <div className="mb-6 flex flex-col items-center text-center">
        <Logo tone="color" />
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Welcome Back</h1>
        <p className="mt-1.5 text-sm text-ink-60">Enter your personal details below to sign into your account.</p>
      </div>

      <form onSubmit={submit} className="mt-6 space-y-4">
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
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-ink-80">
            <input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} className="h-4 w-4 accent-brand" />
            Remember me
          </label>
          <Link href="/forgot-password" className="font-semibold text-brand">
            Forgot password?
          </Link>
        </div>
        <button type="submit" className="btn-primary w-full">
          Log in
        </button>
        <div className="flex items-center gap-3 py-1">
          <span className="h-px flex-1 bg-neutralbg-50" />
          <span className="text-xs text-ink-60">Or Log In With</span>
          <span className="h-px flex-1 bg-neutralbg-50" />
        </div>
        <SocialButtons />
      </form>

      <p className="mt-6 text-center text-sm text-ink-80">
        Don’t have an account?{" "}
        <Link href="/signup" className="font-semibold text-brand">
          Sign up
        </Link>
      </p>
    </AuthShell>
  );
}
