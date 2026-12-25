# DataGram Phase 4: Organic search, content and production readiness

Date: 25 December 2026  
Scope: public DataGram website only; admin excluded  
Deployment: not performed

## 1. Executive summary

Phase 4 adds a governed content-discovery layer to the existing commercial site. The work introduces a real Support Centre, a distinct Knowledge Centre, deterministic classification of all 120 indexed articles, contextual article-to-tool/service paths, explicit content-governance metadata, monthly measurement guidance and a production/rollback runbook.

The implementation preserves indexed article URLs and does not redirect or consolidate location pages. Search Console data was not supplied, so opportunity and overlap conclusions below are repository-based hypotheses, not measured search-demand, ranking or traffic claims.

Production deployment is not yet authorised. The code is build-ready, but email delivery, external account ownership/configuration, commercial facts and the production smoke test remain owner-controlled release gates.

## 2. Content inventory and classification

`client/data/content-inventory.ts` now classifies every entry in the generated blog index by primary topic, audience, search intent, commercial importance, recommended action, governance risk, overlap group and relevant conversion resources.

Inventory at completion:

- 120 indexed articles classified;
- topics: equipment 35, pricing 16, location 11, troubleshooting 11, maritime 9, enterprise 8, Wi-Fi 8, installation 7, power 7, residential 4 and setup 4;
- recommended actions: improve 64, retain 29 and review 27;
- 90 commercially important articles;
- 27 time-sensitive review candidates.

The classification is deliberately deterministic and testable rather than a manually duplicated spreadsheet. It is an editorial prioritisation aid, not keyword-volume evidence.

## 3. Organic-search opportunity assessment

No Google Search Console export, keyword-volume dataset or conversion report was available. The following are therefore hypotheses derived from the current route/content estate:

1. Pricing and total-cost content is commercially close to the Cost Planner and Quote Builder, but is also the highest factual-maintenance risk.
2. Troubleshooting/setup content can earn repeat discovery and now has a coherent Support Centre rather than a generic contact placeholder.
3. Equipment, Wi-Fi, power, enterprise and maritime articles can move readers into purpose-built planners and service pages without forcing a sales enquiry prematurely.
4. Location and installation routes may overlap at query level; this cannot be resolved responsibly without page/query Search Console evidence.
5. Existing article depth is substantial, so governance, internal linking and selective improvement are higher priority than indiscriminate publishing.

The monthly review template specifies how to replace these hypotheses with page/query impressions, clicks, CTR, average position and downstream non-PII interaction evidence.

## 4. Support Centre

`/support` is now an indexable, uniquely titled support hub with a single H1, canonical metadata, search and topic filters for setup, troubleshooting, Wi-Fi/networking and power problems. Results link to existing crawlable article URLs.

The page explicitly separates DataGram installation/network assistance from Starlink account, billing, subscription and warranty support. It also links to official Starlink support without implying that DataGram controls those systems.

## 5. Knowledge Centre

`/knowledge-centre` is a separate educational discovery hub for equipment, pricing, residential, enterprise, maritime, Wi-Fi, power and installation content. It provides crawlable article cards, topical filtering and routes to the tool hub and Support Centre.

The distinction is intentional: Support is problem-led; Knowledge is research and planning-led. Header, footer, app routing, sitemap generation, prerendering and performance URL coverage were updated accordingly.

## 6. Contextual conversion paths

Article pages now render visible, crawlable contextual resources selected from the article classification. Examples include:

- pricing to Internet Cost Planner and Quote Builder;
- equipment to Kit Selector and product comparison;
- Wi-Fi to Coverage Planner and whole-building Wi-Fi service;
- power to Runtime Calculator and backup-power service;
- maritime/enterprise/location/installation to the appropriate commercial service and planning path.

The article sidebar and relevant-professional-next-step CTA were aligned with this system. Analytics now distinguishes `article_to_tool`, `article_to_product` and `article_to_service` using non-PII context.

## 7. Selected high-value content improvement

The existing indexed URL `/blog/how-much-is-starlink-nigeria-price-naira-2026` was substantively revised without changing its slug. Its title and metadata now describe costs that readers must verify instead of presenting stale values as current truth. Hardware, subscription and installation costs are separated, uncertain exact figures were removed from the core article, first-party verification is made explicit, and the Cost Planner/Quote Builder journey is visible.

Governance metadata records that the page is time-sensitive, which sources were checked, the review deadline and the remaining verification requirements. The original publication date is preserved; `updated` reflects the substantive revision date.

This is a focused improvement, not a claim that all 120 articles have been fact-checked. Exact prices, plan terms, availability, specifications, authorisation and future-looking claims remain prioritised backlog items.

## 8. Location overlap decision

No indexed location URL was changed or redirected. `/locations/{city}` currently supplies service-area context, while `/starlink-installation-{place}` targets a more explicitly commercial installation intent. That distinction is plausible but unproven because query/page evidence is absent.

