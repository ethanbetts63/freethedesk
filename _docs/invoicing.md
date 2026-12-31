# Invoicing

Drafts, numbering, issuing, voiding, the PDF and the API are
[`freetheplatform.invoicing`](../../freetheplatform/_docs/apps/invoicing.md)'s. This is what is ours.

- **No GST anywhere** ([why](stripe-subscriptions.md#no-gst)): `FTP_INVOICING["TAX_REGISTERED"]` is `False`, and the
  dashboard's editor has no tax controls. Registering means turning the setting on and adding the controls back.
- **Seller and bank details** are staff-edited at `/dashboard/admin/settings/invoicing` (`InvoiceSettings`), kept apart
  from `SiteSettings`, which the public prices endpoint serves. They start blank, and an invoice prints
  "How to pay" only once bank details or a payment note are filled in.
- **The logo** is `frontend/public/logo-mark.png`, one of the few frontend files the API's image carries
  (`.dockerignore`): move it and invoices lose it.
- **Starting an invoice:** from an enquiry, dealer, SEO customer or package order (`core/invoicing.py`). An order fills in
  its unpaid balance, a website's second half; discovery is paid in full, so it fills in no lines.
