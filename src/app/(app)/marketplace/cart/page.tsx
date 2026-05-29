"use client";
import Link from "next/link";
import { useState } from "react";
import { Trash2, Copy, X, Check } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { SiteFooter } from "@/components/app/SiteFooter";
import { fashionImg, PRODUCTS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { toast } from "@/components/Toast";

const PAYMENTS = ["Debit or Credit Card", "Pay on Delivery", "Bank Transfer"];

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useStore();
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [pay, setPay] = useState(PAYMENTS[0]);
  const [done, setDone] = useState(false);

  const display = cart.length
    ? cart
    : PRODUCTS.slice(0, 3).map((p) => ({ product: p, qty: 1, size: "M" }));
  const count = display.length;

  const placeOrder = () => { clearCart(); setDone(true); };

  return (
    <>
      <div className="space-y-6 p-5 sm:p-8">
        <div className="inline-flex gap-2 rounded-full bg-white/10 p-1.5">
          <Link href="/marketplace" className="tab text-white/70 hover:text-white">All</Link>
          <Link href="/fashion-hub/vendor" className="tab text-white/70 hover:text-white">Sell</Link>
          <span className="tab bg-white text-brand-deep">🛒 Cart</span>
        </div>

        {step === "cart" ? (
          <>
            <div className="grid gap-6 lg:grid-cols-3">
              <section className="glass-card p-6 lg:col-span-2">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
                  Cart <span className="grid h-6 w-6 place-items-center rounded-full bg-warn text-sm text-brand-deep">{count}</span>
                </h2>
                <div className="mt-5 divide-y divide-white/10">
                  {display.map((c, i) => (
                    <div key={i} className="flex items-center gap-4 py-4 text-white">
                      <SmartImage src={fashionImg(c.product.img)} seed={c.product.img} className="h-20 w-20 shrink-0 rounded-xl" />
                      <div className="flex-1">
                        <p className="font-semibold">Emerald Luxe Leather</p>
                        <p className="text-sm text-white/70">Color : Green</p>
                        <p className="text-sm text-white/70">Size: {c.size}</p>
                      </div>
                      <span className="font-semibold">$150.32</span>
                      {cart.length > 0 && <button onClick={() => removeFromCart(c.product.id)} className="text-white/60 hover:text-critical"><Trash2 className="h-4 w-4" /></button>}
                    </div>
                  ))}
                </div>
              </section>
              <OrderSummary onProceed={() => setStep("checkout")} label="Proceed to Checkout" />
            </div>

            <section>
              <h3 className="font-display text-xl font-semibold text-white">Similar Items You Might Like</h3>
              <div className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-4">
                {PRODUCTS.slice(0, 4).map((p, i) => (
                  <Link key={i} href={`/marketplace/${p.id}`} className="group">
                    <SmartImage src={fashionImg((p.img + 4) % 12)} seed={p.img} className="aspect-square w-full rounded-2xl" />
                    <div className="mt-2 flex items-center justify-between text-white"><span className="font-medium">Court Heels</span><span>$150.32</span></div>
                  </Link>
                ))}
              </div>
            </section>
          </>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {/* Delivery */}
              <section className="glass-card p-6 text-white">
                <h2 className="font-display text-xl font-semibold">Delivery Information</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div><label className="label-w">Phone number *</label><input className="input-glass" placeholder="🇳🇬 | 234" /></div>
                  <div><label className="label-w">Email *</label><input className="input-glass" placeholder="you@gmail.com" /></div>
                  <div><label className="label-w">Delivery Address *</label><input className="input-glass" placeholder="Garki 2, Abuja." /></div>
                  <div><label className="label-w">Zip code *</label><input className="input-glass" placeholder="900001" /></div>
                </div>
              </section>
              {/* Payment */}
              <section className="glass-card p-6 text-white">
                <h2 className="font-display text-xl font-semibold">Payment Information</h2>
                <p className="mt-3 text-sm text-white/70">Pay With</p>
                <div className="mt-2 space-y-2.5">
                  {PAYMENTS.map((m) => (
                    <label key={m} className="flex items-center gap-3 text-sm">
                      <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${pay === m ? "border-warn" : "border-white/40"}`}>
                        {pay === m && <span className="h-2.5 w-2.5 rounded-full bg-warn" />}
                      </span>
                      <input type="radio" className="hidden" checked={pay === m} onChange={() => setPay(m)} />
                      <button type="button" onClick={() => setPay(m)}>{m}</button>
                    </label>
                  ))}
                </div>

                {pay === "Debit or Credit Card" && (
                  <div className="mt-5 space-y-4">
                    <p className="text-sm font-medium">Enter Card Information</p>
                    <div><label className="label-w">Cardholder Name</label><input className="input-glass" placeholder="Alexandra McPherson Grey" /></div>
                    <div><label className="label-w">Card Number</label><input className="input-glass" placeholder="5061 2345 6789 1234" /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="label-w">Expiry Date</label><input className="input-glass" placeholder="09/2024" /></div>
                      <div><label className="label-w">CVV</label><input className="input-glass" placeholder="123" /></div>
                    </div>
                  </div>
                )}
                {pay === "Bank Transfer" && (
                  <div className="mt-5 space-y-3 text-sm">
                    <p>Please complete your payment in your banking app within <span className="text-warn">30:00</span></p>
                    {[["Account number:", "9942126260"], ["Bank name:", "Paystack-Titan"], ["Beneficiary Name:", "REP-234-NG2"], ["Amount to pay:", "N200,000"]].map(([l, v]) => (
                      <div key={l} className="flex items-center justify-between">
                        <div><p className="text-white/60">{l}</p><p className="font-semibold">{v}</p></div>
                        <button onClick={() => toast("Copied")} className="text-white/80">Copy</button>
                      </div>
                    ))}
                    <p className="flex items-center gap-1 text-xs text-warn">Transfer exact amount to avoid failure</p>
                  </div>
                )}
                {pay === "Pay on Delivery" && <p className="mt-4 text-sm text-white/70">Pay with cash or card when your order arrives.</p>}
              </section>
            </div>
            <OrderSummary onProceed={placeOrder} label={pay === "Bank Transfer" ? "Checkout" : "Proceed to Checkout"} onBack={() => setStep("cart")} />
          </div>
        )}
      </div>
      <SiteFooter />

      {done && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-6" onClick={() => setDone(false)}>
          <div className="relative w-full max-w-md rounded-3xl bg-white p-10 text-center" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setDone(false)} className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-black/10 text-ink-60"><X className="h-4 w-4" /></button>
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-brand/10 text-teal-brand"><Check className="h-8 w-8" strokeWidth={3} /></div>
            <h3 className="mt-4 font-display text-xl font-bold text-ink">Payment Successful!</h3>
            <p className="mt-2 text-sm text-ink-60">Thank you for your purchase. Your order is being processed and will be delivered shortly. You can track your order status from your dashboard.</p>
            <Link href="/dashboard" className="btn-primary mt-6 inline-flex">Go to dashboard</Link>
          </div>
        </div>
      )}
    </>
  );
}

function OrderSummary({ onProceed, label, onBack }: { onProceed: () => void; label: string; onBack?: () => void }) {
  return (
    <section className="glass-card h-fit p-6 text-white">
      <h2 className="font-display text-xl font-semibold">Order Summary</h2>
      <div className="mt-5 space-y-4 text-sm">
        <div className="flex justify-between border-b border-white/10 pb-3"><span>Item’s total</span><span className="font-semibold">$150.32</span></div>
        <div className="flex justify-between border-b border-white/10 pb-3"><span>Item’s Discount</span><span className="font-semibold">$150.32</span></div>
        <div className="flex justify-between border-b border-white/10 pb-3"><span className="font-semibold">Total</span><span className="font-display text-lg font-bold">$150.32</span></div>
      </div>
      <button onClick={onProceed} className="btn-primary-r mt-5 w-full">{label}</button>
      {onBack && <button onClick={onBack} className="mt-2 w-full text-sm text-white/70 hover:text-white">Back</button>}
    </section>
  );
}
