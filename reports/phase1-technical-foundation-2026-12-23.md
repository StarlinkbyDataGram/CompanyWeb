# DataGram Phase 1 — Technical Foundation, SEO and Performance

**Implementation date:** 23 December 2026  
**Repository:** `CompanyWeb`  
**Deployment:** Not deployed. Local implementation and validation only.  
**Scope boundary:** Phase 1 only; no calculator, comparison tool, CMS migration, database migration or production account change.

## 1. Existing functionality and gap inventory

| Area | Existing and working | Incomplete | Missing / deferred |
| --- | --- | --- | --- |
| Products | Eight typed catalogue products, detail pages, images, specifications, package contents, quote/contact links | Existing public prices had no verification date, VAT treatment or availability status; browser-local admin overrides remain | Durable catalogue administration |
| Services | Nine installation/networking service pages plus industry landing pages | Subscription, enterprise-speed and roaming wording overstated DataGram's commercial role | — |
| Blog and guides | 120 published articles, blog search, Nigeria guide, related links, article schema, prerendered HTML | Large content set needs an ongoing factual review schedule | — |
| Locations | Location hub, four location detail pages and regional landing pages | Some location intent is represented by both `/locations/...` and `/starlink-installation-...`; no URL was removed in Phase 1 | Canonical consolidation decision, if business/SEO evidence later supports it |
| Interactive tools | FAQ search, blog search, chatbot and installation galleries | Chatbot is a local rules-based helper, not a live support channel | Product comparison and calculators |
| Enquiries | Contact form prepares a WhatsApp message; telephone, email and WhatsApp links are widely available | A form action is contact intent, not a stored or delivered enquiry; newsletter form was non-functional and was removed | Durable lead API/email delivery and confirmed enquiry-success signal |
| SEO | Per-route titles, descriptions, canonicals, robots, sitemap, JSON-LD, prerendering, `robots.txt`, image pipeline | Sitemap guide/FAQ source paths were stale; product schema fabricated `InStock`; default social image used AVIF | External search-account verification cannot be completed from the repo |
| Analytics | Optional GA4 loader and optional GSC token | GA was configured twice, had no SPA page-view handling and no shared conversion taxonomy | Production GA ID/consent decision and external conversion configuration |
| Shared data | Typed products/services and central site identity | No consistent price verification, VAT, installation/subscription separation or availability model | Persistent commercial back office |

## 2. Confirmed issues and root causes

### Mobile CLS

The current Lighthouse baseline reproduced **CLS 0.813623** on all three controlled representative routes:

- `/blog/how-much-is-starlink-nigeria-price-naira-2026`
- `/guide/starlink-nigeria`
- `/blog/troubleshoot-starlink-red-light-router-nigeria`

Lighthouse identified `body > div#root > section.mx-4` (the 1,562 px-tall footer/newsletter) as the 0.813623 shifted element on each route. The root cause was shared lazy-route hydration: the route area could temporarily collapse while its JavaScript chunk loaded, allowing the already-rendered footer to move through the mobile viewport. The homepage did not reproduce it because the homepage route is synchronously imported.

Secondary findings were a late Inter 400 font swap and a small guide media/font cluster. The regular font was not preloaded, while weights 600 and 700 were.

### SEO, commercial and measurement issues

- Sitemap last-modified discovery referenced non-existent `Faq.tsx`, `Guide.tsx` and `data/guide.ts` paths.
- The product schema asserted `InStock` without verified inventory.
- The default Open Graph image was AVIF, which is less interoperable with social preview fetchers than JPEG.
- The manifest link contained a malformed `hr ef` attribute.
- A public footer link exposed `/admin/login` across all prerendered pages despite `/admin/` being excluded from indexing.
- A newsletter form had no submit handler.
- The quote form reported a successful send even though it only opened WhatsApp.
- GA bootstrap executed configuration twice and did not explicitly measure SPA route changes.
- Public commercial copy included unverified “authorised dealer”, “certified”, 24/7 support, subscription resale, fixed coverage and enterprise speed implications.

## 3. Corrections implemented

- Reserved at least one mobile viewport of route-shell height during lazy hydration so the footer remains below the viewport.
- Preloaded Inter 400 alongside the existing 600 and 700 weights.
- Replaced the non-functional newsletter form with a working link to the existing guides.
- Removed the public admin link from the footer without changing the admin URL.
- Corrected sitemap source paths and retained the 180 existing canonical public URLs.
- Fixed the web manifest link.
- Switched the default social preview to an absolute JPEG and added Open Graph secure URL/type metadata.
- Removed unverified `InStock` product structured data. Offers are emitted only when a catalogue price is explicitly marked verified.
- Aligned LocalBusiness opening-hours schema with the published Mon–Sat, 08:00–18:00 contact hours.
- Corrected key public wording for VAT, subscriptions, account/plan assistance, maritime options, installation pricing and variable performance.
- Removed or softened unverified authorised-dealer, certification, 24/7 support and all-36-state claims in primary shared conversion surfaces.
- Reworded the contact flow so it says that WhatsApp must be used to complete the enquiry; it no longer reports an email/lead success.
- Fixed three existing TypeScript errors in the blog-index/search type guards and Vite plugin list encountered by the Phase 1 type-check.
- Corrected the performance harness so `pnpm perf -- <label>` retains the supplied result label.
- Bounded Puppeteer shutdown and preserved the original SPA fallback during focused prerender retries, preventing a successful static build from hanging or replacing the fallback with a rendered homepage.

## 4. CLS measurements and conditions

