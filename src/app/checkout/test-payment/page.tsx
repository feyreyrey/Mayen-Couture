import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { TestBanner } from "@/components/test-banner";
import { formatPrice } from "@/lib/format";
import { paymentMode } from "@/lib/payments";
import { currentTransaction, settle } from "@/lib/paystack-mock";

export const metadata: Metadata = { title: "Test payment", robots: { index: false } };

const methods = [
  ["card", "Card"],
  ["bank_transfer", "Bank transfer"],
  ["ussd", "USSD"],
  ["apple_pay", "Apple Pay"],
];

async function pay(form: FormData) {
  "use server";
  if (paymentMode() !== "mock") notFound();
  const method = methods.find(([id]) => id === form.get("method"))?.[0] ?? "card";
  const t = await settle(form.get("result") === "success" ? "success" : "failed", method);
  if (!t) redirect("/checkout");
  // No emails from here: this page is open to anyone with the link. They can be previewed instead.
  redirect(`/checkout/complete?reference=${t.reference}`);
}

/** Stands in for Paystack's payment page until there is a key. */
export default async function TestPaymentPage() {
  const t = await currentTransaction();
  if (paymentMode() !== "mock") notFound();
  if (!t) redirect("/checkout");
  return (
    <div className="wrap min-h-[70svh] py-14 md:py-20">
      <div className="mx-auto max-w-lg">
        <TestBanner>This page stands in for Paystack. No money is taken.</TestBanner>
        <h1 className="mt-8 font-display text-title">Pay {formatPrice(t.amount / 100)}</h1>
        <form action={pay} className="mt-8">
          <fieldset>
            <legend className="mb-3">How would you like to pay?</legend>
            <div className="divide-y divide-line border border-line">
              {methods.map(([id, label], i) => (
                <label key={id} className="flex min-h-14 cursor-pointer items-center gap-4 px-4 has-checked:bg-studio">
                  <input type="radio" name="method" value={id} defaultChecked={i === 0} className="size-4 accent-ink" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <button name="result" value="success" className="btn mt-6 w-full">Pay {formatPrice(t.amount / 100)}</button>
          <div className="mt-4 flex justify-between">
            <button name="result" value="failed" className="underlined">Make the payment fail</button>
            <Link href="/checkout" className="underlined">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
