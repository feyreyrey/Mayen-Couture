# Payments

Mayen takes payments through **Paystack**. One account covers cards, bank transfer, USSD and Apple Pay, and customers pay on Paystack's own page, so card details never touch this site.

Facts below were checked on 30 December 2026. Paystack's own site could not be read automatically, so confirm anything marked † in the dashboard or with Paystack support.

## What works for a Nigerian business

| Method | Use it? | How |
| --- | --- | --- |
| Nigerian cards (Verve, Visa, Mastercard) | Yes | Paystack |
| Bank transfer, USSD | Yes | Paystack |
| Foreign cards | Yes, after approval | Paystack: request international payments |
| Apple Pay | Yes, after foreign cards are approved | Paystack: tick the box |
| PayPal | Not yet | PayPal returned to Nigeria in January 2026 through Paga, but reports conflict on whether shops can take it at checkout. Ask Paga. |
| Zelle | No | Both sides need a US bank account |
| Stripe | No | Needs a business registered in a supported country. Nigeria is served by Paystack, which Stripe owns. |
| Plaid | Not needed | It links bank accounts and is not a checkout. Paystack already offers bank transfer. |

A US-registered company could open Stripe or PayPal accounts, but that brings US tax and banking duties. Ask an accountant first.

## Try it now, without any keys

Run `npm run dev`, add something to the bag and check out. With no Paystack key, a stand-in payment page is used and no money moves. The thank-you page links to previews of both emails.

| Keys set | What checkout does |
| --- | --- |
| None, on your computer or a Vercel preview | Stand-in payment page. Emails can be previewed but are never sent. |
| None, on the live site | Shows "Checkout opens soon" |
| `sk_test_...` | Paystack's own test mode, with real emails if email is set up |
| `sk_live_...` | Real money, but only once `deliveryConfirmed` is `true` in `src/lib/delivery.ts` |

## What to collect

| Key | Where it comes from | Where it goes |
| --- | --- | --- |
| `PAYSTACK_SECRET_KEY` | Paystack dashboard > Settings > API Keys & Webhooks | `.env.local` on your computer, and Vercel's environment variables |
| `RESEND_API_KEY` | resend.com > API Keys. Free for up to 100 emails a day and 3,000 a month | Same places |
| `EMAIL_FROM` | An address on Mayen's own domain, for example `Mayen Couture <orders@YOUR-DOMAIN>` | Same places |
| `ORDERS_EMAIL` | The inbox where Mayen wants new orders sent. Customer replies go here too | Same places |

Resend needs the domain verified first: it shows a few DNS records to add wherever the domain was bought.

`PAYSTACK_SECRET_KEY` is the only payment key. The public key is not used. Apple Pay needs no separate key. Never put the secret key in code, chat or email.

## Steps

### 1. Test it (no documents needed †)
1. Sign up at paystack.com with Nigeria as the country. The business owner should own the account.
2. Copy the **test** secret key (`sk_test_...`).
3. Run `cp .env.example .env.local`, paste the key in, then run `npm run dev`.
4. Buy something using a test card from Paystack's docs. The payment should appear in the dashboard in test mode, with the items and delivery address.

### 2. Get the account approved
- **Registered business (recommended):** CAC registration documents, proof of address, owner or director ID and BVN, and a corporate bank account in the same name as the business.
- **Starter business (not registered):** government ID, BVN and proof of address. Collections stop at a limit, reported as ₦8,000,000 in total †. At ₦160,000 to ₦300,000 a piece, that is roughly 27 to 50 pieces.

### 3. Switch on payment methods
1. Dashboard > Settings > Preferences: request **international payments**. Paystack says it replies within 48 working hours.
2. Once approved, tick **Apple Pay** and accept Apple's terms. Tick American Express too if wanted.
3. If the dashboard asks you to register a domain for Apple Pay, add the live one.

No code changes are needed. The checkout shows whatever is switched on.

### 4. Go live on Vercel
1. Vercel > Settings > Environment Variables. Add `PAYSTACK_SECRET_KEY`: the **live** key for Production, the **test** key for Preview.
2. Set `NEXT_PUBLIC_SITE_URL` to the live address, then redeploy.
3. Paystack > Settings > API Keys & Webhooks. Set the live webhook URL to `https://YOUR-DOMAIN/api/webhooks/paystack`.
4. Buy one real piece, check that it arrives, then refund it.

