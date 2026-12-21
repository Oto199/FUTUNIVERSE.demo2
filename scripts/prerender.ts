/**
 * Build-time prerender for SEO and link previews.
 *
 * The site is a client-side React app, so without this every URL returns the same
 * empty index.html: Google sees one generic page, and Instagram / Facebook / Viber /
 * Telegram link previews show no jersey photo, title or price.
 *
 * After `vite build`, this script writes one HTML file per page (dist/product/<id>.html,
 * dist/player/<slug>.html, ...) with the right <title>, description, canonical URL,
 * Open Graph / Twitter tags, JSON-LD and a plain-HTML version of the content.
 * React replaces that content as soon as the app loads.
 * It also regenerates sitemap.xml / sitemap.txt / robots.txt / llms.txt and writes catalog.json from the catalog.
 *
 * Catalog source: the live database (scripts/loadCatalog.ts), so jerseys added in the
 * admin panel get pages after the next deploy; falls back to the built-in catalog.
 * Each jersey's front photo (stored as base64 in the database) is written to
 * dist/img/p/<id>.webp so link previews and Google Images have a real image file.
 *
 * Run: npx tsx scripts/prerender.ts   (part of `npm run build`)
 * Site URL: $SITE_URL, else Netlify's $URL, else https://futuniverse.netlify.app
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { buildSeo, productPreviewImage, productImagePath, DEFAULT_ORIGIN, INSTAGRAM_URL, FACEBOOK_URL, SITE_NAME, type SeoData } from '../src/lib/seo';
import { COLLECTIONS, collectionProducts, findCollection, teamSlugsWithProducts } from '../src/lib/collections';
import { loadCatalog, type LiveCatalog } from './loadCatalog';
import type { Product } from '../src/types';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const ORIGIN = (process.env.SITE_URL || process.env.URL || DEFAULT_ORIGIN).replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

// Filled in main(): the catalog, and the jersey ids whose photo was written to dist/img/p/
let data: SeoData;
const builtImages = new Set<string>();
const hasBuiltImage = (id: string) => builtImages.has(id);

/** Writes each jersey's inline (base64) front photo to dist/img/p/<id>.webp. */
function writeProductImages(products: Product[]) {
  const dir = path.join(DIST, 'img', 'p');
  fs.mkdirSync(dir, { recursive: true });
  for (const p of products) {
    const m = /^data:image\/webp;base64,(.+)$/s.exec(p.imageFront || '');
    if (!m) continue;
    fs.writeFileSync(path.join(DIST, productImagePath(p.id)), Buffer.from(m[1], 'base64'));
    builtImages.add(p.id);
  }
}

/**
 * dist/catalog.json: the raw database documents, which the app loads instead of reading the
 * database on every visit (see the catalog data source in src/App.tsx).
 * Inline base64 photos become files under dist/img/db/ (named by content hash), so the JSON stays small
 * and photos are cached by the browser.
 */
function writeCatalogJson(live: LiveCatalog) {
  const dir = path.join(DIST, 'img', 'db');
  fs.mkdirSync(dir, { recursive: true });
  const EXT: Record<string, string> = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'image/avif': 'avif' };
  let photos = 0;
  const externalize = (value: unknown): unknown => {
    if (typeof value === 'string') {
      const m = /^data:(image\/[a-z+]+);base64,(.+)$/s.exec(value);
      if (!m || !EXT[m[1]]) return value;
      const bytes = Buffer.from(m[2], 'base64');
      const name = `${createHash('sha1').update(bytes).digest('hex')}.${EXT[m[1]]}`;
      const file = path.join(dir, name);
      if (!fs.existsSync(file)) {
        fs.writeFileSync(file, bytes);
        photos++;
      }
      return `/img/db/${name}`;
    }
    if (Array.isArray(value)) return value.map(externalize);
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, externalize(v)]));
    }
    return value;
  };
  const json = JSON.stringify({ generatedAt: new Date().toISOString(), ...(externalize(live) as object) });
  fs.writeFileSync(path.join(DIST, 'catalog.json'), json);
  return { bytes: json.length, photos };
}

