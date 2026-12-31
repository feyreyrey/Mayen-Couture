import type { Metadata } from "next";
import Link from "next/link";
import { FinishCheckout } from "@/components/finish-checkout";
import { formatPrice } from "@/lib/format";
import { isPaid } from "@/lib/orders";
import { paymentsEnabled, verifyTransaction } from "@/lib/paystack";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };

type Outcome = { title: string; body: string; paid?: boolean; retry?: boolean };

const unsure: Outcome = {
  title: "We're still checking",
  body: "We couldn't confirm your payment yet. If money has left your account, don't pay again. Refresh this page in a few minutes.",
};

/** Never trusts the address bar: the result always comes from Paystack. */
async function outcome(reference: string): Promise<Outcome> {
  if (!reference || !paymentsEnabled()) return { title: "No order here", body: "This link doesn't match a payment.", retry: true };
  try {
    const t = await verifyTransaction(reference);
    if (!t) return { title: "No order here", body: "This link doesn't match a payment.", retry: true };
    if (isPaid(t)) return { title: "Thank you", body: `We've received your payment of ${formatPrice(t.amount / 100)}. We'll contact you to arrange delivery.`, paid: true };
    if (["failed", "abandoned", "reversed"].includes(t.status)) {
      return { title: "Payment not completed", body: "The payment didn't go through. Your bag is still saved, so you can try again.", retry: true };
    }
    return unsure;
  } catch (error) {
    console.error(error);
    return unsure;
  }
}

export default async function CompletePage({ searchParams }: PageProps<"/checkout/complete">) {
  const param = (await searchParams).reference;
  const reference = typeof param === "string" ? param : "";
  const result = await outcome(reference);
  return (
    <div className="wrap flex min-h-[70svh] flex-col items-start justify-center gap-6 py-14">
      <h1 className="font-display text-poster">{result.title}</h1>
      <p className="max-w-xl text-lg">{result.body}</p>
      {!result.retry && <p className="text-mute">Order reference: <span className="break-all text-ink">{reference}</span></p>}
      <Link href={result.retry ? "/checkout" : "/shop"} className="btn">{result.retry ? "Back to checkout" : "Keep browsing"}</Link>
      {result.paid && <FinishCheckout reference={reference} />}
    </div>
  );
}
