# DataGram production readiness and rollback runbook

## Release blockers

- Email remains gated until Resend is configured and verified.
- Catalogue prices, VAT treatment, availability, service coverage and any authorisation/certification claims require business-owner confirmation.
- Analytics, Search Console, Bing and CSP require production validation; local implementation does not prove account ownership or data receipt.
- Project/customer materials require publication permission.

## Server-side email configuration

Set these only in the production host's encrypted server environment; never expose them with a `VITE_` prefix:

- `RESEND_API_KEY`: API key from the DataGram-owned Resend account.
- `ENQUIRY_TO_EMAIL`: inbox that receives quotation and enquiry messages.
- `ENQUIRY_FROM_EMAIL`: display name and sender on a domain verified in Resend, for example `DataGram Enquiries <enquiries@verified-datagram-domain>`.
- `SITE_URL`: `https://www.datagram.ng` for origin validation and message context.

In the DataGram-owned Resend account, add the sending domain and publish exactly the DNS records Resend displays. These normally include domain-authentication records; do not copy example tokens from documentation. Wait for provider verification, then configure the sender address. Confirm the recipient inbox and retention/access policy with the business owner.

Test in production with a non-sensitive enquiry: verify `/api/enquiries/config` reports availability, WhatsApp remains independent, the email endpoint returns provider acceptance, the recipient inbox receives the message, reply-to works, spam placement is checked and provider rejection still shows retryable feedback. A 202/provider acceptance is not proof of final delivery.

## External visibility configuration

- `VITE_GA_MEASUREMENT_ID`: DataGram-owned GA4 web-stream ID. Validate page views and the documented non-PII events in DebugView before treating them as usable.
- `VITE_GSC_VERIFICATION`: token copied from the DataGram Search Console property. Verify ownership and submit the canonical sitemap only after production smoke tests.
- `VITE_BING_SITE_VERIFICATION`: token from the DataGram Bing Webmaster Tools property.
- `VITE_ELFSIGHT_WIDGET_ID`: only if the existing approved reviews widget remains in use.
- Business profile: confirm the official name, address/service area, phone, hours, categories and website with the owner; do not infer or create a profile.
- CSP: collect report-only violations from real production journeys, identify every required first/third-party origin, remove obsolete allowances, then approve enforcement in a separate controlled release.

## Pre-deployment

1. Review the exact diff and confirm no admin, credentials, generated secrets or unrelated data are included.
2. Set approved environment values in the host and record who approved each commercial/external value.
3. Run `pnpm test`, `pnpm typecheck` and `pnpm run build`.
4. Confirm prerender count, one H1 per public page, canonical/metadata presence, sitemap uniqueness and zero broken generated internal targets.
5. Record the current production commit/deployment identifier and retain it as the rollback target.

## Production smoke test

1. Check homepage, Support Centre, Knowledge Centre, representative article, product, service, location, tool and Quote Builder on mobile and desktop.
2. Confirm response security headers, report-only CSP, robots and `https://www.datagram.ng/sitemap.xml`.
3. Verify article-to-tool/service events contain only slug, destination and coarse topic.
4. Exercise tool-to-quote transfer, quantity/remove/clear and stale-storage handling.
5. Test independent WhatsApp handoff; opening WhatsApp is not a confirmed enquiry.
6. If email is configured, run the delivery test above. If not, confirm the gate hides the form and shows the honest fallback.
7. Inspect GA4 DebugView, Search Console ownership/sitemap status and Bing verification without claiming results before they appear.
8. Re-run representative mobile Lighthouse/field monitoring and submit Search Console Core Web Vitals validation only after the deployed fix is stable.

## Rollback

Rollback if public routes fail, prerendered pages are empty, enquiry behavior is misleading, CSP blocks core journeys, analytics sends personal data, or material commercial claims are wrong.

1. Repoint/redeploy the recorded previous production deployment; do not delete the failed build first.
2. Restore the previous environment-variable set if configuration caused the failure. Revoke a compromised key rather than merely rolling back code.
3. Confirm homepage, sitemap, key indexed URLs, tools and enquiry channels on the rollback deployment.
4. Record the incident, affected interval and cause. Correct locally and repeat the full release checklist before redeployment.

No deployment is authorised by this document.