Lighthouse 13.5.0 mobile, default simulated Slow 4G, 4× CPU slowdown, local production build, one controlled run per route. One run is sufficient to confirm removal of the deterministic 0.813623 shared shift; it is not a substitute for field data.

| Route | Before CLS | After CLS | After LCP | After TBT |
| --- | ---: | ---: | ---: | ---: |
| Price article | 0.813623 | **0.000** | 3,229 ms | 1,147 ms |
| Nigeria guide | 0.813623 | **0.000** | 2,123 ms | 288 ms |
| Router troubleshooting | 0.813623 | **0.000** | 2,557 ms | 188 ms |

All three controlled routes are below the Phase 1 CLS target of 0.10. The other named affected articles share the corrected `AppContent` route shell and were successfully prerendered. Google Search Console validation has **not** been claimed; field validation requires deployment and sufficient Chrome user data.

## 5. SEO, social and analytics improvements

- Verified rendered titles, descriptions, H1s, canonicals, `index, follow`, absolute social images and JSON-LD on representative commercial and educational pages.
- Verified 180 sitemap URLs: 180 unique, all HTTPS, no admin or API URLs.
- Preserved every existing public route.
- Confirmed `robots.txt` allows public pages, blocks `/admin/` and `/api/`, and advertises the HTTPS sitemap.
- Added optional Bing verification configuration without inventing a token.
- GA now initializes once with automatic page views disabled, then records one explicit SPA `page_view` per route.
- Added non-PII event names for `contact_click`, `product_enquiry`, `quote_request`, `enquiry_submission_success`, `site_survey_request`, `tool_start`, `tool_complete` and `product_comparison`.
- Telephone, email and WhatsApp clicks are classified globally. Product contact links include product ID and placement only.
- The WhatsApp quote form records `quote_request` and `contact_click`; it deliberately does **not** record `enquiry_submission_success` because no delivered lead is confirmed.

## 6. Shared commercial data foundation

Every catalogue product now receives a shared commercial profile supporting:

- product category and recommended use cases;
- compatible accessories;
- equipment-only display price and NGN currency;
- VAT treatment note;
- price verification date/status and source reference fields;
- availability confirmation status;
- separate installation scope/pricing;
- explicit third-party Starlink subscription billing.

Existing catalogue prices remain visible to preserve current functionality, but are marked `business-confirmation-required`, have no invented verification date and display a confirmation notice. Availability is also confirmation-required.

## 7. Outstanding business information and external configuration

Owner/business confirmation is still required for:

- each equipment price, its VAT-inclusive/exclusive display treatment, source and verification date;
- current stock/availability;
- exact installation and account/plan assistance pricing;
- legal business name, street address and published contact hours used in schema;
- any claim of Starlink authorisation, installer certification or guaranteed coverage;
- supported field-service locations and delivery limits;
- support/monitoring service levels;
- official social accounts beyond the existing Instagram URL.

External actions still required:

- verify which of the two existing Google verification tokens should remain and confirm Search Console ownership;
- provide `VITE_BING_SITE_VERIFICATION` only from the DataGram Bing account;
- provide/confirm the production GA4 measurement ID and consent/privacy decision;
- configure GA4 conversions only after reviewing event receipt in DebugView;
- request Google Search Console validation only after a production deployment is verified.

## 8. Files changed and validation

Major implementation groups:

- Shared layout/performance: `client/App.tsx`, `index.html`, `perf/run.mjs`, `perf/urls.json`.
- SEO/social/sitemap: `client/components/Seo.tsx`, `client/lib/site.ts`, `scripts/generate-sitemap.ts`, `public/sitemap.xml`, footer/navigation components.
- Commercial accuracy/data: `client/data/commercial.ts`, `client/data/products.ts`, `client/data/services.ts`, product pages/cards, Terms, key shared marketing surfaces.
- Analytics/enquiry: `client/lib/analytics.ts`, `client/components/Analytics.tsx`, `client/pages/Contact.tsx`, product contact links, `.env.example`.
- Tests: `client/data/commercial.test.ts`, `client/lib/analytics.test.ts`.

Validation completed:

- `pnpm test`: **15/15 tests passed**.
- `pnpm typecheck`: **passed**.
- Production build: **passed**.
- Prerender: **180/180 routes passed**.
- Prerender SEO check: **passed** on seven representative routes.
- JavaScript guard: **179.9 KB gzip**, under the 250 KB configured budget.
- Image budget: **passed**.
- Sitemap integrity: **180 unique HTTPS URLs; zero admin/API entries**.
- Generated-site link integrity: **182 HTML files checked; zero missing internal page targets**.
- Representative product HTML contains no fabricated `InStock` value.
- Controlled mobile CLS: **0.000** on all three measured routes.

## 9. Remaining risks and Phase 2 dependencies

- The contact form still depends on the user completing the prepared WhatsApp message. A durable lead endpoint is a later authorised implementation decision.
- The current admin system uses in-memory sessions and JSON-file writes, which are not durable on serverless hosting.
- Existing browser-local product overrides can diverge from the built catalogue.
- The catalogue needs owner-supplied verification dates and availability before price offers should be emitted in structured data.
- Two families of location URLs remain intentionally preserved; consolidation requires search and business evidence plus redirects.
- The long blog archive contains time-sensitive claims and needs a scheduled editorial review process.
- The controlled price-article LCP was 3.229 s in a single local run; CLS was the Phase 1 acceptance target, but LCP remains an optimisation candidate.
- Local Lighthouse results do not predict Search Console field validation.

## 10. Deployment status

**Not deployed.** No production, DNS, Search Console, Bing, analytics-account or business-profile changes were made. Production deployment and subsequent field verification require explicit approval.
