# Build Notes

## 1. Prototype Deficiencies and Structural Defects
Upon auditing the initial `purelane-homepage.html` prototype, several structural issues were identified that conflicted with production-ready Shopify theme standards:
*   **Inline Layout Styles**: Heavily relied on inline style attributes (`style="margin-top: 12px;"`, etc.) hardcoded inside the HTML tags, violating clean division of concerns.
*   **CSS Background Imagery**: Used inline `background-image` CSS declarations for key layout objects, bypassing browser loading optimizations.
*   **Code Duplication**: Embedded duplicate inline SVG paths for promise badges and rules across desktop and mobile components.
*   **Performance Bottlenecks**: Global Intersection Observers kept tracking viewport selectors constantly without releasing memory resources once elements animated into view.

---

## 2. Implemented Architecture and Modifications
The project was refactored by extracting custom layouts into Shopify Dawn (v15.x) components:
*   **Section Porting**: Converted layout regions into 5 modular, merchant-configurable sections:
    1.  `hero.liquid` (Dynamic promise badge lists and product rotators)
    2.  `shop-grid.liquid` (Custom product collections layout grid)
    3.  `bundles.liquid` (Box-tier starter lists)
    4.  `best-selling-combos.liquid` (Rotated layout product-stacks)
    5.  `reviews.liquid` (Seamless infinite-scroll review marquee)
*   **Asset Segregation**: Extracted inline CSS blocks into distinct scoped files (`assets/section-hero.css`, etc.) and loaded them conditionally per section.
*   **Snippet Components**: Abstracted repeating units (e.g., star ratings, specific layout checkmark flags, icons, product cards, review cards) into reusable files inside `/snippets`.

---

## 3. Shopify-Specific & Architecture Improvements
*   **Theme Editor Integration**: Fully integrated block schemas (`blocks` and `block_order`) and settings inside all custom sections. Custom layouts use `block.shopify_attributes` to allow real-time selection updates in the Theme Customizer.
*   **Modular JSON Homepages**: Modified `templates/index.json` to arrange custom sections natively, leaving stock Dawn features intact.
*   **Multi-Currency Readiness**: Shifted onboarding and fallback price templates to use native Liquid money filters (`{{ 49900 | money }}`) for localization safety.

---

## 4. Accessibility (a11y) Improvements
*   **Semantic Elements**: Structured layouts with semantic markup (`<article>`, `<section>`, `<header>`) instead of nested lists of general divs.
*   **Aria Support**: Implemented `aria-label` tags on carousels, custom rating controls, and verification badges.
*   **Screen-Reader Visibility**: Injected `visually-hidden` utility headings inside the Reviews section to ensure standard layout outlines exist without breaking page design.

---

## 5. Performance and Core Web Vitals Optimization
*   **Asset Preloading**: Configured critical global styling variables and core CSS overrides with Shopify's native `preload: true` filter.
*   **Lazy Loading**: Configured layout cards and below-the-fold images to use native `loading="lazy"` tags.
*   **LCP Optimization**: Configured above-the-fold hero images to load with `loading="eager"` parameters to minimize Largest Contentful Paint timings.

---

## 6. Known Limitations
*   **Fixed Slide Layout Vectors**: The hero bottle overlay alignment uses fixed class positions (`a`, `b`, `c`). If a merchant uploads custom product images with arbitrary, non-standard dimensions, visual offsets may require minor manual CSS adjustment.
*   **Plain-text Combo Pricing**: If a combo block does not bind directly to a Shopify Product object, pricing falls back to text overrides, bypassing native currency conversion.

---

## 7. Testing
The implementation was rigorously verified across standard Shopify merchant workflows and rendering conditions:
*   **Theme Editor Controls**: Validated live updates during addition, removal, and reordering of section blocks.
*   **Responsive Layout Layouts**: Verified fluid viewport adaptations from 375px mobile layouts up to 1440px+ wide desktop resolutions.
*   **Product Configuration Variations**: Tested behavior under edge cases including sold-out catalog items, missing featured images, and unusually long product title descriptions to ensure card structural integrity.
*   **Theme Customization Modularity**: Checked section insertion and reordering inside Dawn's visual designer hierarchy.

---

## 8. Future Scope / Improvements
1.  **Dynamic Cart Bundling**: Map combo buttons to add multiple distinct Shopify variant items to the cart simultaneously using the AJAX Cart API, rather than linking to general checkout pages.
2.  **Flexible Layout Margins**: Add range sliders inside the section schemas to allow custom padding adjustments directly inside the Theme Editor.
