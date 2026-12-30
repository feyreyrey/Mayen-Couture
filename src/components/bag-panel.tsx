"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { getProduct, productImage } from "@/lib/products";
import { MAX_QTY, setQty, useBag } from "@/lib/store";
import { closePanel, Panel } from "./panel";

export function BagPanel() {
  const lines = useBag();
  const [notice, setNotice] = useState(false);
  const total = lines.reduce((sum, l) => sum + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
  const close = () => closePanel("bag");

  return (
    <Panel id="bag" side="right" title="Your bag">
      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6">
          <p className="font-display text-3xl">Nothing in here yet.</p>
          <Link href="/shop/new" className="btn" onClick={close}>Shop new in</Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
            {lines.map((line) => {
              const p = getProduct(line.slug);
              if (!p) return null;
              return (
                <li key={`${line.slug}-${line.size}`} className="flex gap-4 py-5">
                  <Link href={`/product/${p.slug}`} onClick={close} className="relative h-36 w-24 shrink-0 bg-studio">
                    <Image src={productImage(p.slug)} alt={p.name} fill sizes="96px" className="object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <Link href={`/product/${p.slug}`} onClick={close} className="font-medium">{p.name}</Link>
                      <span className="tabular-nums">{formatPrice((p.price ?? 0) * line.qty)}</span>
                    </div>
                    <p className="text-sm text-mute">{p.color}, {line.size}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-line">
                        <button type="button" className="size-10" aria-label={`Remove one ${p.name}`} onClick={() => setQty(p.slug, line.size, line.qty - 1)}>−</button>
                        <span className="w-7 text-center tabular-nums" aria-live="polite">{line.qty}</span>
                        <button type="button" className="size-10 disabled:text-line" aria-label={`Add one ${p.name}`} disabled={line.qty >= MAX_QTY} onClick={() => setQty(p.slug, line.size, line.qty + 1)}>+</button>
                      </div>
                      <button type="button" className="underlined text-sm" onClick={() => setQty(p.slug, line.size, 0)}>Remove</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-line p-6">
            <div className="mb-4 flex justify-between text-lg">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(total)}</span>
            </div>
            {/* TODO: send the bag to a payment provider (Stripe, Shopify, Paystack). */}
            <button type="button" className="btn w-full" onClick={() => setNotice(true)}>Checkout</button>
            <p role="status" className="mt-3 min-h-5 text-sm text-mute">
              {notice && "Checkout opens soon. Your bag is saved on this device."}
            </p>
          </div>
        </>
      )}
    </Panel>
  );
}
