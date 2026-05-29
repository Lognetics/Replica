"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "./data";

export type Profile = {
  name: string;
  email: string;
  gender: string;
  height: string;
  weight: string;
  bodyShape: string;
  styleTags: string[];
  brands: string[];
  colors: string[];
  budget: number;
  occasions: string[];
  avatarReady: boolean;
};

export type WardrobeItem = { id: string; name: string; category: string; img: number; color: string };
export type GeneratedLook = { id: string; prompt: string; img: number; createdAt: number; liked: boolean };
export type CartLine = { product: Product; qty: number; size: string };
export type Booking = { id: string; proId: string; proName: string; date: string; time: string; service: string; status: string };
export type DesignRequest = { id: string; designer: string; brief: string; stage: number; createdAt: number };
export type Notification = { id: string; text: string; time: string; read: boolean };

type State = {
  authed: boolean;
  onboarded: boolean;
  profile: Profile;
  plan: "free" | "pro" | "premium";
  wardrobe: WardrobeItem[];
  looks: GeneratedLook[];
  cart: CartLine[];
  wishlist: string[];
  savedBoards: string[];
  bookings: Booking[];
  requests: DesignRequest[];
  notifications: Notification[];

  login: (email: string, name?: string) => void;
  logout: () => void;
  setOnboarded: (v: boolean) => void;
  updateProfile: (p: Partial<Profile>) => void;
  setPlan: (p: "free" | "pro" | "premium") => void;

  addWardrobe: (it: WardrobeItem) => void;
  removeWardrobe: (id: string) => void;
  addLook: (l: GeneratedLook) => void;
  toggleLikeLook: (id: string) => void;

  addToCart: (p: Product, size?: string) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  toggleBoard: (id: string) => void;

  addBooking: (b: Booking) => void;
  addRequest: (r: DesignRequest) => void;
  markAllRead: () => void;
};

const defaultProfile: Profile = {
  name: "Teemah",
  email: "",
  gender: "",
  height: "",
  weight: "",
  bodyShape: "",
  styleTags: [],
  brands: [],
  colors: [],
  budget: 250,
  occasions: [],
  avatarReady: false,
};

const seedNotifs: Notification[] = [
  { id: "n1", text: "Your custom gown moved to ‘In Tailoring’", time: "2h ago", read: false },
  { id: "n2", text: "Isabella Reyes accepted your styling session", time: "5h ago", read: false },
  { id: "n3", text: "New drop from Atelier Noir matches your style", time: "1d ago", read: true },
];

const uid = (p = "") => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      authed: false,
      onboarded: false,
      profile: defaultProfile,
      plan: "free",
      wardrobe: [],
      looks: [],
      cart: [],
      wishlist: [],
      savedBoards: ["b1", "b6"],
      bookings: [],
      requests: [{ id: "r0", designer: "Kofi Mensah", brief: "Bespoke aso-oke wedding agbada", stage: 1, createdAt: 0 }],
      notifications: seedNotifs,

      login: (email, name) =>
        set((s) => ({ authed: true, profile: { ...s.profile, email, name: name || s.profile.name } })),
      logout: () => set({ authed: false, onboarded: false }),
      setOnboarded: (v) => set((s) => ({ onboarded: v, profile: { ...s.profile, avatarReady: v } })),
      updateProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
      setPlan: (p) => set({ plan: p }),

      addWardrobe: (it) => set((s) => ({ wardrobe: [it, ...s.wardrobe] })),
      removeWardrobe: (id) => set((s) => ({ wardrobe: s.wardrobe.filter((w) => w.id !== id) })),
      addLook: (l) => set((s) => ({ looks: [l, ...s.looks] })),
      toggleLikeLook: (id) => set((s) => ({ looks: s.looks.map((l) => (l.id === id ? { ...l, liked: !l.liked } : l)) })),

      addToCart: (p, size = "M") =>
        set((s) => {
          const ex = s.cart.find((c) => c.product.id === p.id && c.size === size);
          if (ex) return { cart: s.cart.map((c) => (c === ex ? { ...c, qty: c.qty + 1 } : c)) };
          return { cart: [...s.cart, { product: p, qty: 1, size }] };
        }),
      setQty: (id, qty) =>
        set((s) => ({ cart: qty <= 0 ? s.cart.filter((c) => c.product.id !== id) : s.cart.map((c) => (c.product.id === id ? { ...c, qty } : c)) })),
      removeFromCart: (id) => set((s) => ({ cart: s.cart.filter((c) => c.product.id !== id) })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (id) =>
        set((s) => ({ wishlist: s.wishlist.includes(id) ? s.wishlist.filter((w) => w !== id) : [...s.wishlist, id] })),
      toggleBoard: (id) =>
        set((s) => ({ savedBoards: s.savedBoards.includes(id) ? s.savedBoards.filter((b) => b !== id) : [...s.savedBoards, id] })),

      addBooking: (b) => set((s) => ({ bookings: [b, ...s.bookings] })),
      addRequest: (r) => set((s) => ({ requests: [r, ...s.requests] })),
      markAllRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
    }),
    { name: "replica-store" }
  )
);

export const newId = uid;
