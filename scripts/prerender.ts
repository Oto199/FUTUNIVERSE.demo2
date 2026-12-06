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
 * It also regenerates sitemap.xml / sitemap.txt / robots.txt from the catalog.
 *
 * Run: npx tsx scripts/prerender.ts   (part of `npm run build`)
 * Site URL: $SITE_URL, else Netlify's $URL, else https://futuniverse.netlify.app
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INITIAL_PRODUCTS, INITIAL_PLAYERS, INITIAL_TEAMS, INITIAL_BLOG_POSTS } from '../src/data/initialData';
import { buildSeo, productPreviewImage, DEFAULT_ORIGIN, INSTAGRAM_URL, FACEBOOK_URL, SITE_NAME, type SeoData } from '../src/lib/seo';
import { endExpiredPromo, stripExpiredPromoText } from '../src/lib/promo';
import type { Product } from '../src/types';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC_UPLOADS = path.join(ROOT, 'public', 'uploads');
const ORIGIN = (process.env.SITE_URL || process.env.URL || DEFAULT_ORIGIN).replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

const hasUpload = (id: string) => fs.existsSync(path.join(PUBLIC_UPLOADS, `jersey_${id}_front.webp`));

// Same data the browser shows on first load (expired promo prices already restored)
const data: SeoData = {
  products: INITIAL_PRODUCTS.map(p => endExpiredPromo(p)),
  players: INITIAL_PLAYERS.map(p => ({
    ...p,
    bioKa: stripExpiredPromoText(p.bioKa),
    bioEn: stripExpiredPromoText(p.bioEn),
    wc26Role: stripExpiredPromoText(p.wc26Role)
  })),
  teams: INITIAL_TEAMS,
  blogPosts: INITIAL_BLOG_POSTS
};

const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const jsonLdScript = (obj: unknown) =>
  `<script type="application/ld+json" id="seo-structured-data">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ---------- static page content (for crawlers and the first paint) ----------

const imgPath = (p: Product) => productPreviewImage(p, '', hasUpload) || '/logo.png';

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

const NAV = `<nav><a href="/">მთავარი</a> · <a href="/shop">მაისურები</a> · <a href="/journal">ჟურნალი</a> · <a href="/about">ჩვენ შესახებ</a> · <a href="/contact">კონტაქტი</a></nav>`;
const ORDER = `<p>შესაკვეთად მოგვწერეთ: <a href="${INSTAGRAM_URL}" rel="noopener">Instagram @futt_universe</a> · <a href="${FACEBOOK_URL}" rel="noopener">Facebook</a>. მიწოდება თბილისში იმავე დღეს, რეგიონებში 1–2 სამუშაო დღეში.</p>`;

function pageBody(route: string, h1: string, description: string): string {
  const { products, players, teams, blogPosts } = data;
  let main = '';

  if (route.startsWith('/product/')) {
    const p = products.find(x => `/product/${x.id}` === route)!;
    main = `<img src="${esc(imgPath(p))}" alt="${esc(p.titleKa)}" width="560" height="560" style="max-width:100%;height:auto">
<p><strong>ფასი: ${esc(p.price)}₾</strong> · ზომა: ${esc((p.sizes || []).join(', '))} · ${esc(p.kitType)} · ${p.inStock ? 'მარაგშია' : 'მარაგში არ არის'}</p>
<p>${esc(p.descriptionKa)}</p>
<p lang="en">${esc(p.descriptionEn)}</p>`;
  } else if (route.startsWith('/player/')) {
    const slug = route.slice('/player/'.length);
    const pl = players.find(x => x.slug === slug);
    main = `<p>${esc(pl?.bioKa)}</p>${productList(products.filter(p => p.playerSlug === slug))}`;
  } else if (route.startsWith('/team/')) {
    const slug = route.slice('/team/'.length);
    main = productList(products.filter(p => p.teamSlug === slug));
  } else if (route.startsWith('/journal/')) {
    const post = blogPosts.find(b => `/journal/${b.slug}` === route)!;
    main = `<p><time datetime="${esc(post.publishDate)}">${esc(post.publishDate)}</time></p>${String(post.contentKa || '')
      .split(/\n{2,}/)
      .map(par => `<p>${esc(par.trim())}</p>`)
      .join('')}`;
  } else if (route === '/journal') {
    main = `<ul>${blogPosts.map(b => `<li><a href="/journal/${esc(b.slug)}">${esc(b.titleKa)}</a></li>`).join('')}</ul>`;
  } else if (route === '/' || route === '/shop') {
    main = `${productList(products)}
<h2>მოთამაშეები</h2><ul>${players.map(p => `<li><a href="/player/${esc(p.slug)}">${esc(p.nameKa)} (${esc(p.nameEn)})</a></li>`).join('')}</ul>
<h2>ნაკრებები და გუნდები</h2><ul>${teams.map(t => `<li><a href="/team/${esc(t.slug)}">${esc(t.flagEmoji)} ${esc(t.nameKa)}</a></li>`).join('')}</ul>`;
  }

  return `<div style="max-width:760px;margin:0 auto;padding:32px 16px;font-family:'Noto Sans Georgian',system-ui,sans-serif;line-height:1.55">
${NAV}
<h1>${esc(h1)}</h1>
<p>${esc(description)}</p>
${main}
${ORDER}
</div>`;
}

// ---------- head tags ----------

function headTags(route: string) {
  const seo = buildSeo(route, 'ka', data, ORIGIN, hasUpload);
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
    .replace('<div id="root"></div>', `<div id="root">${pageBody(route, h1, seo.description)}</div>`);
  if (!out.includes(`<link rel="canonical" href="${esc(seo.canonicalUrl)}"`)) throw new Error(`head not written for ${route}`);
  return out;
}

// ---------- routes, files, sitemap ----------

const routes: { path: string; priority: string; changefreq: string; image?: string }[] = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/shop', priority: '0.9', changefreq: 'daily' },
  ...data.products.map(p => ({
    path: `/product/${p.id}`,
    priority: '0.8',
    changefreq: 'weekly',
    image: productPreviewImage(p, ORIGIN, hasUpload)
  })),
  ...data.players.map(p => ({ path: `/player/${p.slug}`, priority: '0.7', changefreq: 'weekly' })),
  ...data.teams.map(t => ({ path: `/team/${t.slug}`, priority: '0.7', changefreq: 'weekly' })),
  { path: '/journal', priority: '0.6', changefreq: 'weekly' },
  ...data.blogPosts.map(b => ({ path: `/journal/${b.slug}`, priority: '0.5', changefreq: 'monthly' })),
  { path: '/about', priority: '0.4', changefreq: 'monthly' },
  { path: '/contact', priority: '0.4', changefreq: 'monthly' }
];

function fileFor(route: string) {
  // /product/x -> dist/product/x.html (served at /product/x without a trailing-slash redirect)
  return route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, `${route.slice(1)}.html`);
}

function main() {
  const shellPath = path.join(DIST, 'index.html');
  if (!fs.existsSync(shellPath)) throw new Error('dist/index.html not found — run `vite build` first');
  const shell = fs.readFileSync(shellPath, 'utf8');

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

  console.log(`prerender: ${routes.length} pages for ${ORIGIN}`);
}

main();
