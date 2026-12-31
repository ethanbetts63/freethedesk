# Notifications

Sending, records, resends and Mailgun events are
[`freetheplatform.messaging`](../../freetheplatform/_docs/apps/messaging.md)'s. Recipients, wording and the events that
send are ours, in each app's `utils/notifications.py`; staff mail goes to `ADMIN_EMAIL`.

- **A new enquiry emails staff and never texts** (decided 2026-10-14: most enquiries are spam). It is saved before the
  email is tried, so a failed send loses nothing.
- **Ignore** on an enquiry takes it out of the New filter without a reply; it stays on record.
- **A package order tells staff twice:** an email when it is placed, before payment, so an abandoned checkout can be
  chased, then an email and an SMS once Stripe confirms the payment, when the customer gets a receipt.
- **SMS is off in production:** `config/deploy.yml` sets no `TWILIO_*`, so each SMS is recorded as failed. To turn it on,
  add the settings listed there.
- **There is no on/off switch.** Without provider credentials, as in local development, a send fails and its row names the
  missing setting. With real ones in `.env`, it really sends.
