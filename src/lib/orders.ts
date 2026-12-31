import "server-only";
import type { Transaction } from "./paystack";
import { getProduct } from "./products";
import { site } from "./site";
import { MAX_QTY } from "./limits";

/** Checkout form fields, with the longest value accepted for each. */
const fields = {
  name: 120,
  email: 200,
  phone: 40,
  address: 300,
  city: 100,
  state: 100,
  country: 100,
  note: 500,
} as const;
type Customer = Record<keyof typeof fields, string>;
type Line = { slug: string; size: string; qty: number };

export type Order = { customer: Customer; lines: Line[]; total: number };

/**
 * Turns whatever the browser sent into an order, or explains what is wrong with it.
 * Prices always come from the catalog here, never from the browser.
 */
export function parseOrder(input: unknown): Order | { error: string } {
  const body = (input ?? {}) as { customer?: Record<string, unknown>; lines?: unknown };

  const customer = {} as Customer;
  for (const [key, max] of Object.entries(fields) as [keyof Customer, number][]) {
    const raw = body.customer?.[key];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value && key !== "note") return { error: "Please fill in every required field." };
    if (value.length > max) return { error: `That ${key} is too long.` };
    customer[key] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return { error: "Please check your email address." };

  if (!Array.isArray(body.lines) || !body.lines.length || body.lines.length > 50) {
    return { error: "Your bag is empty." };
  }
  const lines: Line[] = [];
  let total = 0;
  for (const l of body.lines as Partial<Line>[]) {
    const product = getProduct(String(l?.slug));
    const { size, qty } = l ?? {};
    if (!product || product.price === undefined || !size || !product.sizes.includes(size)) {
      return { error: "Something in your bag is no longer available. Remove it and try again." };
    }
    if (!Number.isInteger(qty) || qty! < 1 || qty! > MAX_QTY) return { error: "Please check the quantities in your bag." };
    lines.push({ slug: product.slug, size, qty: qty! });
    total += product.price * qty!;
  }
  return { customer, lines, total };
}

/** What Paystack stores with the payment. `custom_fields` show up on its dashboard. */
export function orderMetadata({ customer, lines, total }: Order, cancelUrl: string) {
  const field = (display_name: string, variable_name: string, value: string) => ({ display_name, variable_name, value });
  return {
    total_kobo: total * 100,
    lines,
    cancel_action: cancelUrl,
    custom_fields: [
      field("Items", "items", lines.map((l) => `${l.qty} × ${getProduct(l.slug)!.name} [${l.slug}], size ${l.size}`).join("; ")),
      field("Name", "name", customer.name),
      field("Phone", "phone", customer.phone),
      field("Deliver to", "deliver_to", [customer.address, customer.city, customer.state, customer.country].join(", ")),
      ...(customer.note ? [field("Note", "note", customer.note)] : []),
    ],
  };
}

/** True only when the full amount of one of our orders was paid, in our currency. */
export function isPaid(t: Transaction) {
  let meta = t.metadata;
  if (typeof meta === "string") {
    try {
      meta = JSON.parse(meta);
    } catch {
      return false;
    }
  }
  const expected = Number((meta as { total_kobo?: unknown } | null)?.total_kobo);
  return t.status === "success" && t.currency === site.currency && expected > 0 && t.amount === expected;
}

/**
 * Runs when Paystack confirms a payment, even if the customer closed the tab.
 * Paystack can send the same payment twice, so anything added here must be safe to repeat.
 */
export async function handlePaidOrder(t: Transaction) {
  // TODO: email the order to the shop and the customer, and save it to a database.
  // Until then the full order is on the payment in the Paystack dashboard.
  console.log(`Paid order ${t.reference}: ${t.amount / 100} ${t.currency}`);
}
