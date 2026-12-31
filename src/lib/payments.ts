import "server-only";
import { deliveryConfirmed } from "./delivery";
import * as mock from "./paystack-mock";
import * as paystack from "./paystack";

/**
 * Decides how checkout behaves:
 * - live:   real money, with a live Paystack key
 * - test:   Paystack's own test mode, with a test key
 * - mock:   no key yet, so a stand-in payment page is used. Never on the live site.
 * - closed: shoppers see "Checkout opens soon"
 */
export type Mode = "live" | "test" | "mock" | "closed";

export function paymentMode(): Mode {
  const key = paystack.secretKey();
  if (key.startsWith("sk_test_")) return "test";
  if (key) return deliveryConfirmed ? "live" : "closed";
  const mockAllowed =
    process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview" || process.env.CHECKOUT_MOCK === "1";
  return mockAllowed ? "mock" : "closed";
}

const provider = () => (paymentMode() === "mock" ? mock : paystack);

export const initializeTransaction: typeof paystack.initializeTransaction = (input) => provider().initializeTransaction(input);
export const verifyTransaction: typeof paystack.verifyTransaction = (reference) => provider().verifyTransaction(reference);
