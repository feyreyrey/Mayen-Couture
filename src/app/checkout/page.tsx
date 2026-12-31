import type { Metadata } from "next";
import { connection } from "next/server";
import { CheckoutForm } from "@/components/checkout-form";
import { paymentsEnabled } from "@/lib/paystack";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  await connection(); // Read the key when the page is opened, not when the site is built.
  return (
    <div className="wrap min-h-[70svh] py-14 md:py-20">
      <h1 className="font-display text-title">Checkout</h1>
      <CheckoutForm open={paymentsEnabled()} />
    </div>
  );
}
