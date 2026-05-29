# Replica — AI Fashion Web App

A premium, AI-powered fashion ecosystem built to match the **Replica** Figma design
(`tbuUgstJsdrnA1TMrRkl6F`): virtual try-on, AI styling, a digital wardrobe, social
fashion discovery, bespoke designers and full e-commerce — in one Next.js app.

The UI follows the Figma file exactly: a **blue → teal** brand palette, **Plus Jakarta
Sans / Noto Sans** typography, glassmorphism, rounded cards and the deep-blue dashboard
sidebar.

## Stack
- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (design tokens lifted from the Figma variables)
- **Zustand** (persisted global store) · **Framer Motion** · **lucide-react**

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Design tokens (from Figma)
- Primary `#0096FF`, deep brand `#054A91`, teal `#13B0B8`
- Ink `#1A1A1A`, neutrals `#F8FAFB / #E9EEF3 / #DEE5ED`, critical `#FF1925`
- Hero / buttons use the blue→teal gradient

## Flows & screens (every section is clickable and functional)
- **Landing** (`/`) — marketing homepage: hero, features, Replica Toolkit, Platform Gallery, community, testimonials, footer
- **Auth** — `/signup`, `/login`, `/verify-email` (OTP), `/create-password`, `/welcome` (success), `/forgot-password` (multi-step)
- **Onboarding** — `/onboarding/measurements` → `preferences` → `avatar` (AI generation) → `suggestions`
- **App** (auth-gated shell with sidebar + topbar + floating AI Stylist):
  - `/dashboard` — hero, quick actions, saved style boards, workflow tracker, recommendations
  - `/style-my-look` — AI outfit generator, virtual try-on (before/after slider), digital wardrobe
  - `/inspiration` — masonry style boards (trending / seasonal / saved) with zoom & save
  - `/marketplace` — catalog with filters/sort, `/marketplace/[id]` product detail, `/marketplace/cart` 3-step checkout
  - `/fashion-hub` — order tracker, become-a-vendor onboarding, vendor analytics dashboard
  - `/style-services` — book stylists / makeup artists / designers with a date-time flow
  - `/referrals` — referral code, share, reward tiers
  - `/upgrade` — Free / Pro / Premium plans (monthly–yearly toggle)
  - `/settings` — profile, professional, notifications, security, appearance

## State
All interactions are wired to a persisted Zustand store: auth, profile/measurements,
generated looks, wardrobe, cart, wishlist, saved boards, bookings, design requests and
notifications survive reloads via `localStorage`.

Fashion imagery loads from Unsplash with a graceful gradient fallback (`SmartImage`) so
the app degrades cleanly offline.