Before consolidation, DataGram should compare query overlap, clicks, backlinks, conversions and content uniqueness. Any approved merge must preserve useful content, use one single-hop 301, update internal links/canonicals/sitemap entries and monitor indexing. Approval is required before indexed URL changes.

## 9. Content governance and maintenance

Article types and the generated index now support optional governance fields for time sensitivity, technical sources, price verification date, next review date and verification requirements. `docs/content-maintenance.md` documents publishing rules, a monthly editorial cycle and the prioritised audit backlog.

Governance principles now encoded in the process:

- keep the original publication date;
- use `updated` only for a substantive factual or structural change;
- verify prices, VAT, availability and claims with the responsible owner/source;
- label measured evidence separately from hypotheses;
- preserve URLs unless evidence and approval justify consolidation;
- rerun technical validation after material content changes.

## 10. Internal linking, navigation and SEO

Header and footer discovery now expose Support, Knowledge, tools, the Nigeria guide, articles and FAQ without overloading the primary navigation. Article cards and contextual resources use normal links and therefore remain crawlable without analytics JavaScript.

The Knowledge Centre was added to the sitemap and prerender sources. The final generated sitemap contains 189 unique URLs, and final prerendering completed 189/189 public routes. Generated HTML checks found no missing internal targets and no invalid public-page H1 counts in the checked output.

External ownership/configuration remains deliberately separate: GA4, Search Console, Bing Webmaster Tools, review widget, business profile and CSP enforcement require approved production values and real-account validation.

## 11. Measurement framework

`docs/monthly-organic-review.md` defines the monthly scorecard:

- Search Console clicks, impressions, CTR and average position by page/query cluster;
- landing-page engagement and the new article-to-tool/product/service events;
- tool-to-quote and enquiry-channel starts, clearly labelled as intent signals;
- time-sensitive review compliance, broken-link checks and page-performance monitoring;
- month-on-month and year-on-year comparisons only where the data is complete and comparable.

Page views, clicks, WhatsApp opens, tool use and provider acceptance are not described as sales or delivered enquiries. Revenue/customer outcomes require an authorised CRM or confirmed-enquiry source.

## 12. Production readiness, email and rollback

`docs/production-readiness.md` records the exact server-side email variables: `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` and `SITE_URL`. It documents sender-domain DNS verification, safe production delivery testing, GA4/GSC/Bing configuration, CSP staging, pre-deployment checks, post-deployment smoke tests and rollback conditions.

Release gates still requiring owner/production access:

- configure and verify the DataGram-owned Resend sending domain and inbox;
- confirm catalogue prices, VAT, availability, coverage and sensitive business claims;
- add authorised GA4, Search Console, Bing and optional widget identifiers;
- validate CSP against real production journeys before enforcement;
- record the current production deployment as rollback target;
- run the documented production smoke and email-delivery tests.

No secrets were added and no deployment was performed.

## 13. Validation evidence and residual risks

Completed checks:

- automated tests: 38 passed across 12 files on the final content tree;
- production build: successful;
- prerender: 189/189 routes;
- first-load JavaScript: 174.9 KB gzip against a 250 KB budget;
- generated internal targets: zero missing;
- public H1 integrity: no failures;
- focused 375 × 812 mobile journeys: Support, Knowledge, revised price article and Quote Builder passed canonical/H1/overflow checks; hub search and article-to-tool/quote paths passed;
- focused Lighthouse CLS: 0 for the five checked routes;
- Lighthouse performance: price article 60, Nigeria guide 96, Power Runtime Calculator 90, Support 64 and Knowledge 96.

The successful 189-route production build was completed before the final additive long-range classification test and shared select type-only correction. The final standalone typecheck passed afterward. A repeat build was attempted, but the execution environment denied unrestricted execution because its usage allowance was exhausted and its sandbox blocked `tsx` from opening its local IPC socket. This is an environment limitation rather than a compile failure; the release checklist still requires a fresh production build before deployment.

The Support and price-article lab performance scores remain the main technical follow-up. Their observed cost is dominated by shared hydration/main-thread work rather than layout instability. These lab results are not field Core Web Vitals and should be rechecked on the deployed production origin before submitting any validation in Search Console.

Residual editorial risk is larger than route/build risk: the wider library still includes time-sensitive pricing, availability, technical and predictive content that requires the documented owner/source review. Search Console-driven prioritisation also remains pending because no export was supplied.

## 14. Files and handoff

Primary implementation areas:

- `client/data/content-inventory.ts`
- `client/pages/Support.tsx`
- `client/pages/KnowledgeCentre.tsx`
- `client/components/content/ContextualResources.tsx`
- `client/pages/BlogPost.tsx`
- `client/data/blog/articles/trending-a.ts`
- `docs/content-maintenance.md`
- `docs/monthly-organic-review.md`
- `docs/production-readiness.md`

Recommended next action: complete business-owner verification and production environment setup, then run the pre-deployment and smoke-test checklists. Deployment remains a separate authorised action.
