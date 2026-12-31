import "server-only";
import { deliveryDate } from "./delivery";
import { formatPrice } from "./format";
import { deliverTo, type Order } from "./orders";
import { productImage } from "./products";
import type { Transaction } from "./paystack";
import { site } from "./site";

const env = (name: string) => process.env[name]?.trim() ?? "";

/** True once customers can be emailed. */
export const emailEnabled = () => !!(env("RESEND_API_KEY") && env("EMAIL_FROM"));

export const expectedBy = (t: Transaction, order: Order) =>
  deliveryDate(t.paid_at ? new Date(t.paid_at) : new Date(), order.delivery.maxDays);

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

type Email = { subject: string; html: string; text: string };

/** Email apps ignore stylesheets, so this is one narrow column with inline styles. */
function layout(title: string, intro: string, t: Transaction, order: Order, origin: string, rows: [string, string][], footer: string): Email {
  const muted = "color:#6b6765";
  const items = order.lines
    .map(
      (l) => `<tr>
<td width="64" style="padding:12px 16px 12px 0;border-top:1px solid #dedbda"><img src="${esc(origin + productImage(l.slug))}" width="64" height="96" alt="" style="display:block"></td>
<td style="padding:12px 0;border-top:1px solid #dedbda"><strong>${esc(l.name)}</strong><br><span style="${muted}">Size ${esc(l.size)}, quantity ${l.qty}</span></td>
<td align="right" style="padding:12px 0;border-top:1px solid #dedbda;white-space:nowrap">${formatPrice(l.price * l.qty)}</td></tr>`,
    )
    .join("");
  const sums = [["Delivery", formatPrice(order.delivery.fee)], ["Total paid", formatPrice(order.total)]]
    .map(([k, v]) => `<tr><td colspan="2" style="padding:12px 0;border-top:1px solid #dedbda">${k}</td><td align="right" style="padding:12px 0;border-top:1px solid #dedbda;white-space:nowrap"><strong>${v}</strong></td></tr>`)
    .join("");
  const details = [...rows, ["Order reference", t.reference] as [string, string]];

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head>
<body style="margin:0;background:#ffffff;color:#1c1817;font:16px/1.5 Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;text-align:left"><tr><td>
<p style="margin:0 0 40px;font:24px Optima,'Gill Sans',Helvetica,sans-serif;letter-spacing:4px;text-align:center">${site.name.toUpperCase()}</p>
<h1 style="margin:0 0 16px;font:32px/1.15 Optima,'Gill Sans',Helvetica,sans-serif">${esc(title)}</h1>
<p style="margin:0 0 32px">${intro}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;border-bottom:1px solid #dedbda">${items}${sums}</table>
${details.map(([k, v]) => `<p style="margin:0 0 16px"><span style="${muted}">${k}</span><br>${esc(v)}</p>`).join("\n")}
${footer ? `<p style="margin:32px 0 0;${muted}">${esc(footer)}</p>` : ""}
</td></tr></table></td></tr></table></body></html>`;

  const text = [
    title,
    intro.replace(/<[^>]+>/g, "").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)),
    order.lines.map((l) => `${l.qty} x ${l.name}, size ${l.size}: ${formatPrice(l.price * l.qty)}`).join("\n"),
    `Delivery: ${formatPrice(order.delivery.fee)}\nTotal paid: ${formatPrice(order.total)}`,
    details.map(([k, v]) => `${k}: ${v}`).join("\n"),
    footer,
  ].filter(Boolean).join("\n\n");
  return { subject: title, html, text };
}

export function customerEmail(t: Transaction, order: Order, origin: string): Email {
  return layout(
    `Congrats on your purchase from ${site.fullName}`,
    `Thank you, ${esc(order.customer.name)}. Your order is expected to be delivered by <strong>${expectedBy(t, order)}</strong>.`,
    t, order, origin,
    [["Delivering to", deliverTo(order.customer)]],
    env("ORDERS_EMAIL") ? "Any questions? Just reply to this email." : "",
  );
}

export function shopEmail(t: Transaction, order: Order, origin: string): Email {
  const { customer } = order;
  return layout(
    `New order: ${formatPrice(order.total)}`,
    `Promised by <strong>${expectedBy(t, order)}</strong>.`,
    t, order, origin,
    [
      ["Customer", customer.name],
      ["Phone", customer.phone],
      ["Email", customer.email],
      ["Deliver to", deliverTo(customer)],
      ...(customer.note ? [["Note", customer.note] as [string, string]] : []),
      ...(t.channel ? [["Paid by", t.channel.replaceAll("_", " ")] as [string, string]] : []),
    ],
    "",
  );
}

async function send(to: string, replyTo: string, email: Email, key: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
      "Idempotency-Key": key, // Resend ignores a repeat of the same key for 24 hours.
    },
    body: JSON.stringify({ from: env("EMAIL_FROM"), to: [to], ...(replyTo && { reply_to: replyTo }), ...email }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Email ${key} was not sent (${res.status})`);
}

/** Emails the customer, and the shop if ORDERS_EMAIL is set. Throws if either fails, so Paystack tries again. */
export async function sendOrderEmails(t: Transaction, order: Order, origin: string) {
  if (!emailEnabled()) return console.log(`Emails for ${t.reference} not sent: email isn't set up.`);
  const shop = env("ORDERS_EMAIL");
  const results = await Promise.allSettled([
    send(order.customer.email, shop, customerEmail(t, order, origin), `customer/${t.reference}`),
    ...(shop ? [send(shop, order.customer.email, shopEmail(t, order, origin), `shop/${t.reference}`)] : []),
  ]);
  const failed = results.find((r) => r.status === "rejected");
  if (failed) throw failed.reason;
}
