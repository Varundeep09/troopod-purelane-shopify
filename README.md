# Purelane — Shopify Dawn Theme (Custom Sections)

A production-ready Shopify Dawn theme implementation for Purelane, a plant-based homecare brand.

## What's in this repo

Five custom homepage sections built on stock Dawn v15.5.0:

- **Hero** (`sections/hero.liquid`) — Animated product showcase with live pricing from Shopify products
- **Shop Grid** (`sections/shop-grid.liquid`) — Collection-driven product grid with quick-add
- **Best Selling Combos** (`sections/best-selling-combos.liquid`) — Horizontal scroll rail with live compare-at pricing
- **Bundles** (`sections/bundles.liquid`) — Three-tier bundle picker with live product pricing
- **Reviews** (`sections/reviews.liquid`) — CSS marquee reviews rail

## Architecture

- All sections are merchant-editable via the Shopify Theme Editor
- Reusable snippets: `product-card.liquid`, `review-card.liquid`, `combo-stack-item.liquid`
- CSS scoped per-section — no global stylesheet pollution
- `purelane-interactions.js` loaded only in sections that use it
- Metafield definitions in `/metafields/reviews-metafield-definitions.json`

## Build notes

See `BUILD_NOTES.md` for full documentation of implementation decisions and changes from the original prototype.

## AI workflow

See `AI_WORKFLOW.md` for notes on what was delegated to AI agents, where they failed, and how failures were caught.

---
Built on [Dawn 15.5.0](https://github.com/Shopify/dawn) by Shopify.
