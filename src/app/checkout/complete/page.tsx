import type { Metadata } from "next";
import Link from "next/link";
import { FinishCheckout } from "@/components/finish-checkout";
import { TestBanner } from "@/components/test-banner";
import { emailEnabled, expectedBy } from "@/lib/email";
import { formatPrice } from "@/lib/format";
import { paidOrder, type Order } from "@/lib/orders";
import { paymentMode, verifyTransaction } from "@/lib/payments";
import type { Transaction } from "@/lib/paystack";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };

function Message({ title, body, reference, retry }: { title: string; body: string; reference?: string; retry?: boolean }) {
  return (
    <div className="wrap flex min-h-[70svh] flex-col items-start justify-center gap-6 py-14">
      <h1 className="font-display text-poster">{title}</h1>
      <p className="max-w-xl text-lg">{body}</p>
      {reference && <p className="text-mute">Order reference: <span className="break-all text-ink">{reference}</span></p>}
      <Link href={retry ? "/checkout" : "/shop"} className="btn">{retry ? "Back to checkout" : "Keep browsing"}</Link>
    </div>
  );
}

function Receipt({ t, order }: { t: Transaction; order: Order }) {
  const mock = paymentMode() === "mock";
  return (
    <div className="wrap grid min-h-[70svh] gap-12 py-14 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
      <div className="flex flex-col items-start gap-6">
        <h1 className="font-display text-poster">Congrats on your purchase</h1>
        <p className="max-w-xl text-lg">
          Your order is expected to be delivered by <strong className="font-medium">{expectedBy(t, order)}</strong>.
          {!mock && emailEnabled() && " We're emailing you a confirmation."}
        </p>
        <p className="text-mute">Order reference: <span className="break-all text-ink">{t.reference}</span></p>
        <Link href="/shop" className="btn">Keep browsing</Link>
        {mock && (
          <TestBanner>
            Test order. See <a href="/checkout/test-email" target="_blank" className="underline">the customer&apos;s email</a> and{" "}
            <a href="/checkout/test-email?to=shop" target="_blank" className="underline">the shop&apos;s email</a>.
          </TestBanner>
        )}
      </div>
      <section aria-label="Your order">
        <ul className="divide-y divide-line border-y border-line">
          {order.lines.map((l) => (
            <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-4 py-4">
              <div>
                <p className="font-medium">{l.name}</p>
                <p className="text-sm text-mute">Size {l.size}, quantity {l.qty}</p>
              </div>
              <p className="tabular-nums">{formatPrice(l.price * l.qty)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between"><span>Delivery</span><span className="tabular-nums">{formatPrice(order.delivery.fee)}</span></p>
        <p className="mt-2 flex justify-between text-lg"><span>Total paid</span><span className="tabular-nums">{formatPrice(order.total)}</span></p>
      </section>
      <FinishCheckout reference={t.reference} />
    </div>
  );
}

/** Never trusts the address bar: the result always comes from Paystack. */
export default async function CompletePage({ searchParams }: PageProps<"/checkout/complete">) {
  const param = (await searchParams).reference;
  const reference = typeof param === "string" ? param : "";
  let t: Transaction | null = null;
  if (reference && paymentMode() !== "closed") {
    try {
      t = await verifyTransaction(reference);
    } catch (error) {
      console.error(error);
      return <Unsure reference={reference} />;
    }
  }
  if (!t) return <Message title="No order here" body="This link doesn't match a payment." retry />;
  const order = paidOrder(t);
  if (order) return <Receipt t={t} order={order} />;
  if (["failed", "abandoned", "reversed"].includes(t.status)) {
    return <Message title="Payment not completed" body="The payment didn't go through. Your bag is still saved, so you can try again." retry />;
  }
  return <Unsure reference={reference} />;
}

function Unsure({ reference }: { reference: string }) {
  return (
    <Message
      title="We're still checking"
      body="We couldn't confirm your payment yet. If money has left your account, don't pay again. Refresh this page in a few minutes."
      reference={reference}
    />
  );
}
