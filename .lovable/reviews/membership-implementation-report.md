# Membership, FAQ, and knowledge resource — review report

## Updated

- **FAQ:** 45 complete answers in the requested 11 categories, search across questions and answers, desktop category navigation, mobile category selector, accessible native accordions, clickable contact details, and relevant registration calls to action.
- **Membership and homepage:** Shared approved price/benefit source, conditional benefit descriptions, athlete annual-billing equivalent, separate Academy Charter membership guidance, and insurance disclaimers. Membership page, homepage membership cards/FAQ/benefits, About, Contact, and Events copy updated.
- **Terminology:** Sport Jiu-Jitsu and Grappling used in Team USA copy, petition labels, admin petition display/CSV, marketing/compose templates, the retained fundraising section, metadata, and eight reviewed event presentations. External URLs and original database values remain unchanged.
- **Pricing:** Youth Athlete $66/year; Adult Athlete $66/year; Grappling Leader $66/year; Academy Charter $115/year; Event Sanction $115/event. The previous numeric prices in the audited pages already matched; they are now centralized. Athlete pricing explains $5.50/month equivalent, billed annually at $66, with no monthly installments.
- **Insurance:** Supplied 2025–26 reference period, secondary accident limits, $300 deductible, eligible members/activities, practice/travel conditions, 90/730-day expense windows, exclusions, liability limits, claims contacts, Certificate of Insurance guidance, and prominent policy-governs disclaimer.
- **Knowledge:** FAQ page and Markdown export share the exact same approved data. No Retell widget, agent change, external integration, new table, database-policy change, or paid service was introduced.

## URLs and delivery status

- Planned public FAQ/canonical: **https://www.usa-grappling.com/faq**
- Planned Retell knowledge resource: **https://www.usa-grappling.com/knowledge-base/usag-faq.md**
- Explicit static FAQ alternative if directory-index routing is unavailable: **https://www.usa-grappling.com/faq/index.html**
- Verified working without authentication in the running website: `http://localhost:8080/faq`, `/faq/index.html`, and `/knowledge-base/usag-faq.md` all return HTTP 200 with actual answers (not an empty app shell).
- Remote preview requests return HTTP 401. New production URLs cannot be declared verified before publishing. After review/publish, verify all three production paths, especially whether hosting resolves `/faq` to the emitted `faq/index.html`; use the explicit HTML path for crawlers if needed.
- Markdown is emitted as a real static file, so it does not rely on JavaScript. The development server currently serves the saved Markdown with an octet-stream MIME type; response bytes are readable Markdown. Production MIME behavior should be checked after publish.
- Existing FAQ sitemap entry retained and changed to weekly update cadence; permissive crawler rules retained. No page-level metadata claim is made for unrelated SPA routes.

## Verification

- 30 focused automated checks pass: approved pricing, monthly equivalent, documented insurance values, support/registration destinations, FAQ filtering, export participation, actionable contact links, and legacy integration preservation.
- Browser checks passed for FAQ search, category filtering, no results/reset, insurance and pricing answers, all 45 synchronized schema/Markdown answers, mobile overflow, petition discipline selection, and actual public event data.
- Uventex membership portal and all four membership registration buttons open the preserved destinations; portal renders membership choices. No purchase or payment submission was attempted.
- Homepage still shows three published news items; event calendar still reads real event data (21 event headings with past events included).
- FAQ remains usable with JavaScript disabled and includes all answers in HTML. Initial no-JavaScript styling exposed an oversized logo; CSS delivery was corrected, and the final mobile logo measures 56px with no horizontal overflow. Normal desktop/mobile screenshots showed no overlapping content.
- Latest website check reports `build OK`; no page exceptions were observed in tested website flows.

## Preserved and exceptions

- Branding, logo artwork, colors, typography, navigation/order, donation links, specific registration URLs, original PDF, application forms, admin operations, auth, and existing integrations retained.
- Remaining public `gi` references describe the physical uniform in Team USA equipment and FAQ rules guidance; they are not alternative discipline labels.
- `Gi`/`Nogi` remain only as compatibility values in petition selections and the display mapper; these values never appear as public option labels.
- Published press-release audit found no matching old discipline references. Original third-party organization names, historical quotations/testimonials, external URLs, and contracts were not rewritten.
- The approved detailed 2026 Team USA information is retained except for terminology, but past dates and next-cycle procedures require organizational review before further promotion.

## Organizational decisions still needed

See the separate internal policy review for current insurance period, full benefits, expiration/renewal, automatic renewal, refunds, screening and training procedures, Team USA selection, event eligibility, Academy Charter benefits, and event sanctioning requirements. Public answers use approved referrals rather than invented policies.

**Not published.** Review the preview before authorizing publication; production delivery checks remain pending that authorization.