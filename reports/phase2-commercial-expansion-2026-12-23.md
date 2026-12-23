# DataGram Phase 2 — Commercial Expansion, Product Discovery and Customer Conversion

**Implementation date:** 23 December 2026  
**Repository:** `CompanyWeb`  
**Deployment:** Not deployed. Local implementation and validation only.  
**Scope boundary:** Phase 2 only. No CMS, CRM, database migration, WhatsApp Business API, provider purchase, production account change or Phase 3 tool was introduced.

## 1. Existing functionality reused

- Preserved all 180 indexed public routes, the Phase 1 commercial rules, typed product/service data, SEO component, prerender pipeline, analytics loader, location pages and project library.
- Reused the existing Express/Vercel API instead of introducing new infrastructure.
- Left the admin, authentication and content-management implementation unchanged.
- Reused approved project records and images from `our-work-projects.ts`; no project, result, customer or testimonial was fabricated.

## 2. Independent WhatsApp and email enquiries

`EnquiryPanel` is reusable on product, service, location, contact and industry-installation pages.

- WhatsApp is the primary action and remains available without form completion. Contextual handoffs include the relevant product/service/location, customer-supplied requirements and source path, encoded through the verified number in `client/lib/site.ts`.
- The UI states that the customer must review and send the prepared WhatsApp message. Opening WhatsApp is not treated as delivery or a confirmed enquiry, and it never triggers email.
- Email is an independent server-side POST to `/api/enquiries/email`. It never opens WhatsApp and preserves entered values on provider or validation failure.
- Server validation uses a shared Zod schema, a hidden honeypot, minimum form-fill time, 16 KB request limit, per-IP rate limiting, five-minute duplicate suppression and generated `DG-YYYYMMDD-XXXXX` references.
- A `202 Accepted` response means the provider accepted the request; the copy explicitly does not claim final delivery.
- Analytics distinguish direct contact clicks, contextual WhatsApp handoffs, email provider acceptance, email failure and confirmed form submission. Customer contact details and message text are never sent to analytics.

## 3. Email provider configuration and readiness

The implementation uses Resend's HTTPS API without a new runtime dependency. Required server-only values are documented in `.env.example`:

- `RESEND_API_KEY`
- `ENQUIRY_TO_EMAIL`
- `ENQUIRY_FROM_EMAIL` using a sender on a domain verified in the DataGram Resend account
- `SITE_URL`

No credentials are present locally. `/api/enquiries/config` therefore returns `emailAvailable: false`, the secure form is hidden, and visitors see a direct `mailto:` fallback rather than a misleading form. Local tests mock both provider acceptance and provider rejection. Real delivery requires DataGram to verify its sender domain, add credentials and perform a production inbox test. No service was purchased or activated.

## 4. Navigation and homepage

- Replaced the crowded primary menu with accessible desktop/mobile groups: Solutions, Products, Installations, Resources, About and Get a Quote.
- Preserved crawlable links to existing services, products, locations, guide, blog, FAQ, support, gallery and project evidence.
- Centralised header contact values and prioritised WhatsApp visually.
- Tightened the homepage path from customer need to residential, enterprise, maritime, WiFi/networking and power solutions, then assessment/evidence/resources. Removed remaining nationwide/certification-style implications from modified primary copy.

## 5. Product and commercial service improvements

- Product pages now add suitability, limitations, package contents, commercial boundaries, related services, customer FAQs, compatible setup recommendations, alternatives and contextual enquiries.
- Added reusable product comparison and recommendation components. Comparisons focus on decision factors and show `Confirm for this model` instead of inventing missing specifications.
- Added explicit compatibility mappings only where supported by the existing catalogue. All other compatibility arrays remain empty.
- Removed hard speed/latency claims from the three kit product records and retained the Phase 1 rule that unverified catalogue prices are equipment-only, VAT applies, stock/current pricing require confirmation, installation/account assistance are separate, and subscriptions are paid directly to Starlink.
- Improved whole-building WiFi, point-to-point networking, enterprise/multi-site connectivity and power resilience with distinct target customers, assessment factors, limitations, related links, project evidence and enquiries.
- Reframed WISP work as a preliminary technical feasibility assessment subject to independent provider-term and regulatory confirmation.
- Existing industry landing pages now use contextual enquiry panels, assessment-based quotation labels and site-dependent performance wording in shared UI.

## 6. Commercial search intent and conversion paths

Distinct metadata and intent profiles were added for:

- whole-building WiFi design and installation;
- point-to-point wireless networking between buildings;
- enterprise and multi-site connectivity planning;
- backup power planning for Starlink and network equipment.

