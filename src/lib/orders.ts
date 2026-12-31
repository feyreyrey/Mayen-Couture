import "server-only";
import { countries, deliveryFor, HOME } from "./delivery";
import { sendOrderEmails } from "./email";
import { MAX_QTY } from "./limits";
import type { Transaction } from "./paystack";
import { getProduct } from "./products";
import { site } from "./site";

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

/** Names, prices and delivery terms are copied in, so a receipt never changes after the catalog does. */
export type Order = {
  customer: Customer;
  lines: { slug: string; name: string; size: string; qty: number; price: number }[];
  delivery: { label: string; fee: number; maxDays: number };
  total: number;
};

/**
 * Turns whatever the browser sent into an order, or explains what is wrong with it.
 * Prices and delivery fees always come from the server, never from the browser.
 */
export function parseOrder(input: unknown): Order | { error: string } {
  const body = (input ?? {}) as { customer?: Record<string, unknown>; lines?: unknown };

  const customer = {} as Customer;
  for (const [key, max] of Object.entries(fields) as [keyof Customer, number][]) {
    const raw = body.customer?.[key];
    const value = typeof raw === "string" ? raw.trim() : "";
    // Not every country has states.
    const optional = key === "note" || (key === "state" && body.customer?.country !== HOME);
    if (!value && !optional) return { error: "Please fill in every required field." };
    if (value.length > max) return { error: `That ${key} is too long.` };
    customer[key] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return { error: "Please check your email address." };
  if (!countries.includes(customer.country)) return { error: "We don't deliver to that country yet." };
  const zone = deliveryFor(customer.country, customer.state);
  if (!zone) return { error: "Please choose your state." };

  if (!Array.isArray(body.lines) || !body.lines.length || body.lines.length > 50) {
    return { error: "Your bag is empty." };
  }
  const lines: Order["lines"] = [];
  for (const l of body.lines as { slug?: unknown; size?: string; qty?: number }[]) {
    const product = getProduct(String(l?.slug));
    const { size, qty } = l ?? {};
    if (!product || product.price === undefined || !size || !product.sizes.includes(size)) {
      return { error: "Something in your bag is no longer available. Remove it and try again." };
    }
    if (!Number.isInteger(qty) || qty! < 1 || qty! > MAX_QTY) return { error: "Please check the quantities in your bag." };
    lines.push({ slug: product.slug, name: product.name, size, qty: qty!, price: product.price });
  }
  const { label, fee, maxDays } = zone;
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, fee);
  return { customer, lines, delivery: { label, fee, maxDays }, total };
}

export const deliverTo = ({ address, city, state, country }: Customer) => [address, city, state, country].filter(Boolean).join(", ");

/** What Paystack stores with the payment. `custom_fields` show up on its dashboard. */
export function orderMetadata(order: Order, cancelUrl: string) {
  const { customer, lines, delivery } = order;
  const field = (display_name: string, variable_name: string, value: string) => ({ display_name, variable_name, value });
  return {
    order,
    cancel_action: cancelUrl,
    custom_fields: [
      field("Items", "items", lines.map((l) => `${l.qty} × ${l.name} [${l.slug}], size ${l.size}`).join("; ")),
      field("Name", "name", customer.name),
      field("Phone", "phone", customer.phone),
      field("Deliver to", "deliver_to", deliverTo(customer)),
      field("Delivery", "delivery", `${delivery.label}, ₦${delivery.fee}`),
      ...(customer.note ? [field("Note", "note", customer.note)] : []),
    ],
  };
}

/** The order behind a payment, but only if its full amount was paid in our currency. Otherwise null. */
export function paidOrder(t: Transaction): Order | null {
  let meta = t?.metadata;
  if (typeof meta === "string") {
    try {
      meta = JSON.parse(meta);
    } catch {
      return null;
    }
  }
  const order = (meta as { order?: Order } | null | undefined)?.order;
  if (!order || t.status !== "success" || t.currency !== site.currency || t.amount !== order.total * 100) return null;
  return order;
}

/**
 * Runs when a payment is confirmed, even if the customer closed the tab.
 * Paystack can send the same payment twice, so anything added here must be safe to repeat.
 */
export async function handlePaidOrder(t: Transaction, order: Order, origin: string) {
  console.log(`Paid order ${t.reference}: ${order.total} ${t.currency}`);
  // TODO: also save the order to a database. For now the full order is on the payment in Paystack.
  await sendOrderEmails(t, order, origin);
}
