import type { Metadata } from "next";
import { connection } from "next/server";
import { CheckoutForm } from "@/components/checkout-form";
import { TestBanner } from "@/components/test-banner";
import { paymentMode } from "@/lib/payments";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  await connection(); // Read the keys when the page is opened, not when the site is built.
  const mode = paymentMode();
  return (
    <div className="wrap min-h-[70svh] py-14 md:py-20">
      <h1 className="mb-8 font-display text-title">Checkout</h1>
      {(mode === "mock" || mode === "test") && (
        <TestBanner>Test checkout. No money is taken, and delivery prices and dates are placeholders.</TestBanner>
      )}
      <CheckoutForm open={mode !== "closed"} />
    </div>
  );
}
