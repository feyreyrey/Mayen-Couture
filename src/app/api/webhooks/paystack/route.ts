import { handlePaidOrder, isPaid } from "@/lib/orders";
import { isFromPaystack } from "@/lib/paystack";

/** Paystack calls this when a payment succeeds. Set the URL in its dashboard. */
export async function POST(request: Request) {
  const raw = await request.text(); // The signature covers the exact bytes, so parse only afterwards.
  if (!isFromPaystack(raw, request.headers.get("x-paystack-signature"))) {
    return new Response("Invalid signature", { status: 401 });
  }

  const { event, data } = JSON.parse(raw);
  if (event === "charge.success") {
    if (isPaid(data)) await handlePaidOrder(data);
    else console.warn(`Payment ${data?.reference} doesn't match an order. Check it in the Paystack dashboard.`);
  }
  return new Response("OK");
}
