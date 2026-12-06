# Analytics events

GA4 property `555139588` (`G-BBKNV7LFHQ`) receives a page view per navigation
from `GoogleAnalytics` and the events below from `frontend/src/lib/analytics.ts`.
Routes in `GA_EXCLUDED_ROUTES` (`frontend/src/app/layout.tsx`) send neither.
No parameter ever carries a name, email or phone number.

| Event            | Fires when                                                                                                                                                          | Parameters                                                                                                                                                                          | Key event |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `generate_lead`  | A call-back request, package order, AI readiness check or podcast affiliate signup sends                                                                            | `lead_source` (`seo_call`, `package_order`, `ai_readiness_check`, `affiliate_signup`); `package`, `value` (the full price, not the half paid upfront), `currency` on package orders | Yes       |
| `contact_click`  | Any `tel:` or `mailto:` link is clicked                                                                                                                             | `method` (`phone`, `email`), `link_location` (`footer`, `page`)                                                                                                                     | Yes       |
| `select_plan`    | A plan is chosen on `/seo`, `/licensing`, or a package on a website page (`/website-development` and its Subiaco, WordPress and tradie variations) or `/automation` | `item_category` (`seo`, `licensing`, `website`, `automation`), `plan`                                                                                                               | No        |
| `begin_checkout` | An SEO signup, dealer signup or package order succeeds, before the Stripe payment page                                                                              | `currency`, `value`, `items`                                                                                                                                                        | No        |
| `purchase`       | The Stripe return page confirms payment                                                                                                                             | `currency`, `transaction_id` (`seo-<ref>`, `dealer-<id>`, `order-<ref>`), `value`, `items`                                                                                          | Yes       |

`purchase` takes its value from what `begin_checkout` stored in session
storage; a buyer who returns in another tab still records the purchase, without
a value. It is sent once per transaction per tab, and GA4 dedupes on
`transaction_id` as well.

Key events are marked in GA4 Admin → Data display → Key events. An event name
that has not been received yet can still be added there by name.
