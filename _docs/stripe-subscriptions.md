# Stripe payments

Checkout, webhooks, records, refunds and discount codes are
[`freetheplatform.payments`](../../freetheplatform/_docs/apps/payments.md)'s, and the terms evidence is
[`freetheplatform.agreements`](../../freetheplatform/_docs/apps/agreements.md)'s. This is what is ours: who may buy, at what
price, under which terms, and what paying gives them.

## No GST

**The business taking these payments is not registered for GST**, and is under the $75,000 turnover that would require it.
It must not charge GST or show any part of a price as GST, so:

- Nothing a customer can see mentions GST: pages, checkout, agreements, invoices, emails. A price is the total payable.
- Every flow states `tax_mode="none"`, and Stripe Tax stays off.
- A customer being registered changes nothing: GST is charged by a registered supplier. A dealer told a price includes GST
  would claim a credit they can't support.

About 32 dealers at $199 a month reach the threshold. Registering is a deliberate, dated change, and the first decision is
how prices are quoted:

| Quoted as        | Dealer pays now | Dealer pays once registered     | We keep                |
| ---------------- | --------------- | ------------------------------- | ---------------------- |
| `$199` inclusive | $199            | $199                            | $180.91, about 9% less |
| `$199 + GST`     | $199            | $218.90, and claims back $19.90 | $199                   |

Dealers are registered and reclaim it, so ex-GST is recommended, but it isn't decided.

## The four flows

Named in `payments/flows.py`; what being paid means is in `payments/fulfilment.py`. Prices are staff-edited in the
dashboard's site settings and sent to Stripe with each new checkout.

| Flow                  | Sold as                                                  | On payment                                         |
| --------------------- | -------------------------------------------------------- | -------------------------------------------------- |
| `dealer.subscription` | Monthly; a dealer keeps the price they accepted          | Dealer active, profile made                        |
| `seo.oneoff`          | One audit, paid once: `essentials`, `plus` or `complete` | Login made, affiliate commission recorded          |
| `seo.subscription`    | Not sold since 24 October 2026                           | Still renews, fails and cancels for earlier buyers |
| `package.order`       | Half of a website, or all of discovery                   | Order marked paid; staff and customer told         |

- **To end an old SEO subscription**, cancel it in the Stripe dashboard; the webhook updates the subscriber. Once none is
  left in Stripe, the subscription callbacks in `payments/fulfilment.py` can go.
- **A refund never changes access or an order**; it is logged for a person to decide. An SEO refund also voids the
  affiliate's unpaid commission ([affiliate-program.md](affiliate-program.md)).

## Accepting the terms

Checkout charges only what was agreed to. If the price, the split or the terms changed since, it answers
`409 offer_changed` and the page sends the customer back to agree again.

- **Dealers** tick the terms on the payment page, and that opens checkout.
- **SEO and package customers** tick them on the form, before payment. Checkout records nothing: it looks for that
  acceptance, with the same document version, price and sentence.

## An SEO account opens on payment

- **No payment, no account.** The signup form saves a `SeoSubscriber` with no login and a random `checkout_reference`, which
  finds it at `/seo/payment?ref=…`, the status endpoint and checkout. Signing up twice leaves two rows; unpaid ones are the
  abandoned checkouts to follow up.
- **One paid account per email.** Signup and checkout refuse an email that already has a real account and send the person
  to sign in (`seo/utils/existing_account.py`). That reveals whether an address has an account, which is accepted.
- **The first payment event makes the login** and emails a verification code; later events change nothing
  (`activate_paid_subscriber`). The rest is the shared standard,
  [accounts opened by an emailed code](../../freetheplatform/_docs/apps/auth.md#accounts-opened-by-an-emailed-code).
- **If the email gained an account between checkout and payment**, no login is made: the signup stays pending with a note,
  and staff are emailed once to refund or merge by hand.
- **Reporting starts** when the Search Console step is confirmed, by the service-account check or by staff
  (`seo/utils/setup.py`).

## Package orders

The form makes a `PackageOrder` (`core/models/package_order.py`), paid at `/order/payment?ref=…`; no account is opened. The
split is set by the [Web Development Terms](../frontend/content/legal/web-development-terms.md). A website's second half is
invoiced from the order's dashboard page ([invoicing.md](invoicing.md)).

## Webhook

Register `https://api.freethedesk.com.au/api/payments/webhook/` (`www` also works: the Worker passes `/api/*` on). **Never the
bare domain:** it answers 308, and Stripe counts a redirect as a failed delivery. The events and API version to choose are in
the package's [Going live](../../freetheplatform/_docs/apps/payments.md#going-live).

The frontend's `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` must come from the same Stripe account as `STRIPE_SECRET_KEY`. Locally,
forward events with the Stripe CLI to `http://127.0.0.1:8000/api/payments/webhook/` and use the signing secret it prints.
