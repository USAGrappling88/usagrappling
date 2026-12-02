# Three disciplines and official rules library

## Delivered

- Added `/rules` with Sport Jiu-Jitsu, Grappling, and Catch Wrestling definitions and official rules/download buttons.
- Added discovery links from Events, About, the footer, and FAQ; preserved the main navigation order.
- Updated shared membership descriptions, FAQ answers, structured data, public AI Markdown, and site metadata to recognize three disciplines.
- Preserved pricing, insurance terms, branding/logo/share image, registration destinations, integrations, stored event values, and existing Team USA qualification pathways. No new Catch Wrestling international or Team USA pathway is implied.

## Official link verification — December 2, 2026

- SJJIF official library: `https://www.sjjif.com/publicPages/pages?pagesType=rule_book`. The library links the supplied June 2026 filename. Its HTTPS download returns HTTP 200, `application/pdf`, and a readable 91-page SJJIF rules document: `https://files.sjjif.com/public/assets/2026%20SJJIF%20Rulebook_June%20Version.pdf`.
- UWW official library: `https://uww.org/governance/grappling-rules`. It explicitly lists “Grappling Rules - July 2026” at `https://cdn.uww.org/2026-08/grappling_rules_2026.pdf`. Download returns HTTP 200, `application/pdf`, and a readable rules document.
- ACWA official website: `https://www.americancatchwrestling.com/`. Its “Download Full Rulebook” links `https://www.americancatchwrestling.com/ACWA_Rulebook.doc`. Download returns HTTP 200, `application/msword`, and a genuine Word compound document. Displayed as a Word document; no PDF invented. Official rules button points to `https://www.americancatchwrestling.com/#rules`.
- External website membership/insurance claims were not imported; approved USA Grappling membership and insurance content remains authoritative.

## Verification and limits

- Pricing, insurance, compatibility, discipline mapping, official URLs, and knowledge synchronization covered by 37 passing tests.
- Desktop/mobile rules views and Events → Rules → Catch Wrestling verified; FAQ search exposes the official ACWA download.
- Public FAQ HTML and Markdown include all three disciplines without authentication or JavaScript. Markdown remains served as `application/octet-stream` locally but returns readable text successfully, consistent with the previously documented hosting limitation.
- Production routing and knowledge retrieval remain unverified until publication is authorized; nothing published.
- The uploaded brief ends mid-sentence at “Do not invent a”. Requested the missing ending; additional requirements remain pending receipt.