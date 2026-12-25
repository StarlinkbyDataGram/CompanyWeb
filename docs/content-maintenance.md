# DataGram content maintenance

## Publishing metadata

Every long-form article must keep its original `date`. Set `updated` only after a substantive factual or structural change, never because a build or review ran. Use the optional `governance` object for time-sensitive pages:

- `timeSensitive`: prices, plan terms, availability, regulations or current announcements;
- `technicalSources`: authoritative or first-party references and the date actually checked;
- `pricingVerifiedOn`: only when DataGram has verified the commercial amount and treatment;
- `reviewBy`: the next editorial review date;
- `verificationRequirements`: facts still requiring owner or supplier confirmation.

The content inventory in `client/data/content-inventory.ts` classifies every indexed article by topic, audience, intent, commercial importance, governance risk and conversion resources. Update its deterministic rules when a genuinely new topic is introduced; do not add a second spreadsheet-like source of truth.

## Monthly editorial cycle

1. Export Google Search Console page/query performance for the previous complete month and compare the same period year-on-year where available.
2. Separate measured opportunities from hypotheses. Record impressions, clicks, CTR and average position only from the export.
3. Review time-sensitive articles first: equipment/subscription prices, availability, specifications, performance claims, service coverage, regulatory claims and announcements.
4. Confirm DataGram catalogue values, VAT treatment, availability and verification dates with the responsible business owner before publishing changes.
5. Improve a small number of pages with a documented reader need. Preserve the original URL unless consolidation has evidence and approval.
6. Check the article's contextual tool/service paths, related reading, heading hierarchy, visible claims, canonical and structured data.
7. Run tests, typecheck, production build/prerender, generated-link checks and representative mobile checks.
8. After deployment, annotate the release date and review Search Console indexing/Core Web Vitals plus analytics event receipt.

## Prioritised backlog

1. Verify all DataGram catalogue prices, VAT presentation, availability and dated sources.
2. Review all articles containing exact Starlink subscription amounts, plan names, availability or supplier-policy claims against first-party sources.
3. Review speed/performance statements and remove language that implies guarantees.
4. Confirm service-area, authorisation, certification, warranty and repair claims with written evidence.
5. Resolve future-dated/predictive articles: keep clearly labelled analysis, substantively update, or remove from indexing after approval.
6. Use Search Console evidence to evaluate overlapping price articles and location-route pairs before any merge or redirect.
7. Add approved project evidence only after publication permission and outcomes are documented.

## Location-route decision

No location URL is redirected in Phase 4. The `/locations/{city}` pages describe service-area context; `/starlink-installation-{place}` landing pages target installation intent and contain more commercial detail. Their distinction is plausible, but Search Console query/page evidence is unavailable. Before consolidation, compare query overlap, clicks, backlinks, conversions and content uniqueness. If evidence supports a merge, choose one destination, preserve the useful content, implement a single-hop 301, update all internal links/canonicals/sitemap entries and monitor indexing. Obtain approval before changing indexed URLs.

