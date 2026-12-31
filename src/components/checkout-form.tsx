"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type SubmitEvent } from "react";
import { countries, deliveryDate, deliveryFor, HOME, nigerianStates } from "@/lib/delivery";
import { formatPrice } from "@/lib/format";
import { getProduct, productImage } from "@/lib/products";
import { startCheckout, useBag } from "@/lib/store";

const input = "mt-1 block min-h-12 w-full border border-line bg-paper px-3 text-base focus:border-ink";

function Field({ label, name, className = "", ...props }: React.ComponentProps<"input"> & { label: string; name: string }) {
  return (
    <label className={`block ${className}`}>
      {label}
      <input name={name} required maxLength={100} className={input} {...props} />
    </label>
  );
}

export function CheckoutForm({ open }: { open: boolean }) {
  const lines = useBag();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [country, setCountry] = useState(HOME);
  const [state, setState] = useState("");
  const delivery = deliveryFor(country, state);
  const subtotal = lines.reduce((sum, l) => sum + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);

  // Coming back from Paystack with the back button can restore the page mid-submit.
  useEffect(() => {
    const reset = (e: PageTransitionEvent) => e.persisted && setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const customer = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer, lines }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      startCheckout(result.reference);
      window.location.assign(result.url);
    } catch (err) {
      const offline = err instanceof TypeError || err instanceof SyntaxError;
      setError(!offline && err instanceof Error && err.message ? err.message : "We couldn't reach checkout. Check your connection and try again.");
      setBusy(false);
    }
  }

  if (!lines.length) {
    return (
      <div className="mt-10 flex flex-col items-start gap-6">
        <p className="text-lg">Your bag is empty.</p>
        <Link href="/shop/new" className="btn">Shop new in</Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
      {open ? (
        <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2 max-lg:order-2">
          <Field label="Full name" name="name" autoComplete="name" className="sm:col-span-2" />
          <Field label="Email" name="email" type="email" autoComplete="email" maxLength={200} />
          <Field label="Phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
          <Field label="Delivery address" name="address" autoComplete="street-address" maxLength={300} className="sm:col-span-2" />
          <label className="block sm:col-span-2">
            Country
            <select
              name="country"
              autoComplete="country-name"
              className={input}
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setState("");
              }}
            >
              {countries.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <Field label="City" name="city" autoComplete="address-level2" />
          {country === HOME ? (
            <label className="block">
              State
              <select name="state" required autoComplete="address-level1" className={input} value={state} onChange={(e) => setState(e.target.value)}>
                <option value="">Choose a state</option>
                {nigerianStates.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          ) : (
            <Field label="State or region (if any)" name="state" required={false} autoComplete="address-level1" />
          )}
          <label className="block sm:col-span-2">
            Order note <span className="text-mute">(optional)</span>
            <textarea name="note" rows={3} maxLength={500} className={`${input} py-3`} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" disabled={busy} className="btn w-full disabled:opacity-60">
              {busy ? "Opening secure payment…" : delivery ? `Pay ${formatPrice(subtotal + delivery.fee)}` : "Pay"}
            </button>
            <p role="alert" className="mt-3 text-signal empty:hidden">{error}</p>
            <p className="mt-3 text-sm text-mute">You&apos;ll choose how to pay on Paystack&apos;s secure page. Mayen never sees your card details.</p>
          </div>
        </form>
      ) : (
        <p className="text-lg max-lg:order-2">Checkout opens soon. Your bag is saved on this device.</p>
      )}

      <section aria-label="Your order">
        <ul className="divide-y divide-line border-y border-line">
          {lines.map((l) => {
            const p = getProduct(l.slug)!;
            return (
              <li key={`${l.slug}-${l.size}`} className="flex gap-4 py-4">
                <div className="relative h-24 w-16 shrink-0 bg-studio">
                  <Image src={productImage(p.slug)} alt="" fill sizes="64px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-mute">Size {l.size}, quantity {l.qty}</p>
                </div>
                <p className="tabular-nums">{formatPrice((p.price ?? 0) * l.qty)}</p>
              </li>
            );
          })}
        </ul>
        {open && (
          <p className="mt-4 flex justify-between gap-4">
            <span>Delivery{delivery && `, ${delivery.label}`}</span>
            <span className={delivery ? "tabular-nums" : "text-mute"}>{delivery ? formatPrice(delivery.fee) : "Choose your state"}</span>
          </p>
        )}
        <p className="mt-2 flex justify-between text-lg">
          <span>{delivery ? "Total" : "Subtotal"}</span>
          <span className="tabular-nums">{formatPrice(subtotal + (delivery?.fee ?? 0))}</span>
        </p>
        {delivery && <p className="mt-2 text-sm text-mute">Order today and it should arrive by {deliveryDate(new Date(), delivery.maxDays)}.</p>}
      </section>
    </div>
  );
}
