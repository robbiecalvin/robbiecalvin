# RobbieCalvin.com content, SEO, and AEO audit

Audit date: 2026-12-07

## Scope

Reviewed the static HTML, JavaScript content catalogues, AI Unlocked lesson indexes, podcast indexes, project/tool archive, landing-page showcase, WordPress plugin page, and shared metadata patterns.

## Changes made

- Added the generated AI Unlocked and project/tool indexes to the Journal article dataset.
- AI Unlocked lessons now use the `ai` category in Journal filtering.
- Topic cards and category filter buttons now render only when their category has at least one matching article.
- Removed unlinked projects from the visible Vibe Coding catalogue through a public-link filter.
- Removed unlinked projects from the live project/tool archive. Eight generated concept pages were moved to `blog/.archived-unlinked-project-posts/` for recovery rather than deleted.
- Removed the visible WordPress plugin pricing section and pricing-plan UI from `plugins/index.html`.
- Added sitewide related links across the blog so lesson, podcast, project, product, service, and intake paths remain connected.

## Current inventory

- 135 blog HTML pages were found during the audit.
- 70 AI Unlocked lessons are represented in the Journal index.
- 14 podcast episodes are represented in the podcast archive.
- 32 linked project/tool long-form posts remain live in the project archive.
- 8 unlinked concept post folders are archived outside the live archive.

## Contradictions and conflicts checked

The course counts are now consistent: the AI Unlocked library states seven courses and 70 lessons, and the generated lesson index contains 70 records. The podcast archive states 14 episodes and has 14 episode records. The live project archive no longer advertises concept projects without a public site or repository link.

The main remaining content risk is that some project descriptions use exploratory language while the visible Vibe Coding catalogue can still contain unfinished project concepts in its source array. The runtime public-link filter removes those entries from the rendered catalogue, but the source records remain for future work.

The plugin page no longer displays pricing. A dormant licensing-interest function remains in `plugins/script.js` as unused legacy code and should be removed in a later cleanup pass if the plugin request workflow is being simplified further.

## SEO/AEO findings

The generated lesson, podcast, and project/tool pages have titles, descriptions, canonical URLs, Open Graph metadata, Twitter cards, JSON-LD, structured headings, and answer-oriented content blocks. Project/tool posts also have Article and FAQ schema, descriptive featured-image alt text, and internal related links.

The broad static blog scan found that core title, description, and canonical metadata are present across all 135 blog pages. Structured-data and social metadata coverage is strong but not perfectly uniform on older/non-generated pages; the homepage and main service pages should be treated as the next manual review targets if richer social previews are required everywhere.

## Recommended follow-up

1. Remove the dormant licensing-interest function from `plugins/script.js`.
2. Add PNG or JPG derivatives for social sharing if a deployment target rejects SVG `og:image` assets.
3. Run a deployed-site crawl to verify HTTP status, canonical resolution, sitemap inclusion, and external-link health.
4. Validate JSON-LD in Google’s Rich Results Test and Schema Markup Validator after deployment.
5. Review claims and vendor-specific descriptions whenever a platform changes its product capabilities or naming.
