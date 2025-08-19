# Holographic Product Card for Ignite Theme (Shopify)

Holographic, tilt-and-sheen product card snippet for Shopify's Ignite theme. Drop-in CSS/JS assets power the holographic border, cursor-follow sheen, subtle tilt, secondary-image hover, and a sale badge.

## Files added
- `snippets/holographic-product-card.liquid`
- `assets/component-holographic-card.css`
- `assets/holographic-card.js`

## Installation
1. Upload assets
   - Add `assets/component-holographic-card.css` and `assets/holographic-card.js` to your theme's `assets/` folder.
2. Add snippet
   - Place `snippets/holographic-product-card.liquid` into your theme's `snippets/` folder.
3. Include assets in your theme layout
   - In `layout/theme.liquid` (or Ignite equivalent), inside `<head>` and before `</body>`:
     ```liquid
     {{ 'component-holographic-card.css' | asset_url | stylesheet_tag }}
     {{ 'holographic-card.js' | asset_url | script_tag }}
     ```

## Usage
Render inside your product grid loop (e.g., in a collection page section):
```liquid
{%- for product in collection.products -%}
  {%- render 'holographic-product-card', product: product, show_vendor: false, show_secondary_image: true -%}
{%- endfor -%}
```

Parameters:
- `product` (required): The product object
- `show_vendor` (optional): Default `false`
- `show_secondary_image` (optional): Default `true`

## Notes
- Respects `prefers-reduced-motion` for accessibility.
- Uses product's `featured_media` and optional secondary image.
- Works standalone; you can adapt class names to match Ignite utilities if needed.