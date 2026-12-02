# Project architecture

- Keep public membership prices, benefit descriptions, insurance facts, and FAQ answers in `src/content`; reuse them for membership views, homepage previews, and knowledge exports to prevent conflicting copies.
- Generate the public Markdown knowledge resource and crawler-readable `/faq` HTML with the Vite FAQ export plugin from the same FAQ source; this static SPA must not require JavaScript or authentication for knowledge retrieval.
- Apply reviewed event terminology corrections in presentation and map legacy petition labels without changing stored values; this preserves existing integrations and keeps preview-only edits from modifying the live database.
- Keep unresolved policy questions and audit reports in `.lovable/reviews`, never public exports; organizational review notes must not become AI knowledge or public policies.
- Keep discipline definitions and verified federation rules URLs in `src/content/disciplines.ts`; rules views and FAQ knowledge exports consume that source so rulebook links cannot drift.
- Use `src/lib/eventCalendar.ts` for public Events date grouping against the Central calendar day; archive flags control retrieval visibility, not whether an event date is past.