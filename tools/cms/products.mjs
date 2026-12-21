#!/usr/bin/env node
/* Build the 14 product pages, in English and Chinese, as finished HTML.

     node tools/cms/products.mjs

   The addresses stay /product?id=am and /zh/product?id=am. vercel.json serves product-pages/am.html (or
   zh/product-pages/am.html) for them, so search engines and AI assistants get each product's own title, description
   and words without running any script.

   What goes in: product.html and zh/product.html (the layout), assets/products.js and assets/products-zh.js (the
   products), data/product-pages.json and data/product-pages-zh.json (the line under the name, the questions and the
   links). Never edit the files in product-pages/ by hand. tools/cms/cms.py runs this on every publish. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SITE = 'https://www.astera.com.sg';
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const LANGS = {
  en: {
    template: 'product.html', extras: 'data/product-pages.json', out: 'product-pages', prefix: '',
    cats: { 'chemical-peels': 'Chemical peels', 'skin-boosters': 'Skin boosters', 'facial-masks': 'Facial masks', 'treatment-essentials': 'Treatment essentials' },
    home: 'Home', products: 'Products', list: ', ', category: 'Professional skincare', audience: 'Clinics and skin professionals',
    ingredients: 'Key ingredients', suited: 'Suited to', size: 'Size', downtime: 'Downtime', none: 'None',
    leaves: feel => `It leaves skin ${feel.charAt(0).toLowerCase()}${feel.slice(1)}.`, stop: '.',
    maskAlt: "Your team smoothing a gel mask over a client's face", treatAlt: "Your team applying a clear solution to a client's cheek with a brush",
    glowAlt: 'Close-up of a woman with healthy, dewy skin',
  },
  zh: {
    template: 'zh/product.html', extras: 'data/product-pages-zh.json', out: 'zh/product-pages', prefix: '/zh',
    cats: { 'chemical-peels': '化学焕肤', 'skin-boosters': '肌底精华', 'facial-masks': '面膜', 'treatment-essentials': '基础护理' },
    home: '首页', products: '产品', list: '、', category: '专业护肤', audience: '诊所与皮肤护理专业人士',
    ingredients: '核心成分', suited: '适合', size: '规格', downtime: '恢复期', none: '无',
    leaves: feel => `护理后，肌肤${feel}。`, stop: '。',
    maskAlt: '护理团队将凝胶面膜均匀敷于顾客面部', treatAlt: '护理团队用刷子将透明护理液涂于顾客面颊',
    glowAlt: '拥有健康水润肌肤的女性特写',
  },
};

// the first story photo: a campaign shot of a model with this product where there is one, otherwise a close-up of skin
const CAMPAIGN = { // id: [vertical position %, what the photo shows]
  pdrn: [35, 'A woman holding Lumina PDRN against her cheek', '女性将 Lumina PDRN 贴近脸颊'],
  am: [40, 'A woman holding Dewy Peel AM Pro beside her jaw', '女性在下颌旁手持 Dewy Peel AM Pro'],
  sb: [30, 'A woman holding Dewy Peel SB Pro beside her temple', '女性在太阳穴旁手持 Dewy Peel SB Pro'],
  el: [45, 'A woman holding Dewy Peel EL Pro in both hands', '女性双手捧着 Dewy Peel EL Pro'],
  or: [45, 'A woman balancing Dewy Peel OR Pro on her palm', '女性掌心托着 Dewy Peel OR Pro'],
};

/** products.js (and products-zh.js on top), run as the browser would run it on a page of that language */
function catalogue(lang) {
  const window = {};
  const ctx = vm.createContext({ window, location: { pathname: lang === 'zh' ? '/zh/product' : '/product' } });
  vm.runInContext(read('assets/products.js') + '\nvar BOCCINI = window.BOCCINI;', ctx);
  if (lang === 'zh') vm.runInContext(read('assets/products-zh.js'), ctx);
  return window.BOCCINI;
}

