import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * The only file that talks to Paystack. It runs on the server, so the secret key never
 * reaches the browser. Amounts are in kobo (₦1 = 100 kobo).
 */
const API = "https://api.paystack.co";
export const secretKey = () => process.env.PAYSTACK_SECRET_KEY?.trim() ?? "";

export type Transaction = {
  status: string;
  reference: string;
  amount: number;
  currency: string;
  metadata: unknown;
  paid_at?: string | null;
  /** How they paid: card, bank_transfer, ussd, apple_pay... */
  channel?: string;
};

export type InitializeInput = {
  email: string;
  /** In kobo. */
  amount: number;
  currency: string;
  reference: string;
  callback_url: string;
  metadata: Record<string, unknown>;
};

async function call(path: string, body?: unknown) {
  const res = await fetch(API + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${secretKey()}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const json = await res.json().catch(() => null);
  return { ok: res.ok && json?.status === true, status: res.status, data: json?.data, message: json?.message };
}

/** Starts a payment and returns the Paystack page to send the customer to. */
export async function initializeTransaction(input: InitializeInput): Promise<string> {
  // No `channels` here: the methods switched on in the Paystack dashboard are the ones shown.
  const res = await call("/transaction/initialize", { ...input, metadata: JSON.stringify(input.metadata) });
  if (!res.ok || !res.data?.authorization_url) {
    throw new Error(`Paystack could not start the payment (${res.status}): ${res.message ?? "no message"}`);
  }
  return res.data.authorization_url;
}

/** Asks Paystack what happened to a payment. Returns null if it has no such reference. */
export async function verifyTransaction(reference: string): Promise<Transaction | null> {
  const res = await call(`/transaction/verify/${encodeURIComponent(reference)}`);
  if (res.ok) return res.data;
  if (res.status === 400 || res.status === 404) return null;
  throw new Error(`Paystack could not verify the payment (${res.status}): ${res.message ?? "no message"}`);
}

/** Checks that a webhook came from Paystack: HMAC-SHA512 of the raw body, keyed with the secret key. */
export function isFromPaystack(rawBody: string, signature: string | null) {
  if (!signature || !secretKey()) return false;
  const expected = Buffer.from(createHmac("sha512", secretKey()).update(rawBody).digest("hex"));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}