Products link to related professional services and compatible or alternative equipment. Services link to products, established articles, confirmed locations and project evidence. Location pages distinguish equipment delivery, field installation, remote assistance and site-survey arrangements before presenting contextual enquiry choices. Existing overlapping location URL families were preserved for Phase 4 consolidation analysis.

## 7. Project evidence

- Added a reusable `ProjectEvidence` component which selects relevant existing project records for service pages and links to the full project library.
- Extended the project type with optional publication status, permission status, customer requirements, challenges, solution, equipment and verified-outcome fields for maintainable future case studies.
- Existing records pre-date these governance fields. Business owners must confirm publication permission, customer naming and outcome evidence before expanding or reclassifying them. Empty or unapproved case studies are not displayed.

## 8. Public security improvements

- Added `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, strict-origin referrer policy and a restrictive permissions policy to Express and Vercel page responses.
- Added a report-only CSP compatible with current analytics, imagery and Elfsight integrations. It should be reviewed in production reports before enforcement.
- Restricted enquiry CORS reflection to configured DataGram/localhost origins; an unapproved origin receives no `Access-Control-Allow-Origin` header.
- Disabled the Express technology header, bounded JSON bodies and added enquiry validation, spam, duplicate and rate-limit controls.
- Fixed the Express 5 production fallback route (`/{*splat}`), which was discovered while exercising the built server.
- Admin-related risks remain documented in the Phase 1 report and were not modified.

## 9. Outstanding business and external configuration

- Verify Resend sender domain, provide the three email environment values and run production acceptance plus inbox/spam-folder tests.
- Decide an enquiry retention/deletion policy and confirm the privacy copy with DataGram's responsible owner.
- Confirm every catalogue price, VAT display treatment, verification date and availability status.
- Confirm project/customer publication permissions and supply documented, approved outcomes for full case studies.
- Confirm exact delivery boundaries, travel charges, field-service locations, assessment fees and support levels.
- Review legacy article and industry-page commercial claims during the planned Phase 4 content ecosystem work; no broad article rewrite was undertaken here.
- Review CSP reports, analytics receipt and consent requirements after an approved deployment.

## 10. Validation and files changed

Locally verified:

- `pnpm test`: **23/23 tests passed** across eight files (Phase 1 baseline was 15).
- `pnpm typecheck`: **passed**.
- Production client/server build: **passed**.
- Prerender: **180/180 existing routes passed**; no routes were added or removed.
- Generated HTML: **182 files checked; zero missing internal page targets**.
- Representative SEO checks: **passed**; commercial hubs have distinct titles, canonicals and H1s.
- First-load JavaScript: **174.3 KB gzip**, below the 250 KB budget and below Phase 1's 179.9 KB.
- Controlled Lighthouse mobile CLS: **0.000** on the price article, Nigeria guide and router troubleshooting article.
- Desktop navigation groups, mobile navigation expansion, direct/contextual WhatsApp presence and unavailable-email fallback were exercised with a local headless browser.
- Local API checks confirmed secure headers, email unavailable gating, safe `503` fallback and denial of cross-origin access to an unapproved origin.
- Email provider acceptance and rejection behavior was verified with mocked provider responses; real delivery was not claimed.

Major implementation areas:

- Enquiries: `shared/enquiry.ts`, `server/routes/enquiries.ts`, `client/components/enquiry/EnquiryPanel.tsx`, `client/lib/enquiry.ts` and tests.
- Discovery: `client/data/product-discovery.ts`, product comparison/recommendation components and product pages.
- Commercial hubs: `client/data/service-commercial.ts`, service detail/data, industry landing shared UI and location pages.
- Evidence/navigation/security: `ProjectEvidence.tsx`, project schema, `Header.tsx`, `server/index.ts`, `server/node-build.ts`, `vercel.json` and privacy copy.

## 11. Phase 3 integration points

- `EnquiryPanel` accepts typed context and can be embedded by the future kit selector and quote builder.
- `ProductComparisonTable`, `ProductRecommendations` and `product-discovery.ts` provide reusable decision data without coupling to a specific tool UI.
- Product commercial profiles continue to supply category, use cases, compatibility, verification and charging boundaries.
- The power-resilience service includes a non-interactive `data-phase3-tool="power-runtime-estimator"` integration point; no Phase 3 estimator or non-functional button was created.
- Analytics already includes `tool_start`, `tool_complete` and `product_comparison` event names for later tools without customer PII.

## 12. Deployment status

**Not deployed.** No production environment variables, email provider account, DNS, analytics account, Search Console property, CSP enforcement or customer-facing service was changed. Production deployment and verification require explicit approval.
