import "server-only";
import { cookies } from "next/headers";
import type { InitializeInput, Transaction } from "./paystack";

/**
 * Stands in for Paystack until there is a key. It has the same two functions as paystack.ts,
 * so the rest of the checkout can't tell the difference. The payment lives in a cookie.
 */
const COOKIE = "mayen-mock-payment";

async function save(t: Transaction) {
  (await cookies()).set(COOKIE, Buffer.from(JSON.stringify(t)).toString("base64url"), {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60,
  });
}

export async function currentTransaction(): Promise<Transaction | null> {
  try {
    return JSON.parse(Buffer.from((await cookies()).get(COOKIE)?.value ?? "", "base64url").toString());
  } catch {
    return null;
  }
}

export async function initializeTransaction({ amount, currency, reference, metadata }: InitializeInput) {
  // Only `order` is kept, so the cookie stays small.
  await save({ status: "abandoned", reference, amount, currency, metadata: { order: metadata.order } });
  return "/checkout/test-payment";
}

export async function verifyTransaction(reference: string) {
  const t = await currentTransaction();
  return t?.reference === reference ? t : null;
}

/** What Paystack would do when the customer pays, or fails to. */
export async function settle(status: "success" | "failed", channel: string): Promise<Transaction | null> {
  const t = await currentTransaction();
  if (!t) return null;
  const settled = { ...t, status, channel, paid_at: status === "success" ? new Date().toISOString() : null };
  await save(settled);
  return settled;
}
