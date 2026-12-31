import { customerEmail, shopEmail } from "@/lib/email";
import { paidOrder } from "@/lib/orders";
import { paymentMode } from "@/lib/payments";
import { currentTransaction } from "@/lib/paystack-mock";

/** Shows the emails for the current test order. Add ?to=shop for the shop's copy. */
export async function GET(request: Request) {
  const t = paymentMode() === "mock" ? await currentTransaction() : null;
  const order = t && paidOrder(t);
  if (!order) return new Response("There is no test order to show.", { status: 404 });
  const { origin, searchParams } = new URL(request.url);
  const email = (searchParams.get("to") === "shop" ? shopEmail : customerEmail)(t, order, origin);
  return new Response(email.html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