Vercel's free Hobby plan is for non-commercial use only, so a working shop needs a paid plan.

If Paystack offers a separate "webhook signing secret", you don't need it. This site checks the older signature, which uses the secret key.

## Fees

Reported by several third-party sources. Confirm on Paystack's pricing page †.
- Nigerian payments: 1.5% + ₦100, capped at ₦2,000. A ₦200,000 piece would cost ₦2,000.
- Foreign cards: 3.9% + ₦100. A ₦200,000 piece would cost ₦7,900.

Prices are charged in naira. A foreign customer's bank converts them.

## Where the backend lives

There is no separate server. The backend is part of this Next.js project, and Vercel runs it as serverless functions alongside the pages.

```
Browser                     This site's backend                Paystack
Checkout form  ---------->  POST /api/checkout
                            looks up prices itself  ------->   creates the payment
Goes to Paystack's page  <------------------------------------ payment link
Pays                                                           takes the money
/checkout/complete  ----->  asks Paystack if it was paid  -->  answers
                            POST /api/webhooks/paystack  <---- confirms, even if the tab was closed
```

| File | Job |
| --- | --- |
| `src/lib/paystack.ts` | The connector: the only code that uses the key |
| `src/lib/payments.ts` | Chooses between live, test, stand-in and closed |
| `src/lib/paystack-mock.ts` | The stand-in for Paystack |
| `src/lib/orders.ts` | Checks the order, sets the price, decides if it is really paid |
| `src/lib/delivery.ts` | Delivery prices, times and countries |
| `src/lib/email.ts` | The customer's confirmation and the shop's new-order email |
| `src/app/api/checkout/route.ts` | Starts a payment |
| `src/app/api/webhooks/paystack/route.ts` | Receives confirmations |
| `src/app/checkout/` | Checkout and thank-you pages |

To add another provider later, write a file like `paystack.ts` and call it from the checkout route.

## Before taking real money

- [ ] **Sizes.** Every piece shows XS to XL as a guess. Customers could pay for a size that isn't made.
- [ ] **Delivery.** Every fee, time and country in `src/lib/delivery.ts` is made up. Replace them, then set `deliveryConfirmed` to `true`. Days are working days including making the piece. Public holidays are not skipped.
- [ ] **Returns, shipping, privacy and terms pages.** Still empty.
- [ ] **Contact details.** Still empty, so a customer with a payment problem can't reach anyone.
- [ ] **Order list.** Orders are in the Paystack dashboard and the shop's inbox. A small database, added in `handlePaidOrder`, would give Mayen a proper list with statuses.
- [ ] **Stock.** Nothing stops two people buying the last piece.

## Sources

- Paystack: [accepted documents](https://support.paystack.com/en/articles/2123970), [business types](https://support.paystack.com/hc/en-us/articles/360009972759), [international payments](https://support.paystack.com/en/articles/2130690), [Apple Pay](https://support.paystack.com/en/articles/2132418), [transaction API](https://paystack.com/docs/api/transaction/), [signing secrets](https://support.paystack.com/en/articles/11633026)
- Fees: [Launchpad](https://launchpad.ng/resources/best-payment-gateways-nigeria), [Onewave](https://www.onewavehq.com/tools/paystack-fee-calculator)
- PayPal: [TechCabal](https://techcabal.com/2026/01/27/paypal-returns-to-nigeria-after-two-decades-this-time-through-paga/), [Tribune](https://tribuneonlineng.com/key-facts-to-know-as-paypal-goes-live-in-nigeria/), [Flutterwave FAQ](https://flutterwave.com/tz/support/payment-methods/paypal-flutterwave-integration-faqs)
- Email: [Resend limits](https://resend.com/docs/knowledge-base/what-is-resend-pricing), [repeat-send protection](https://resend.com/docs/dashboard/emails/idempotency-keys)
- [Zelle](https://www.sofi.com/banking/zelle-faq/does-zelle-work-internationally/), [Stripe in Nigeria](https://docs.stripe.com/payments/countries/nigeria), [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)
