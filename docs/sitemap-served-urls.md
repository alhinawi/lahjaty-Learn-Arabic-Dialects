# Sitemap and structured-data URLs use the served form

Changed December 6, 2026. The static export runs with `trailingSlash: true`, so every page is served at a path ending in `/` and a bare path answers 308 with a redirect to the slashed one. Three places still published the bare path:

- `sitemap.xml` listed every entry without the trailing slash, so all 761 non-root URLs were redirects rather than the canonical address.
- ItemList JSON-LD on the index pages listed child pages the same way.
- Breadcrumb JSON-LD listed every ancestor without the slash.

Page canonical tags were already correct: Next resolves the relative canonical against the slashed page URL, so they point at the served form.

## Change

One helper, `servedPath` in `src/lib/seo.ts`, appends the trailing slash a path is actually served at and leaves `/` alone. The sitemap route, the ItemList builder, the dictionary and concept `DefinedTermSet` URLs, and the breadcrumb builder all use it. No page, title, description, card or content value changes.

## Verification

- 210 tests across 53 files pass, including a new test that the sitemap lists exactly the served URL of every sitemap entry, that each URL ends in a single slash, and that `servedPath('/')` is `/`.
- ESLint, TypeScript and content validation pass. Static export builds with 762 sitemap entries, unchanged in count.
- The exported `sitemap.xml` has no `//` in any URL, ItemList entries on `/dialects/` end in `/`, and breadcrumbs on `/dialects/cai/` read `/`, `/dialects/`, `/dialects/cai/`.
- The exact-head Pages preview was checked for the served status of sitemap URLs before merging.

## Limits

This does not change ranking, content or rendering, and it does not touch canonical tags, which were already right. Search engines followed the redirects before this change, so nothing was unfindable; this removes a redirect hop and an avoidable "sitemap contains redirects" warning.