const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const jsonLdScript = (obj: unknown) =>
  `<script type="application/ld+json" id="seo-structured-data">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ---------- static page content (for crawlers and the first paint) ----------

const imgPath = (p: Product) => productPreviewImage(p, '', hasBuiltImage) || '/logo.png';

const productList = (items: Product[]) =>
  items.length === 0
    ? ''
    : `<ul>${items
        .map(
          p =>
            `<li><a href="/product/${esc(p.id)}">${esc(p.titleKa)}</a> — ${esc(p.price)}₾ (${esc(p.kitType)}, ${esc(
              (p.sizes || []).join(', ')
            )})</li>`
        )
        .join('')}</ul>`;

const NAV = `<header style="height:64px;background:rgba(255,255,255,.94);border-bottom:1px solid #e4e4e7;display:flex;align-items:center;justify-content:space-between;padding:0 24px"><a href="/" style="font-weight:800;font-size:15px;letter-spacing:.04em;color:#09090b;text-decoration:none">FUT UNIVERSE</a><nav style="display:flex;gap:18px;font-size:13px;font-weight:600"><a href="/" style="color:#18181b;text-decoration:none">მთავარი</a><a href="/shop" style="color:#52525b;text-decoration:none">კატალოგი</a><a href="/journal" style="color:#52525b;text-decoration:none">ჟურნალი</a><a href="/about" style="color:#52525b;text-decoration:none">შესახებ</a><a href="/contact" style="color:#52525b;text-decoration:none">კონტაქტი</a></nav></header>`;
const ORDER = `<p style="margin-top:24px;color:#52525b;font-size:13px">შესაკვეთად მოგვწერეთ: <a href="${INSTAGRAM_URL}" rel="noopener" style="color:#007a91;font-weight:600">Instagram @futt_universe</a> · <a href="${FACEBOOK_URL}" rel="noopener" style="color:#007a91;font-weight:600">Facebook</a>. მიწოდება თბილისში იმავე დღეს, რეგიონებში 1–2 სამუშაო დღეში.</p>`;

function pageBody(route: string, h1: string, description: string): string {
  const { products, players, teams, blogPosts } = data;
  let main = '';

  if (route.startsWith('/product/')) {
    const p = products.find(x => `/product/${x.id}` === route)!;
    main = `<img src="${esc(imgPath(p))}" alt="${esc(p.titleKa)}" width="560" height="420" style="max-width:100%;height:auto;border-radius:16px;border:1px solid #e4e4e7;background:#f4f4f5">
<p style="margin-top:16px;font-size:15px"><strong>ფასი: ${esc(p.price)}₾</strong> · ზომა: ${esc((p.sizes || []).join(', '))} · ${esc(p.kitType)} · ${p.inStock ? 'მარაგშია' : 'მარაგში არ არის'}</p>
<p style="color:#52525b;font-size:14px">${esc(p.descriptionKa)}</p>
<p lang="en" style="color:#71717a;font-size:13px">${esc(p.descriptionEn)}</p>`;
  } else if (route.startsWith('/player/')) {
    const slug = route.slice('/player/'.length);
    const pl = players.find(x => x.slug === slug);
    main = `<p style="color:#52525b">${esc(pl?.bioKa)}</p>${productList(products.filter(p => p.playerSlug === slug))}`;
  } else if (route.startsWith('/collection/')) {
    const c = findCollection(route.slice('/collection/'.length))!;
    main = `${productList(collectionProducts(c, products, teams))}
<p>${COLLECTIONS.map(x => `<a href="/collection/${x.slug}">${esc(x.titleKa)}</a>`).join(' · ')}</p>`;
  } else if (route.startsWith('/team/')) {
    const slug = route.slice('/team/'.length);
    main = productList(products.filter(p => p.teamSlug === slug));
  } else if (route.startsWith('/journal/')) {
    const post = blogPosts.find(b => `/journal/${b.slug}` === route)!;
    main = `<p style="color:#71717a;font-size:13px"><time datetime="${esc(post.publishDate)}">${esc(post.publishDate)}</time></p>${String(post.contentKa || '')
      .split(/\n{2,}/)
      .map(par => `<p style="color:#3f3f46;font-size:15px">${esc(par.trim())}</p>`)
      .join('')}`;
  } else if (route === '/journal') {
    main = `<ul>${blogPosts.map(b => `<li><a href="/journal/${esc(b.slug)}">${esc(b.titleKa)}</a></li>`).join('')}</ul>`;
  } else if (route === '/' || route === '/shop') {
    main = `${productList(products)}
<h2>მოთამაშეები</h2><ul>${players.map(p => `<li><a href="/player/${esc(p.slug)}">${esc(p.nameKa)} (${esc(p.nameEn)})</a></li>`).join('')}</ul>
<h2>კოლექციები</h2><ul>${COLLECTIONS.map(c => `<li><a href="/collection/${c.slug}">${esc(c.titleKa)}</a></li>`).join('')}</ul>
<h2>ნაკრებები და კლუბები</h2><ul>${teamRoutes().map(slug => `<li><a href="/team/${esc(slug)}">${esc(buildSeo(`/team/${slug}`, 'ka', data, ORIGIN).title.split(' | ')[0])}</a></li>`).join('')}</ul>`;
  }

  // On the homepage, lead with the exact matching dark hero above the fold so human visitors never see raw text before hydration,
  // while keeping semantic SEO content cleanly placed below the fold.
  if (route === '/') {
    return `<div class="fut-shell">
