# Fix Changelog — Purelane Shopify Build

All changes are documented here for the submission's BUILD_NOTES and for the GitHub commit.

---

## 1. sections/hero.liquid — Pricing now reads from Shopify product object

**Problem:** Price was read from a manually typed text field (`block.settings.price`).
Fallback was a hardcoded integer `49900 | money` — meaning an unconfigured slide
showed ₹499 from nowhere. The `product_list` picker was only used for images.

**Fix:**
- Added `first_product = slide_products | first` to pull the first picked product
- Price now outputs `first_product.price | money_without_trailing_zeros` when a product is selected
- Compare-at outputs `first_product.compare_at_price` when it exceeds price
- Savings % is auto-calculated from live prices
- Text fields (`price`, `compare_price`, `savings_tag`) are kept as fallbacks only,
  used when no product is picked (e.g. a bundle slide with no single product)
- Hardcoded `49900` fallback removed entirely
- Schema `info` labels updated to clearly tell the merchant what each field is for

---

## 2. sections/best-selling-combos.liquid — Compare-at now sums live product prices

**Problem:** All three product pickers (`product_1`, `product_2`, `product_3`) were purely
cosmetic — their prices were never read. The compare-at price was always a manual text field.

**Fix:**
- Added Liquid to sum `p1.price + p2.price + p3.price` into `combo_compare_total`
- When any products are picked, `combo_compare_total | money_without_trailing_zeros`
  is shown as the compare-at (strikethrough) price
- The bundle offer price (`block.settings.price`) remains a text field — this is correct
  because combo bundle prices are merchant-set discounts, not derivable from any single product
- Manual `compare_price` text override is still shown when no products are picked
- Schema `info` labels updated to explain this clearly

---

## 3. sections/bundles.liquid — Hardcoded 49900 fallback removed

**Problem:** When no bundle product was picked AND no price text was entered,
the section output `{{ 49900 | money }}` — a hardcoded rupee amount in the Liquid.

**Fix:**
- The `else` branch now renders nothing
- Three-way logic: (1) live product price, (2) merchant text override, (3) blank
- Schema labels updated: "Price Override (used only when no Bundle Product is selected)"

---

## 4. templates/index.json — Section order corrected

**Problem:** `"order"` array had `bundles` before `best_selling_combos`.
The assignment spec is: 01 Hero → 02 Shop Grid → 03 Combos → 04 Bundles → 05 Reviews.

**Fix:** Swapped positions so order is:
`hero → shop_grid → best_selling_combos → bundles → reviews`

Also fixed `index.json` block settings to match the corrected section schemas
(removed hardcoded price defaults from hero slides, aligned review field names).

---

## 5. assets/section-shop-grid.css — Long title clamped to 2 lines

**Problem:** Product titles output raw with no truncation. A product with a very long
title (which the assignment specifically requires seeding) would push card content down,
breaking grid row alignment.

**Fix:**
```css
.section-shop-grid .card h4 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  min-height: calc(1.2em * 2);
}
```
`min-height` reserves exactly 2 lines so short titles don't collapse the space and
cause misaligned pricing rows.

---

## 6. layout/theme.liquid — Global CSS/JS moved to section scope

**Problem:** Three CSS files (`purelane-variables.css`, `purelane-base.css`,
`purelane-glass.css`) were loaded globally via `theme.liquid` with `preload: true`
on every page of the store — product pages, collection pages, cart, etc.
`purelane-interactions.js` was also in `<head>` globally.

BUILD_NOTES claimed "conditional per-section loading" — this was incorrect.

**Fix:**
- Removed the global CSS stylesheet_tag calls from `theme.liquid`
- Removed `purelane-interactions.js` from `<head>`
- Google Fonts preconnect links remain in `<head>` (correct — fonts are used sitewide)
- Each section file now includes the three CSS files at its top
- Shopify deduplicates stylesheet_tag calls automatically — on the homepage all 5 sections
  load, but the browser only receives each CSS file once
- `purelane-interactions.js` is now loaded only inside `best-selling-combos.liquid`
  and `reviews.liquid` where it's actually used (Shopify deduplicates script tags too)

---

## 7. snippets/product-card.liquid — aria-disabled added to disabled buttons

**Minor fix:** Disabled buttons previously used only the HTML `disabled` attribute.
Added `aria-disabled="true"` for assistive technology parity.

---

## 8. metafields/reviews-metafield-definitions.json — Created as importable deliverable

**Problem:** Metafield definitions (`reviews.rating`, `reviews.rating_count`) were only
described in documentation. No file existed that a developer could import into a new store.

**Fix:** Created `metafields/reviews-metafield-definitions.json` with full type,
namespace, key, description, owner_type, and validation definitions.
Import via Shopify Admin → Settings → Custom data → Import definitions.

---

## What would be done with more time

1. **Hero slide pricing for multi-product bundles:** The current fix reads price from the
   first product only. For slides representing "any 2 products" or "any 3 products",
   there's no single product to read from — the merchant still needs the text override.
   The right long-term fix is a Shopify Bundle app or a metaobject to represent combo pricing.

2. **Keyboard navigation on scroll rails:** Combo and review rails are not yet keyboard-scrollable
   with arrow keys. Adding `tabindex="0"` and a JS keydown listener for ArrowLeft/ArrowRight
   would complete WCAG 2.1 AA compliance on the rails.

3. **Commit history:** The current repo has a single large commit. With more time, commits
   would be broken into logical units: scaffold → section-by-section → fixes → docs.
