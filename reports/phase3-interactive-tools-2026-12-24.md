# DataGram Phase 3 — Interactive Connectivity Tools and Quote Builder

**Implementation date:** 24 December 2026  
**Repository:** `CompanyWeb`  
**Deployment:** Not deployed. Local implementation and validation only.  
**Scope boundary:** Phase 3 only. No CMS, CRM, database, AI integration, payment system, mapping API, paid service, production configuration or admin change was introduced.

## 1. Implemented tools and routes

The Resources navigation now exposes a dedicated Tools Centre at `/tools`. Every tool is free, requires no registration, returns useful results without contact details and has a distinct indexable route:

| Tool | Route | Implemented outcome |
| --- | --- | --- |
| Solution Finder | `/tools/solution-finder` | Matches environment, user demand, existing connectivity, coverage, portability and power conditions to an appropriate product/service starting point. It can prioritise Wi-Fi or resilience instead of forcing Starlink. |
| Starlink Kit Selector | `/tools/starlink-kit-selector` | Selects among the three catalogue kits for fixed, portable, demanding and maritime use, with alternatives, limitations and separate subscription/install boundaries. |
| Wi-Fi Coverage Planner | `/tools/wifi-coverage-planner` | Produces an indicative access-point/mesh position count, architecture and transferable site brief from area, floors, zones, walls, devices, Ethernet and outdoor needs. |
| Point-to-Point Planner | `/tools/point-to-point-planner` | Produces a preliminary suitability status, equipment/survey scope and structured quote brief. Unknown line of sight remains unresolved; distance alone never establishes feasibility. |
| Internet Cost Planner | `/tools/internet-cost-planner` | Separates known equipment, indicative VAT, quotation-required services and customer-entered subscription costs over 3, 6 or 12 months. |
| Power Runtime Calculator | `/tools/power-runtime-calculator` | Calculates load, nominal and available energy, runtime and required nominal energy using catalogue kit consumption plus optional manual loads. |
| Quote Builder | `/tools/quote-builder` | Combines products, services and assessment summaries; supports quantity changes, removal, clearing, authoritative catalogue re-resolution and independent enquiries. |

Each route has a unique title, description, canonical, H1, crawler-visible introduction, limitations, practical questions, related tools and commercial next actions. All eight new public routes are included in the generated sitemap and prerender.

## 2. Existing components and data reused

- `products.ts`, product commercial profiles and `product-discovery.ts` remain the only catalogue foundation. The tools do not maintain a duplicate product catalogue.
- Product prices, compatibility links, equipment specifications, price-verification status, VAT notes, installation boundaries and direct-to-Starlink subscription rules come from the Phase 1/2 data model.
- `EnquiryPanel` remains the shared independent WhatsApp/email experience. It now accepts an optional structured initial brief and success callback without changing its security or availability gate.
- Product pages reuse the quote state through an Add to Quote action; current catalogue data is resolved again on quote review.
- Existing `Seo`, analytics, header/footer, service routes, UI primitives, lazy-route pattern, sitemap generator and prerender pipeline were extended rather than replaced.
- The admin system is unchanged.

## 3. Recommendation rules, calculations and limitations

All recommendation logic is deterministic and unit tested in `client/lib/tool-logic.ts`.

### Solution and kit selection

- Maritime requirements lead to a maritime assessment and Flat High Performance starting point, with current plan/motion eligibility explicitly unresolved.
- A coverage problem or more than 25 users prioritises designed Wi-Fi distribution alongside the selected internet source.
- Portable, low-power or lowest-equipment-cost inputs select Starlink Mini as the starting point.
- An existing internet connection can lead to network improvement or resilience instead of another Starlink terminal.
- Fixed-site requirements use the Standard kit as the normal starting point, subject to sky view, mounting and site assessment.
- No performance speed is promised and no unsupported plan/equipment combination is presented as confirmed.

### Wi-Fi and point-to-point planning

- Wi-Fi quantities use conservative area bands adjusted by wall construction, with minimums for floors, zones, device count and outdoor coverage. The result is an indicative position count, not an RF design.
- Point-to-point results explicitly distinguish clear, blocked and unknown line of sight. Unknown mounting or endpoint power also keeps feasibility unresolved. Distance affects the brief but never guarantees throughput or suitability.
- Both planners require professional site assessment for final quantities, placement, interference, cabling, grounding and environmental protection.