${NAV}
<section class="fut-shell-hero">
  <h1>FUT UNIVERSE</h1>
  <p class="fut-shell-sub">საფეხბურთო მაისურები · თბილისი</p>
  <a href="/shop" class="fut-shell-btn">კატალოგი</a>
  <div class="fut-shell-bar" aria-hidden="true"><span></span></div>
</section>
<main style="max-width:1040px;margin:48px auto;padding:0 24px 64px;font-size:14px;line-height:1.65;color:#3f3f46">
  <p>${esc(description)}</p>
  ${main}
  ${ORDER}
</main>
</div>`;
  }

  return `<div class="fut-shell">
${NAV}
<main style="max-width:960px;margin:0 auto;padding:36px 24px 64px;line-height:1.6;color:#18181b">
  <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem);font-weight:800;margin:0 0 12px;color:#09090b">${esc(h1)}</h1>
  <p style="color:#52525b;margin:0 0 24px">${esc(description)}</p>
  ${main}
  ${ORDER}
</main>
</div>`;
}

// ---------- head tags ----------

function headTags(route: string) {
  const seo = buildSeo(route, 'ka', data, ORIGIN, hasBuiltImage);
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${esc(seo.robots)}" />`,
    `<link rel="canonical" href="${esc(seo.canonicalUrl)}" />`,
    `<meta property="og:type" content="${esc(seo.ogType)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="ka_GE" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${esc(seo.canonicalUrl)}" />`,
    `<meta property="og:image" content="${esc(seo.image)}" />`,
    `<meta property="og:image:alt" content="${esc(seo.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${esc(seo.image)}" />`
  ];
  if (seo.jsonLd) tags.push(jsonLdScript(seo.jsonLd));
  return { seo, html: tags.join('\n    ') };
}

