import { randomUUID } from "node:crypto";
import { orderMetadata, parseOrder } from "@/lib/orders";
import { initializeTransaction, paymentsEnabled } from "@/lib/paystack";
import { site } from "@/lib/site";

/** Checks the bag, starts a Paystack payment and returns the page to pay on. */
export async function POST(request: Request) {
  if (!paymentsEnabled()) return Response.json({ error: "Checkout isn't open yet." }, { status: 503 });

  const order = parseOrder(await request.json().catch(() => null));
  if ("error" in order) return Response.json(order, { status: 400 });

  const { origin } = new URL(request.url);
  const reference = `mayen-${randomUUID()}`;
  try {
    const url = await initializeTransaction({
      email: order.customer.email,
      amount: order.total * 100,
      currency: site.currency,
      reference,
      callback_url: `${origin}/checkout/complete`,
      metadata: orderMetadata(order, `${origin}/checkout`),
    });
    return Response.json({ url, reference });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "We couldn't start the payment. You have not been charged. Please try again." }, { status: 502 });
  }
}
