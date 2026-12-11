# PingYou DESIGN.md

Brand: PingYou / پینگ‌یو. Tagline: قیمت رو پینگ کن، ارزون‌ترین رو پیدا کن.
Never use the old brand name anywhere on the site.

## Tokens
- Cream background, deep green brand (#0b6e4f), saffron/amber accent, dark navy text.
- Font: Vazirmatn (400/500/700/800/900), system fallback. Persian colloquial copy.
- Radius ~18px cards, pill chips/buttons. Soft shadow, 1px borders.

## Motion
- Subtle and consistent: 150-200ms ease transitions, pop-in for cards/modals.
- Always respect prefers-reduced-motion. No heavy 3D on the main path.
  A lightweight optional showcase is allowed only if it never blocks search.

## Trust rules (product truth)
- Seller/store name on every card. Verified stores get «تایید شده» badge.
- Buy links go directly to the real store product page (Digikala and main
  stores included). Aggregator competitors are never linked or named.
- No price without seller name plus direct link or contact/address.
- Specs must match the product category and model, otherwise omit them.
- Exact product first in search, accessories hidden by default with a toggle.
- Rules apply to ALL products, not single examples.

## Layout
- Homepage: hero search with live autocomplete (Persian and English),
  top-12 categories, mega menu with all 24 categories, deals, blog, FAQ,
  newsletter, share, trust footer.
- Product detail: instant temporary page with photo, price, store, specs,
  contact/address buttons and a shareable hash link.

## SEO
- Canonical, OG/Twitter, JSON-LD WebSite+SearchAction, Organization, FAQ,
  WebPage. Product/store/category slugs and sitemap from the linked
  databases in ~/workspace/pingyou-crawler. No paid SEO tools.