function renderRoute(shell: string, route: string): string {
  const { seo, html } = headTags(route);
  const h1 = seo.title.split(' | ')[0];
  const out = shell
    // drop the generic tags from index.html; the route-specific ones replace them
    .replace(/\s*<title>[\s\S]*?<\/title>/i, '')
    .replace(/\s*<meta\s+(?:name|property)="(?:description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>/gi, '')
    .replace(/\s*<link\s+rel="canonical"[^>]*>/gi, '')
    .replace(/\s*<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace('</head>', `    ${html}\n  </head>`)
    .replace(/<!--APP_SHELL_START-->[\s\S]*?<!--APP_SHELL_END-->/, pageBody(route, h1, seo.description));
  if (!out.includes(`<link rel="canonical" href="${esc(seo.canonicalUrl)}"`)) throw new Error(`head not written for ${route}`);
  return out;
}

// ---------- routes, files, sitemap ----------

/** National teams from the teams list plus every club that has a jersey (Real Madrid, Man United, ...) */
function teamRoutes(): string[] {
  return Array.from(new Set([...data.teams.map(t => t.slug), ...teamSlugsWithProducts(data.products)])).filter(
    slug => data.products.some(p => p.teamSlug === slug) || data.teams.some(t => t.slug === slug)
  );
}

const buildRoutes = (): { path: string; priority: string; changefreq: string; image?: string }[] => [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/shop', priority: '0.9', changefreq: 'daily' },
  ...data.products.map(p => ({
    path: `/product/${p.id}`,
    priority: '0.8',
    changefreq: 'weekly',
    image: productPreviewImage(p, ORIGIN, hasBuiltImage)
  })),
  ...COLLECTIONS.map(c => ({ path: `/collection/${c.slug}`, priority: '0.8', changefreq: 'weekly' })),
  ...data.players.map(p => ({ path: `/player/${p.slug}`, priority: '0.7', changefreq: 'weekly' })),
  ...teamRoutes().map(slug => ({ path: `/team/${slug}`, priority: '0.7', changefreq: 'weekly' })),
  { path: '/journal', priority: '0.6', changefreq: 'weekly' },
  ...data.blogPosts.map(b => ({ path: `/journal/${b.slug}`, priority: '0.5', changefreq: 'monthly' })),
  { path: '/about', priority: '0.4', changefreq: 'monthly' },
  { path: '/contact', priority: '0.4', changefreq: 'monthly' },
  { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms', priority: '0.3', changefreq: 'yearly' }
];

/**
 * llms.txt: a plain-text summary of the shop for AI assistants (ChatGPT, Perplexity, Gemini, ...),
 * following https://llmstxt.org. Built from the same catalog as the pages, so it never goes stale.
 */
function buildLlmsTxt(): string {
  const { products, players } = data;
  const url = (route: string) => ORIGIN + (route === '/' ? '/' : route);
  const pageTitle = (route: string) => buildSeo(route, 'ka', data, ORIGIN).title.split(' | ')[0];
  const jerseys = products.map(
    p =>
      `- [${p.titleKa}](${url(`/product/${p.id}`)}): ${p.price} GEL, sizes ${(p.sizes || []).join(', ')}, ${
        p.inStock ? 'in stock' : 'made to order'
      }`
  );
  return `# ${SITE_NAME}

> FUT Universe is an online football jersey shop in Tbilisi, Georgia (საფეხბურთო მაისურების ონლაინ მაღაზია თბილისში). It sells retro classics, World Cup 2026 national team kits and club jerseys, with prices in Georgian lari (GEL, ₾).

- Online only: there is no physical store.
- Delivery: same day in Tbilisi; 1–2 working days to other regions of Georgia. Jerseys that are not in stock can be ordered and arrive in about 14–15 days.
- How to order: message the shop on Instagram (${INSTAGRAM_URL}) or Facebook (${FACEBOOK_URL}).
- Languages: Georgian (main) and English.

## Collections

${COLLECTIONS.map(c => `- [${c.titleKa} (${c.titleEn})](${url(`/collection/${c.slug}`)})`).join('\n')}
- [Full catalog](${url('/shop')})

## Jerseys

${jerseys.join('\n')}

## Players

${players.map(p => `- [${p.nameKa} (${p.nameEn})](${url(`/player/${p.slug}`)})`).join('\n')}

## Teams and clubs

${teamRoutes()
  .map(slug => `- [${pageTitle(`/team/${slug}`)}](${url(`/team/${slug}`)})`)
  .join('\n')}

## Optional

- [About](${url('/about')})
- [Contact and delivery](${url('/contact')})
- [Journal](${url('/journal')})
- [Sitemap](${url('/sitemap.xml')})
`;
}

function fileFor(route: string) {
  // /product/x -> dist/product/x.html (served at /product/x without a trailing-slash redirect)
  return route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, `${route.slice(1)}.html`);
}

async function main() {
  const loaded = await loadCatalog(ROOT);
  data = loaded.data;

  const shellPath = path.join(DIST, 'index.html');
  if (!fs.existsSync(shellPath)) throw new Error('dist/index.html not found — run `vite build` first');
  const shell = fs.readFileSync(shellPath, 'utf8');

  writeProductImages(data.products);
  // Without a live copy there is no catalog.json, and the app reads the database directly as before
  const catalog = loaded.live ? writeCatalogJson(loaded.live) : null;
  const routes = buildRoutes();

  // Untouched app shell for URLs that have no prerendered page (admin, unknown products, filters)
  fs.writeFileSync(path.join(DIST, 'app.html'), shell);

  for (const r of routes) {
    const file = fileFor(r.path);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, renderRoute(shell, r.path));
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes
  .map(
    r => `  <url>
    <loc>${esc(ORIGIN + (r.path === '/' ? '/' : r.path))}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>${r.image && !r.image.endsWith('/logo.png') ? `\n    <image:image><image:loc>${esc(r.image)}</image:loc></image:image>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
  fs.writeFileSync(path.join(DIST, 'sitemap-index.xml'), sitemap); // kept: may already be submitted in Search Console
  fs.writeFileSync(path.join(DIST, 'sitemap.txt'), routes.map(r => ORIGIN + (r.path === '/' ? '/' : r.path)).join('\n') + '\n');
  fs.writeFileSync(
    path.join(DIST, 'robots.txt'),
    `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${ORIGIN}/sitemap.xml\n`
  );
  fs.writeFileSync(path.join(DIST, 'llms.txt'), buildLlmsTxt());

  console.log(
    `prerender: ${routes.length} pages, ${builtImages.size} jersey photos, ${data.products.length} jerseys from the ${loaded.source} catalog, for ${ORIGIN}`
  );
  console.log(
    catalog
      ? `prerender: catalog.json ${Math.round(catalog.bytes / 1024)}KB, ${catalog.photos} database photos written to /img/db/`
      : 'prerender: no catalog.json (database unreadable); visitors will read the database directly'
  );
}

main().then(
  () => process.exit(0), // Firestore keeps sockets open; exit explicitly
  e => {
    console.error(e);
    process.exit(1);
  }
);
