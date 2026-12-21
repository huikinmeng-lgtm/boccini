# Boccini

Marketing website for Boccini professional skincare: the Dewy Peel series (AM, SB, EL and OR Pro), Lumina PDRN, and the Spirulina and Hyocean masks.

Plain HTML, CSS and JavaScript. Vercel runs no build step; the generated pages are committed.

## Pages

- `index.html`: home
- `products.html`: the range
- `/product?id=…`: one page per product (14). `product.html` is the layout; `tools/cms/products.mjs` fills it with `assets/products.js` and `data/product-pages.json` and writes finished pages to `product-pages/` (Chinese: `zh/product-pages/`). `vercel.json` serves those files at the `/product?id=…` addresses. Run `node tools/cms/products.mjs` after changing any of these; the CMS runs it on every publish
- `about.html`: about us
- `contact.html`: enquiry form
- `chemical-peels.html`, `skin-boosters.html`, `facial-masks.html`, `treatment-essentials.html`: category pages (all 14 catalogue products, with FAQs and structured data)
- `zh/`: Simplified Chinese (`zh-Hans-SG`) versions of the core pages and all 14 products. The blog stays in English. Visitors choose `EN | 中文` in the header; the site never redirects by language or IP.

`sitemap.xml` and the Blog list in `llms.txt` are rebuilt by `tools/cms/blog.py` on every publish. After adding or replacing a bottle or photo, run `tools/resize-images.mjs` to make the smaller WebP copies.

Product data lives in `assets/products.js`; Chinese product copy is in `assets/products-zh.js`. The shared nav and footer are in `assets/layout.js`.

## Run locally

```bash
python3 -m http.server 6123
```

Then open http://localhost:6123.