function build(lang) {
  const L = LANGS[lang], B = catalogue(lang), ALL = B.products, extras = JSON.parse(read(L.extras));
  const template = read(L.template).replace(/<!-- template only -->[\s\S]*?<!-- \/template only -->\n?/g, '');
  const address = (id, prefix = L.prefix) => `${SITE}${prefix}/product?id=${id}`;
  fs.mkdirSync(path.join(ROOT, L.out), { recursive: true });

  ALL.forEach((p, i) => {
    let page = template;
    const x = extras[p.id];
    if (!x) throw new Error(`${L.extras} has nothing for "${p.id}"`);
    /** put HTML inside the empty element with this id; attrs are added to its tag */
    const fill = (id, inner, attrs = '') => {
      const re = new RegExp(`(<([a-z0-9]+)\\b[^>]*\\bid="${id}"[^>]*)>\\s*</\\2>`);
      if (!re.test(page)) throw new Error(`${L.template}: no empty element with id="${id}"`);
      page = page.replace(re, (_, open, tag) => `${open}${attrs}>${inner}</${tag}>`);
    };
    /** replace attributes on the tag with this id */
    const set = (id, attrs) => {
      const re = new RegExp(`<[a-z0-9]+\\b[^>]*\\bid="${id}"[^>]*>`);
      if (!re.test(page)) throw new Error(`${L.template}: no element with id="${id}"`);
      page = page.replace(re, tag => {
        for (const [k, v] of Object.entries(attrs)) {
          const has = new RegExp(`\\s${k}="[^"]*"`);
          tag = has.test(tag) ? tag.replace(has, () => ` ${k}="${esc(v)}"`) : tag.replace(/>$/, () => ` ${k}="${esc(v)}">`);
        }
        return tag;
      });
    };
    const li = a => a.map(t => `<li>${esc(t)}</li>`).join('');
    const name = B.fullName(p), url = address(p.id);
    const bottle = sizes => ({ src: B.image(p, 700), srcset: `${B.image(p, 360)} 360w, ${B.image(p, 700)} 700w, ${B.image(p)} 1400w`, sizes });

    /* search and share tags */
    const title = p.seoTitle || `${name} | Boccini`, desc = p.seoDesc || p.short;
    const crumbs = [[L.home, `${SITE}${L.prefix}/`], [L.products, `${SITE}${L.prefix}/products`]];
    if (p.cat) crumbs.push([L.cats[p.cat], `${SITE}${L.prefix}/${p.cat}`]);
    crumbs.push([name, url]);
    const prop = (n, value) => ({ '@type': 'PropertyValue', name: n, value });
    const ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Product', '@id': `${url}#product`, name, url, description: p.long, image: SITE + B.image(p),
        brand: { '@id': `${SITE}/#brand`, '@type': 'Brand', name: 'Boccini' }, category: `${L.category} > ${p.line}`,
        audience: { '@type': 'BusinessAudience', audienceType: L.audience },
        additionalProperty: [prop(L.ingredients, p.ingredients.join(L.list)), prop(L.suited, p.suited.join(L.list)),
          ...(p.size ? [prop(L.size, p.size.replace(/ml$/, ' ml'))] : [])] },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([n, item], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: x.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ] };
    const head = [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(desc)}">`,
      `<meta property="og:type" content="product">`,
      `<meta property="og:site_name" content="Boccini">`,
      `<meta property="og:title" content="${esc(title.split(' | ')[0])}">`,
      `<meta property="og:description" content="${esc(desc)}">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:image" content="${SITE}/assets/og-image.jpg">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<link rel="canonical" href="${url}">`,
      `<link rel="alternate" hreflang="en-SG" href="${address(p.id, '')}">`,
      `<link rel="alternate" hreflang="zh-Hans-SG" href="${address(p.id, '/zh')}">`,
      `<link rel="alternate" hreflang="x-default" href="${address(p.id, '')}">`,
      `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
    ].join('\n');
    const block = /<title>[\s\S]*?<link rel="alternate" hreflang="x-default"[^>]*>/;
    if (!block.test(page)) throw new Error(`${L.template}: search tags not found`);
    page = page.replace(block, () => head);

    page = page.replace(/<html lang="[^"]*"/, m => `${m} style="--accent:${p.accent}"`);

    /* hero. Only the vials have a short name under a series; masks and essentials carry their full name. */
    set('pbg', { style: `background-image:url(/assets/bg/${p.bg || p.id}.webp?v=2)` });
    if (p.kind === 'vial') fill('series', esc(p.series));
    else page = page.replace(/\s*<span class="series" id="series"><\/span>/, '');
    fill('name', esc(p.name));
    if (p.name.length > 12) set('name', { class: 'name long' });
    fill('kind', esc(x.kind));
    fill('short', esc(p.short));
    fill('s1', esc(p.spec1));
    fill('s2', esc(p.spec2));
    if (p.tag) page = page.replace('<div class="pspecs">', () => `<div class="pspecs">\n    <div class="spec"><div class="k">${L.downtime}</div><div class="v">${L.none}</div></div>`);
    set('bottle', { alt: `${name}, ${x.kind}`, ...bottle('(max-width: 760px) 80vw, 808px') });

    /* benefits */
    const HEX = '60,32 46,56.2 18,56.2 4,32 18,7.8 46,7.8';
    fill('benefitRow', '\n' + (p.benefits || []).map(([icon, label], k) => `      <div class="benefit rv d${k}"><div class="ico"><svg class="hx" viewBox="0 0 64 64"><polygon points="${HEX}"/></svg><span class="ic">${B.icon(icon)}</span></div><div><div class="t">${esc(label)}</div></div></div>`).join('\n') + '\n    ');

    /* about the formula */
    fill('feel', esc(p.feel) + L.stop);
    fill('long', esc(p.long));
    fill('suited', esc(p.suited.join(' · ')));
    fill('ingr', esc(p.ingredients.length > 2 ? `${p.ingredients.slice(0, 2).join(' · ')} +${p.ingredients.length - 2}` : p.ingredients.join(' · ')));
    if (p.size) fill('size', esc(p.size));
    else page = page.replace(/\s*<div class="spec"><div class="k">[^<]*<\/div><div class="v" id="size"><\/div><\/div>/, '');
    set('img', { alt: p.title, ...bottle('(max-width: 760px) 70vw, 420px') });

    /* the story: who it is for, how to use it, what is inside */
    const shot = CAMPAIGN[p.id], photo = shot ? `campaign/${p.id}` : p.pic || (p.id === 'hyocean' ? 'people/glow-2' : 'people/glow-1');
    set('st1', { src: `/assets/${photo}.webp?v=6`, srcset: `/assets/${photo}-700.webp?v=6 700w, /assets/${photo}.webp?v=6 ${shot ? 1300 : 1200}w`,
      sizes: '(max-width: 860px) 100vw, 56vw', alt: shot ? shot[lang === 'zh' ? 2 : 1] : L.glowAlt, style: `object-position:50% ${shot ? shot[0] : 24}%`,
      ...(shot ? {} : { width: 1200, height: 2122 }) });
    if (shot) set('row1', { class: 'srow tall' });
    const mask = p.kind === 'jar' || p.kind === 'sheet' || p.id === 'azulene', step = mask ? 'mask' : 'treat';
    set('st2', { src: `/assets/story/${step}.webp`, srcset: `/assets/story/${step}-800.webp 800w, /assets/story/${step}.webp 1600w`,
      sizes: '(max-width: 860px) 100vw, 56vw', alt: mask ? L.maskAlt : L.treatAlt });
    fill('whoList', li(p.suited));
    fill('whoNote', esc(L.leaves(p.feel)));
    fill('apply', esc(p.apply));
    fill('ilist', li(p.ingredients));

    /* questions, products to pair it with, the previous and next product */
    fill('faqList', '\n' + x.faqs.map(([q, a]) => `      <details class="cat-q"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('\n') + '\n    ');
    fill('moreLinks', x.links.map(([label, href]) => `<a href="${esc(href)}">${esc(label)}</a>`).join(' '));
    fill('pairs', p.pairs.map(id => B.byId(id)).filter(Boolean).map((q, k) => B.card(q, k)).join(''));
    for (const id of ['enq1', 'enq2']) set(id, { href: `${L.prefix}/contact?product=${p.id}` });
    const prev = ALL[(i - 1 + ALL.length) % ALL.length], next = ALL[(i + 1) % ALL.length];
    set('prevP', { href: `${L.prefix}/product?id=${prev.id}` });
    set('nextP', { href: `${L.prefix}/product?id=${next.id}` });
    page = page.replace(/(id="prevP"[^>]*>← <span>)(<\/span>)/, (_, a, b) => a + esc(prev.name) + b)
      .replace(/(id="nextP"[^>]*><span>)(<\/span>)/, (_, a, b) => a + esc(next.name) + b);

    page = page.replace('<!doctype html>', '<!doctype html>\n<!-- Built by tools/cms/products.mjs. Do not edit this file: change the layout in ' + L.template + ', the product in assets/products.js. -->');
    fs.writeFileSync(path.join(ROOT, L.out, `${p.id}.html`), page);
  });
  const keep = new Set(ALL.map(p => `${p.id}.html`));
  for (const f of fs.readdirSync(path.join(ROOT, L.out))) if (f.endsWith('.html') && !keep.has(f)) fs.unlinkSync(path.join(ROOT, L.out, f));
  console.log(`products: ${ALL.length} pages in ${L.out}/`);
}

for (const lang of Object.keys(LANGS)) build(lang);
