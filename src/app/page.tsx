"use client";
import Link from "next/link";
import { ArrowRight, Star, ShieldCheck } from "lucide-react";
import { MarketingNav } from "@/components/MarketingNav";
import { SmartImage } from "@/components/SmartImage";
import { SiteFooter } from "@/components/app/SiteFooter";
import { Reveal } from "@/components/ui";
import { fashionImg, avatarImg } from "@/lib/data";

const STATS = [
  { v: "15k+", l: "Active users" },
  { v: "10k+", l: "Downloads" },
  { v: "20k+", l: "Avatars Created" },
  { v: "50k+", l: "Inspirations" },
];
const SUITE = [
  { t: "Create Your Fashion Avatar", d: "Generate custom avatars from your photo, complete with personalized measurements and skin tone.", img: 4 },
  { t: "Shop from Verified Vendors", d: "Explore a vibrant marketplace where trusted fashion vendors showcase unique pieces.", img: 5 },
  { t: "Explore Curated Fashion Inspiration", d: "Browse beautiful, handpicked fashion visuals to spark your next look.", img: 2 },
];
const TOOLKIT = [
  { t: "Style, Simplified.", d: "Everything you need to connect, create, and deliver standout fashion and beauty experiences all in one place." },
  { t: "Virtual Wardrobe", d: "No more guesswork. Visualize different fabrics, and outfit combinations on your 3D avatar before confirming a look." },
  { t: "Portfolio Builder", d: "Stylists and makeup artists can upload high-quality photos of past work, add style tags, and create visual case studies." },
];
const TESTI = [
  { name: "Tobi A.", role: "Makeup Artist", quote: "Replica helped me showcase my work in a more professional way. Clients now book me with ease, and I’ve even landed two brand gigs since joining!", img: 2 },
  { name: "Chioma E.", role: "Client", quote: "I never thought I’d find my dream stylist online, but Replica changed that. I felt heard, styled to perfection, and more confident in my look.", img: 4 },
];

export default function Landing() {
  return (
    <main className="app-bg overflow-x-hidden text-white">
      <MarketingNav />

      {/* HERO */}
      <section id="home" className="relative px-6 pb-16 pt-32 text-center">
        <Reveal>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">
            Your Body, Your Style ,<br />Custom Fashion Tailored to You
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-white/75">Upload your body profile, preview outfits in 3D, and get custom designs by real tailors.</p>
        </Reveal>
        {/* Fanned cards */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-3xl items-end justify-center">
            {[0, 1, 4, 5, 2].map((n, i) => (
              <SmartImage
                key={i}
                src={fashionImg(n)}
                seed={n}
                className="h-44 w-32 rounded-2xl border-2 border-white/20 shadow-glass sm:h-56 sm:w-40"
                rounded="rounded-2xl"
              />
            ))}
          </div>
          <Link href="/signup" className="btn-primary mx-auto mt-8 inline-flex">Create Your Avatar</Link>
        </Reveal>
      </section>

      {/* STATS */}
      <section className="border-y border-white/10 bg-white/[0.04]">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 px-6 py-8 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l} className="text-center"><p className="font-display text-2xl font-bold sm:text-3xl">{s.v}</p><p className="text-sm text-white/60">{s.l}</p></div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="about" className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Powerful Features to Elevate Your Style Journey</h2>
          <p className="mt-3 max-w-md text-white/75">Discover tools that empower creativity, from avatar creation to styling services, Replica makes fashion fun, personalized, and effortless.</p>
          <Link href="/signup" className="btn-primary mt-6 inline-flex">Get Started <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex justify-center gap-3">
            {[3, 5, 0].map((n, i) => <SmartImage key={i} src={fashionImg(n)} seed={n} className={`w-1/3 rounded-2xl ${i === 1 ? "aspect-[3/5]" : "mt-8 aspect-[3/4]"}`} />)}
          </div>
        </Reveal>
      </section>

      {/* SUITE */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="text-center"><h2 className="font-display text-3xl font-bold sm:text-4xl">A fully integrated suite of fashion styling tools</h2></Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SUITE.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.07}>
              <div className="overflow-hidden rounded-2xl glass-card">
                <SmartImage src={fashionImg(c.img)} seed={c.img} className="aspect-[16/10] w-full" />
                <div className="p-5"><h3 className="font-display font-semibold">{c.t}</h3><p className="mt-1.5 text-sm text-white/70">{c.d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TOOLKIT */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <Reveal className="text-center"><h2 className="font-display text-3xl font-bold sm:text-4xl">Replica Toolkit</h2></Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TOOLKIT.map((t, i) => (
            <Reveal key={t.t} delay={i * 0.07}><div className="glass-card h-full p-6"><h3 className="font-display text-lg font-bold">{t.t}</h3><p className="mt-2 text-sm text-white/70">{t.d}</p></div></Reveal>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="text-center"><h2 className="font-display text-3xl font-bold sm:text-4xl">Platform Gallery</h2></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Reveal key={i} delay={(i % 4) * 0.05}><SmartImage src={fashionImg(i)} seed={i} className="aspect-[3/4] w-full rounded-2xl border border-white/15 transition hover:scale-105" /></Reveal>
          ))}
        </div>
        <div className="mt-8 text-center"><Link href="/signup" className="btn-primary inline-flex">Load More</Link></div>
      </section>

      {/* COMMUNITY */}
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-16 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Join the Replica Community</h2>
          <p className="mt-3 max-w-md text-white/75">Become part of a growing network of stylists, makeup artists, and fashion lovers shaping the future of style. Share ideas, get inspired, exchange tips, and support each other’s growth.</p>
          <Link href="/signup" className="btn-primary mt-6 inline-flex">Join Now</Link>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex justify-center -space-x-4">
            {[1, 2, 4, 3].map((n) => <SmartImage key={n} src={avatarImg(n)} seed={n} className="h-24 w-24 rounded-full border-4 border-white/20" rounded="rounded-full" />)}
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">What Our Users Are Saying</h2>
          <p className="mt-3 text-white/75">Trusted by creators and fashion lovers who want more than just style, they want connection, creativity, and confidence.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {TESTI.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="flex gap-4 glass-card p-6">
                <SmartImage src={avatarImg(t.img)} seed={t.img} className="h-24 w-24 shrink-0 rounded-2xl" />
                <div>
                  <div className="flex gap-1 text-amber-400">{[0, 1, 2, 3].map((s) => <Star key={s} className="h-4 w-4 fill-amber-400" />)}</div>
                  <p className="mt-2 text-sm text-white/85">“{t.quote}”</p>
                  <p className="mt-3 flex items-center gap-2 font-semibold">{t.name} <span className="inline-flex items-center gap-1 text-xs font-normal text-white/70"><ShieldCheck className="h-3.5 w-3.5" /> {t.role}</span></p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
