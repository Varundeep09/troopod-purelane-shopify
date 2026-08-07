# Purelane Custom — Release Notes

## v1.1.0 — Audit Remediation
- Fixed: Hero and Combos pricing now reads live from Shopify product objects
- Fixed: Hardcoded 49900 fallback removed from hero.liquid and bundles.liquid
- Fixed: Section order corrected (Combos before Bundles per spec)
- Perf: CSS and JS scoped to sections, removed from global theme.liquid head
- Fixed: Product card title clamped to 2 lines (-webkit-line-clamp)
- Fixed: aria-disabled added to sold-out buttons
- Fixed: Keyboard arrow-key navigation on combo and reviews scroll rails
- Added: metafields/reviews-metafield-definitions.json as importable deliverable
- Docs: BUILD_NOTES.md and AI_WORKFLOW.md updated with honest documentation

## v1.0.0 — Initial Implementation
- Five custom homepage sections built from purelane-homepage.html prototype
- Reusable snippets, scoped CSS, Theme Editor compatible schemas

---

Adds support for standard storefront events and a new section and block to display product disclosures.

### Added

- [Storefront Events & Actions] Added support for app, agent, and AI cart interactions without page reloads.
- [Product disclosures] New section and block to display product disclosures on product pages.

### Fixes and improvements

- [Accessibility] Fixed aria labels and focus management on search and filtering components
- [Performance] Changed body layout styles for improved cumulative layout shift (CLS)
- Fixed missing theme setting translation strings in "Icons with Text" section