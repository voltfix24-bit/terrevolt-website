# Architecture rules

- Parse contact location query parameters in `src/lib/contactLocation.ts` so prefill behavior is independently testable; keep the form field editable.
- Keep route titles and descriptions identical in route `usePageMeta` calls, `src/hooks/usePageMeta.ts`, `scripts/prerender-seo.mjs` and `scripts/tighten-seo-meta.mjs`, so runtime and built HTML cannot drift.
- Track public SEO/contact CTAs through `data-cta` with PII-free `data-source-page`, `data-service` and `data-cta-location`; `RouteTracker` maps these attributes to the existing analytics event.
- Keep the visible FAQ copy for the SEO landing and knowledge pages in `src/data/seoFaqs.mjs`, imported by both React and the prerender script, so FAQ JSON-LD always matches the visible answers.