### Power calculations

- Nominal battery energy for Ah input: `voltage × ampere-hours`.
- Available energy for nominal Wh/Ah: `nominal energy × usable-capacity fraction × system efficiency`.
- Available energy for already-usable Wh: `usable energy × system efficiency`; depth of discharge is not applied again.
- Runtime: `available energy ÷ combined equipment and overhead load`.
- Required nominal energy: `combined load × desired hours ÷ usable-capacity fraction ÷ efficiency`.
- Catalogue load midpoints are used as representative planning values: Standard 88 W from 75–100 W, Mini 30 W from 20–40 W and Flat High Performance 130 W from 110–150 W. Users can add other loads and inverter overhead.
- Inputs are bounded and invalid zero/efficiency combinations do not produce a claimed result. Outputs remain preliminary, not certified electrical designs or guaranteed durations.

### Cost calculations

- Catalogue amounts are equipment-only known-cost inputs and require current business confirmation.
- DataGram items and customer-paid Starlink subscriptions remain separate.
- VAT is calculated once only for items flagged as VAT-exclusive. Subscription inputs are treated as customer-paid recurring amounts and are not included in DataGram VAT.
- Missing installation/service values stay labelled `Quotation required` and are excluded from totals rather than silently counted as zero.
- Results clearly identify partial estimates and missing verification dates.

## 4. Tool integration and Quote Builder

- Every recommendation that has a useful commercial next step can add products, a service scope or a structured planning summary to the Quote Builder.
- Quote state uses a versioned local-storage key and stores only selection IDs, quantity, source and non-sensitive planning summaries. It does not store names, email addresses, phone numbers or precise customer addresses.
- Invalid structures, zero/out-of-range quantities and malformed JSON are discarded safely. Storage failure is non-fatal and is disclosed to the user.
- Stored prices are never accepted. Product names and prices are resolved from the current catalogue whenever the basket is reviewed; removed/unknown records become quotation-only rather than retaining stale commercial values.
- Quantities can be changed from 1–99. Items can be removed individually or the whole brief cleared.
- The experience explicitly excludes checkout, payment, stock reservation, automatic ordering and commercial commitment.

## 5. SEO and commercial conversion opportunities

- The Tools Centre creates a crawlable internal hub for seven distinct planning intents: solution selection, Starlink hardware selection, Wi-Fi coverage, building-to-building links, internet cost, battery runtime and quotation preparation.
- Tool pages link to relevant products, commercial services and one another, creating natural routes from research intent to assessment or quotation.
- FAQ structured data is generated from visible page questions and answers.
- Canonicals contain no result/query state, so personalised outcomes do not create indexable duplicates.
- The search phrases represented by these pages are candidate opportunities based on the implemented topics, not verified Search Console demand. Search Console performance must be reviewed after an approved deployment.

## 6. Independent enquiries

- WhatsApp remains primary. The quote summary is placed into the existing reviewable pre-filled message, and the UI states that opening WhatsApp is not confirmed delivery and the customer must send it.
- Email remains a separate server-side submission. It receives the same structured brief only when the customer deliberately submits the email form and never opens WhatsApp.
- The existing availability check remains authoritative. With Resend unconfigured locally, the secure form is unavailable and the honest direct-email fallback is shown.
- The Phase 2 validation, honeypot, minimum completion time, duplicate suppression, rate limiting, provider feedback and non-PII analytics rules remain unchanged.

## 7. Analytics events

The non-PII event type now supports:

- `tool_landing_visit` with tool ID;
- `tool_start` and `tool_complete` with coarse tool/result properties;
- `recommendation_engagement` for future safe recommendation-link measurement;
- `quote_builder_addition` with item kind/reference/source;
- `quote_builder_completion` after successful email provider acceptance;
- existing `contextual_whatsapp_handoff` and `email_enquiry_provider_accepted` events.

No contact details, free-text enquiry contents, exact addresses, battery values or detailed site inputs are sent to analytics. Production measurement still depends on the existing analytics configuration being enabled and verified.

## 8. Validation and performance

Locally verified:

- `pnpm test`: **34/34 tests passed** across 11 files (Phase 2 baseline: 23).
- `pnpm typecheck`: **passed**.
- Production client/server build: **passed**.
- Sitemap generation: **188 URLs** (180 existing plus eight new public routes).
- Prerender: **188/188 routes passed**; the existing prerender integrity gate passed.
- First-load JavaScript: **174.8 KB gzip**, up 0.5 KB from Phase 2 and below the configured 250 KB budget.
- Focused headless mobile validation at 375 × 812 checked all eight new routes for one H1, metadata/canonical presence and horizontal overflow; it also exercised Solution Finder → Quote Builder transfer, the unavailable-email gate, power calculation and a representative existing article.
- Single-run Lighthouse mobile, simulated Slow 4G/4× CPU:
  - Tools Centre: performance 96, LCP 1.68 s, TBT 179 ms, CLS 0.000.
  - Power Runtime Calculator: performance 68, LCP 2.31 s, TBT 1,545 ms, CLS 0.000.
  - The three protected Phase 2 routes all retained CLS 0.000. Their single-run performance varied (52–77) under throttling, with the price article showing elevated TBT; this is recorded for future performance work and was not caused by a layout-shift regression.
- Focused results are stored under `perf/results/phase3-final` (ignored generated evidence), and the tools were added to the maintained performance URL list.

Automated tests cover recommendation branching, unsupported/unknown line of sight, Wi-Fi quantity logic, battery formulas and usable-Wh handling, VAT/subscription separation, incomplete prices, quote additions/quantity/removal, stale/invalid storage and route metadata. The existing enquiry-handler suite continues to cover availability and provider acceptance/rejection.

## 9. Outstanding technical and business information

- Configure and verify Resend sender-domain credentials, then run production inbox/spam and failure tests. Email correctly remains unavailable until then.
- Confirm every catalogue price, VAT treatment, availability and dated source. Existing records remain `business-confirmation-required` with no verification date.
- Confirm current Starlink subscription amounts, plan/hardware eligibility and maritime/motion terms. Customer-entered subscription values are planning inputs only.
- Supply verified consumption ranges for networking equipment, batteries, inverters and power products before expanding selectable power equipment beyond the documented Starlink kit loads.
- Supply approved installation, delivery, account-assistance and site-survey pricing if these should ever become known-cost items.
- Confirm project/customer publication permissions and approved outcomes carried from Phase 2.
- Verify analytics receipt, Search Console indexing/query evidence and consent requirements after deployment.
- Review report-only CSP observations in production before enforcement.
- The power tool's throttled TBT indicates that the site's shared JavaScript/hydration cost remains a useful Phase 4 performance target; no broad architecture rewrite was undertaken in this phase.

## 10. Files changed

- Tool catalogue/routing: `client/data/tools.ts`, `client/App.tsx`, `client/pages/ToolsCentre.tsx`, `client/pages/tools/ToolPages.tsx`.
- Shared tool UI: `client/components/tools/ToolLayout.tsx`, `client/components/tools/AddToQuoteButton.tsx`.
- Deterministic logic/state: `client/lib/tool-logic.ts`, `client/lib/quote.ts`, `client/hooks/useQuote.ts`.
- Integration: `client/pages/ProductDetail.tsx`, `client/components/enquiry/EnquiryPanel.tsx`, `client/components/site/Header.tsx`, `client/components/site/Footer.tsx`, `client/lib/analytics.ts`.
- SEO/performance: `scripts/generate-sitemap.ts`, `public/sitemap.xml`, `perf/urls.json`.
- Tests: `client/lib/tool-logic.test.ts`, `client/lib/quote.test.ts`, `client/data/tools.test.ts`.
- Report: `reports/phase3-interactive-tools-2026-12-24.md`.

No dependency was added.

## 11. Phase 4 integration points

- The central `tools` registry can supply future resource navigation, guide links and reporting without route duplication.
- Deterministic functions are independent of UI and can be expanded when verified product, power or service inputs become available.
- Versioned quote records deliberately contain stable catalogue/service references, allowing a later server-side quotation workflow to revalidate them without accepting browser prices.
- Structured recommendation summaries can feed future case-study/content journeys, provided analytics remains coarse and non-PII.
- The updated performance URL list provides stable tool routes for Phase 4 performance regression work.

Phase 4 has not begun.

## 12. Deployment status

**Not deployed.** No production environment variable, provider account, DNS record, analytics property, Search Console property, CSP mode, customer data, order, payment or live site was changed. Deployment and production verification require explicit approval.
