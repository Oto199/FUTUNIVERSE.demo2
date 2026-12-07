/**
 * Loads the catalog for the prerender: the live Firestore data (what visitors see),
 * merged the same way the app merges it, with the built-in catalog as fallback.
 * Read-only: this never writes to the database.
 */
import fs from 'node:fs';
import path from 'node:path';
import { initializeApp } from 'firebase/app';
import { initializeFirestore, collection, getDocs, terminate } from 'firebase/firestore';
import { INITIAL_PRODUCTS, INITIAL_PLAYERS, INITIAL_TEAMS, INITIAL_BLOG_POSTS } from '../src/data/initialData';
import { endExpiredPromo, stripExpiredPromoText } from '../src/lib/promo';
import type { SeoData } from '../src/lib/seo';
import type { Product, PlayerInfo, TeamInfo, BlogPost } from '../src/types';

const TIMEOUT_MS = 45_000;

async function readLive(root: string) {
  const cfg = JSON.parse(fs.readFileSync(path.join(root, 'firebase-applet-config.json'), 'utf8'));
  const app = initializeApp(cfg, 'prerender');
  const db = initializeFirestore(app, { experimentalForceLongPolling: true }, cfg.firestoreDatabaseId || undefined);
  const read = async <T>(name: string) => (await getDocs(collection(db, name))).docs.map(d => d.data() as T);
  try {
    const [products, players, teams, blogPosts] = await Promise.all([
      read<Product>('products'),
      read<PlayerInfo>('players'),
      read<TeamInfo>('teams'),
      read<BlogPost>('blogPosts')
    ]);
    return { products, players, teams, blogPosts };
  } finally {
    terminate(db).catch(() => {});
  }
}

function merge(live: Awaited<ReturnType<typeof readLive>> | null) {
  const initialProducts = new Map(INITIAL_PRODUCTS.map(p => [p.id, p]));
  const initialPlayers = new Map(INITIAL_PLAYERS.map(p => [p.slug, p]));

  // The database is the authority for products: deleted ones stay deleted
  const products = (live?.products.length ? live.products : INITIAL_PRODUCTS).map(p =>
    endExpiredPromo({ ...(initialProducts.get(p.id) || {}), ...p } as Product)
  );

  const players = (live?.players.length ? live.players : INITIAL_PLAYERS).map(p => {
    const merged = { ...(initialPlayers.get(p.slug) || {}), ...p } as PlayerInfo;
    return {
      ...merged,
      bioKa: stripExpiredPromoText(merged.bioKa),
      bioEn: stripExpiredPromoText(merged.bioEn),
      wc26Role: stripExpiredPromoText(merged.wc26Role)
    };
  });

  const teams = live?.teams.length ? live.teams : INITIAL_TEAMS;

  // Same as the app: built-in posts, overlaid by the database, without the removed Back to School post
  const posts = new Map(INITIAL_BLOG_POSTS.map(b => [b.slug, b]));
  for (const b of live?.blogPosts || []) {
    if (b.slug && b.slug !== 'back-to-school-sale-2026') posts.set(b.slug, { ...(posts.get(b.slug) || {}), ...b } as BlogPost);
  }

  return { products, players, teams, blogPosts: Array.from(posts.values()) } satisfies SeoData;
}

export type LiveCatalog = Awaited<ReturnType<typeof readLive>>;

/** data: merged as the app shows it (for page content). live: the raw database documents, or null if unreadable. */
export async function loadCatalog(root: string): Promise<{ data: SeoData; source: 'live' | 'built-in'; live: LiveCatalog | null }> {
  try {
    const live = await Promise.race([
      readLive(root),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error(`timed out after ${TIMEOUT_MS / 1000}s`)), TIMEOUT_MS))
    ]);
    if (!live.products.length) throw new Error('database returned no products');
    return { data: merge(live), source: 'live', live };
  } catch (e) {
    console.warn(`prerender: could not read the live database (${(e as Error).message}); using the built-in catalog`);
    return { data: merge(null), source: 'built-in', live: null };
  }
}
