"use client";
import { useState } from "react";
import { Lock } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { avatarImg } from "@/lib/data";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

const TABS = ["Profile Settings", "Professional Profile", "Account Preferences", "Privacy & Security", "Support & Help"] as const;
type Tab = (typeof TABS)[number];

function Field({ label, ph, required }: { label: string; ph?: string; required?: boolean }) {
  return (
    <div>
      <label className="label-w">{label} {required && <span className="text-critical">*</span>}</label>
      <input className="input-glass" placeholder={ph} />
    </div>
  );
}

export default function Settings() {
  const [tab, setTab] = useState<Tab>("Profile Settings");
  const profile = useStore((s) => s.profile);
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex min-h-[80vh] flex-col p-5 sm:p-8 text-white">
      {/* Tabs */}
      <div className="flex flex-wrap gap-6 border-b border-white/15 pb-3">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`relative pb-2 text-[15px] font-medium ${tab === t ? "text-white" : "text-white/55 hover:text-white/80"}`}>
            {t}
            {tab === t && <span className="absolute -bottom-[13px] left-0 h-0.5 w-full bg-white" />}
          </button>
        ))}
      </div>

      <div className="mt-8 flex-1">
        {(tab === "Profile Settings" || tab === "Professional Profile" || tab === "Account Preferences") && (
          <div className="flex items-start justify-between">
            <div className="relative">
              <SmartImage src={avatarImg(4)} seed={4} className="h-20 w-20 rounded-full" rounded="rounded-full" />
              <span className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-white text-teal-brand"><Lock className="h-3.5 w-3.5" /></span>
            </div>
            <button onClick={() => toast("Edit profile photo")} className="flex items-center gap-1.5 text-sm font-medium">✎ Edit</button>
          </div>
        )}

        {tab === "Profile Settings" && (
          <div className="mt-8 space-y-6">
            <div className="grid gap-5 md:grid-cols-3">
              <Field label="Name" ph="Styled by Naya" required /><Field label="Phone number" ph="🇳🇬 | 234" required /><Field label="Email" ph="styled@gmail.com" required />
              <Field label="Username" ph="Styled by Naya" required /><Field label="NIN" ph="234" /><Field label="Location" ph="Abuja" />
            </div>
            <div><label className="label-w">Bio / About You *</label><textarea rows={4} className="input-glass resize-none" placeholder="Share a brief description about yourself" /></div>
          </div>
        )}

        {tab === "Professional Profile" && (
          <div className="mt-8 space-y-6">
            <div className="grid gap-5 md:grid-cols-3">
              <Field label="Name" ph="Styled by Naya" required /><Field label="Phone number" ph="🇳🇬 | 234" required /><Field label="Email" ph="styled@gmail.com" required />
              <Field label="Username" ph="Styled by Naya" required /><Field label="NIN" ph="234" /><Field label="Service Regions / Locations" ph="Abuja" required />
              <Field label="Professional Role" ph="Vendor" required /><Field label="Brand or Business Name" ph="Styled by Naya" /><Field label="Years of Experience" ph="3" required />
            </div>
            <div><label className="label-w">Bio / About You *</label><textarea rows={4} className="input-glass resize-none" placeholder="Share a brief description about yourself" /></div>
          </div>
        )}

        {tab === "Account Preferences" && (
          <div className="mt-8 max-w-3xl space-y-6">
            <div><label className="label-w">Language Selection *</label><select className="input-glass [&>option]:text-ink"><option>English</option><option>French</option><option>Yoruba</option></select></div>
            <div>
              <label className="label-w">Account Visibility *</label>
              <div className="flex items-center justify-between rounded-xl border border-white/30 bg-white/[0.06] px-4 py-3.5">
                <span className="text-sm text-white/70">Account Visibility</span>
                <button onClick={() => setVisible((v) => !v)} className="relative h-6 w-11 rounded-full bg-white/30 p-0.5"><span className={`block h-5 w-5 rounded-full bg-white transition ${visible ? "translate-x-5" : ""}`} /></button>
              </div>
            </div>
          </div>
        )}

        {tab === "Privacy & Security" && (
          <div className="mt-4 max-w-4xl space-y-6">
            <Section title="Account Details" rows={[
              { t: "Verify Email Address", d: "Verify your email to confirm the credentials", action: <span className="rounded-lg bg-teal-brand/30 px-4 py-2 text-sm">Verified</span> },
              { t: "Update Account", d: "Change your password to update and protect your account", action: <OutlineBtn label="Update" /> },
            ]} />
            <Section title="Recovery Settings" rows={[
              { t: "Recovery Email Address", d: "Set up recovery email to secure your account", action: <OutlineBtn label="Add" /> },
              { t: "Recovery Phone Number", d: "Set up phone number to recover account", action: <OutlineBtn label="Add" /> },
            ]} />
            <Section title="Deactivate Account" rows={[{ t: "Account Deactivation", d: "Set up recovery email to secure your account", action: <OutlineBtn label="Add" /> }]} />
            <Section title="Two-Factor Authentication" rows={[{ t: "Enable Authentication", d: "Set up recovery email to secure your account", action: <OutlineBtn label="Add" /> }]} />
          </div>
        )}

        {tab === "Support & Help" && (
          <div className="mt-8 grid place-items-center py-24 text-center text-white/60">
            <p className="font-display text-lg text-white">Need a hand?</p>
            <p className="mt-1 max-w-sm text-sm">Browse our help center or reach our support team — we usually reply within a few hours.</p>
            <button onClick={() => toast("Opening help center")} className="btn-primary mt-5">Contact Support</button>
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-end gap-6">
        <button onClick={() => toast("Cancelled")} className="font-medium">Cancel</button>
        <button onClick={() => toast("Settings saved")} className="btn-primary">Save Changes</button>
      </div>
    </div>
  );
}

function OutlineBtn({ label }: { label: string }) {
  return <button onClick={() => toast(label)} className="rounded-lg border border-white/40 px-5 py-2 text-sm hover:bg-white/10">{label}</button>;
}
function Section({ title, rows }: { title: string; rows: { t: string; d: string; action: React.ReactNode }[] }) {
  return (
    <div className="glass-card p-5">
      <h3 className="border-b border-white/10 pb-3 font-display text-lg font-semibold">{title}</h3>
      <div className="divide-y divide-white/10">
        {rows.map((r) => (
          <div key={r.t} className="flex items-center justify-between py-4">
            <div><p className="font-medium">{r.t}</p><p className="text-sm text-white/60">{r.d}</p></div>
            {r.action}
          </div>
        ))}
      </div>
    </div>
  );
}
