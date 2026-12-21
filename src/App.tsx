import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SEOHead } from './components/SEOHead';
import { HomePage } from './pages/HomePage';
import { findCollection } from './lib/collections';
import { HOLIDAY_THEME_ENABLED } from './lib/holidayTheme';

import { INITIAL_PRODUCTS, INITIAL_PLAYERS, INITIAL_TEAMS, INITIAL_BLOG_POSTS } from './data/initialData';
import { Product, PlayerInfo, TeamInfo, BlogPost } from './types';
import { getCachedData, setCachedData } from './lib/storageCache';
import { endExpiredPromo, isBlackFridayActive, stripExpiredPromoText } from './lib/promo';
import { optimizeProductImages, FALLBACK_JERSEY_IMAGE, sanitizeImageUrl, isBrokenImageUrl, INLINE_SVG_JERSEY } from './lib/imageUtils';

// Route-level code splitting: only the HomePage loads initially.
// Secondary pages (including the 134KB AdminPage) are loaded on demand or prefetched gently during browser idle time.
import { CookieBanner } from './components/CookieBanner';

const loadShopPage = () => import('./pages/ShopPage');
const loadProductPage = () => import('./pages/ProductPage');
const loadPlayerLandingPage = () => import('./pages/PlayerLandingPage');
const loadTeamLandingPage = () => import('./pages/TeamLandingPage');
const loadJournalPage = () => import('./pages/JournalPage');
const loadBlogPostPage = () => import('./pages/BlogPostPage');
const loadAboutPage = () => import('./pages/AboutPage');
const loadContactPage = () => import('./pages/ContactPage');
const loadCollectionPage = () => import('./pages/CollectionPage');
const loadPrivacyPage = () => import('./pages/PrivacyPage');
const loadTermsPage = () => import('./pages/TermsPage');
const loadThankYouPage = () => import('./pages/ThankYouPage');
const loadNotFoundPage = () => import('./pages/NotFoundPage');
const loadAdminPage = () => import('./pages/AdminPage');

const ShopPage = lazy(() => loadShopPage().then(m => ({ default: m.ShopPage })));
const ProductPage = lazy(() => loadProductPage().then(m => ({ default: m.ProductPage })));
const PlayerLandingPage = lazy(() => loadPlayerLandingPage().then(m => ({ default: m.PlayerLandingPage })));
const TeamLandingPage = lazy(() => loadTeamLandingPage().then(m => ({ default: m.TeamLandingPage })));
const JournalPage = lazy(() => loadJournalPage().then(m => ({ default: m.JournalPage })));
const BlogPostPage = lazy(() => loadBlogPostPage().then(m => ({ default: m.BlogPostPage })));
const AboutPage = lazy(() => loadAboutPage().then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() => loadContactPage().then(m => ({ default: m.ContactPage })));
const CollectionPage = lazy(() => loadCollectionPage().then(m => ({ default: m.CollectionPage })));
const PrivacyPage = lazy(() => loadPrivacyPage().then(m => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => loadTermsPage().then(m => ({ default: m.TermsPage })));
const ThankYouPage = lazy(() => loadThankYouPage().then(m => ({ default: m.ThankYouPage })));
const NotFoundPage = lazy(() => loadNotFoundPage().then(m => ({ default: m.NotFoundPage })));
const AdminPage = lazy(() => loadAdminPage().then(m => ({ default: m.AdminPage })));

const HolidaySnowfall = lazy(() =>
  import('./components/holiday/HolidaySnowfall').then(m => ({ default: m.HolidaySnowfall }))
);

// Dynamic Firebase loader: visitors loading /catalog.json never download the Firestore SDK on initial page load.
const loadFirebase = () => import('./lib/firebase');

// Schedule non-urgent work when the browser is idle so it never stalls initial render.
const scheduleIdle = (cb: () => void, timeout = 1500): (() => void) => {
  if (typeof window === 'undefined') return () => {};
  const win = window as Window & {
    requestIdleCallback?: (fn: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (handle: number) => void;
  };
  if (typeof win.requestIdleCallback === 'function' && typeof win.cancelIdleCallback === 'function') {
    const id = win.requestIdleCallback(cb, { timeout });
    return () => {
      win.cancelIdleCallback?.(id);
    };
  }
  const id = window.setTimeout(cb, Math.min(timeout, 600));
  return () => window.clearTimeout(id);
};

// Clean minimal skeleton shown briefly if a lazy route chunk is still downloading
const RouteFallback: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-pulse">
    <div className="space-y-3 pb-6 border-b border-zinc-200">
      <div className="h-3 w-28 rounded bg-zinc-200" />
      <div className="h-9 w-64 max-w-full rounded-lg bg-zinc-200" />
      <div className="h-4 w-96 max-w-full rounded bg-zinc-100" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[0, 1, 2, 3].map((idx) => (
        <div key={idx} className="rounded-2xl bg-white border border-zinc-200 overflow-hidden">
          <div className="aspect-[4/3] bg-zinc-100" />
          <div className="p-4 space-y-3">
            <div className="h-3 w-24 rounded bg-zinc-100" />
            <div className="h-4 w-4/5 rounded bg-zinc-200" />
            <div className="h-5 w-16 rounded bg-zinc-200" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Set in browsers that have opened /admin: they read the live database instead of /catalog.json
const LIVE_DATA_KEY = 'fut-live-data';

// Built-in catalog with expired promo prices already restored to regular prices
const DEFAULT_PRODUCTS: Product[] = INITIAL_PRODUCTS.map(p => endExpiredPromo(p));

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname + window.location.search);
  const [lang, setLang] = useState<'ka' | 'en'>('ka');
  const [showSnowfall, setShowSnowfall] = useState(false);
  const migratedProductsRef = useRef<Set<string>>(new Set());
  const migratedBlogRef = useRef<boolean>(false);

  // Helper sanitizers for players and teams
  const sanitizePlayers = (incoming: PlayerInfo[]): PlayerInfo[] => {
    if (!Array.isArray(incoming) || incoming.length === 0) return sanitizePlayers(INITIAL_PLAYERS);
    const initialMap = new Map<string, PlayerInfo>(INITIAL_PLAYERS.map(p => [p.slug, p]));
    return incoming.map(pl => {
      const initial = initialMap.get(pl.slug);
      let img = pl.image;
      if (isBrokenImageUrl(img)) {
        img = initial?.image || INLINE_SVG_JERSEY;
      }
      return {
        ...(initial || {}),
        ...pl,
        bioEn: stripExpiredPromoText((pl.bioEn || '').replace(/in the Back to School Sale/gi, 'for Black Friday (Nov 27–30)')),
        bioKa: stripExpiredPromoText((pl.bioKa || '').replace(/Back to School Sale-ში/gi, 'Black Friday აქციაში (27–30 ნოემბერი)')),
        wc26Role: stripExpiredPromoText(pl.wc26Role),
        image: sanitizeImageUrl(img, initial?.image || INLINE_SVG_JERSEY)
      };
    });
  };

  const sanitizeTeams = (incoming: TeamInfo[]): TeamInfo[] => {
    if (!Array.isArray(incoming) || incoming.length === 0) return INITIAL_TEAMS;
    const initialMap = new Map<string, TeamInfo>(INITIAL_TEAMS.map(t => [t.slug, t]));
    return incoming.map(t => {
      const initial = initialMap.get(t.slug);
      let img = t.heroImage;
      if (isBrokenImageUrl(img)) {
        img = initial?.heroImage || INLINE_SVG_JERSEY;
      }
      return {
        ...(initial || {}),
        ...t,
        heroImage: sanitizeImageUrl(img, initial?.heroImage || INLINE_SVG_JERSEY)
      };
    });
  };

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const stored = localStorage.getItem('fut_products_v9');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hasInvalid = parsed.some((p: Product) => isBrokenImageUrl(p?.imageFront));
          if (!hasInvalid) {
            return parsed.map((p: Product) => endExpiredPromo(p));
          }
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PRODUCTS;
  });

  useEffect(() => {
    return scheduleIdle(() => {
      try {
        ['fut_products_v1', 'fut_products_v2', 'fut_products_v3', 'fut_products_v4', 'fut_products_v5', 'fut_products_v6', 'fut_products_v7', 'fut_products_v8'].forEach(k => {
          localStorage.removeItem(k);
        });
        const serialized = JSON.stringify(products);
        // Avoid blocking localStorage with multi-MB inline base64 payloads (IndexedDB already caches them async)
        if (serialized.length < 400_000) {
          localStorage.setItem('fut_products_v9', serialized);
        }
      } catch {
        // ignore quota errors
      }
    }, 1500);
  }, [products]);

  const [players, setPlayers] = useState<PlayerInfo[]>(() => {
    try {
      const stored = localStorage.getItem('fut_players_v6');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0 && !parsed.some((p: PlayerInfo) => isBrokenImageUrl(p?.image))) {
          return sanitizePlayers(parsed);
        }
      }
    } catch {
      // ignore
    }
    return sanitizePlayers(INITIAL_PLAYERS);
  });

  useEffect(() => {
    return scheduleIdle(() => {
      try {
        ['fut_players_v1', 'fut_players_v2', 'fut_players_v3', 'fut_players_v4', 'fut_players_v5'].forEach(k => localStorage.removeItem(k));
        localStorage.setItem('fut_players_v6', JSON.stringify(players));
      } catch {
        // ignore
      }
    }, 1800);
  }, [players]);

  const [teams, setTeams] = useState<TeamInfo[]>(() => {
    try {
      const stored = localStorage.getItem('fut_teams_v5');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0 && !parsed.some((t: TeamInfo) => isBrokenImageUrl(t?.heroImage))) {
          return sanitizeTeams(parsed);
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_TEAMS;
  });

  useEffect(() => {
    return scheduleIdle(() => {
      try {
        ['fut_teams_v1', 'fut_teams_v2', 'fut_teams_v3', 'fut_teams_v4'].forEach(k => localStorage.removeItem(k));
        localStorage.setItem('fut_teams_v5', JSON.stringify(teams));
      } catch {
        // ignore
      }
    }, 2000);
  }, [teams]);

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    try {
      const stored = localStorage.getItem('fut_blog_posts_v6');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hasInvalid = parsed.some((b: BlogPost) => isBrokenImageUrl(b?.coverImage));
          if (!hasInvalid) {
            return parsed;
          }
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_BLOG_POSTS;
  });

  useEffect(() => {
    return scheduleIdle(() => {
      try {
        ['fut_blog_posts_v1', 'fut_blog_posts_v2', 'fut_blog_posts_v3', 'fut_blog_posts_v4', 'fut_blog_posts_v5'].forEach(k => localStorage.removeItem(k));
        localStorage.setItem('fut_blog_posts_v6', JSON.stringify(blogPosts));
      } catch {
        // ignore
      }
    }, 2200);
  }, [blogPosts]);

  // Progressive background prefetch: after the initial page has rendered and the browser is idle,
  // gently warm up the most visited secondary pages (Catalog & Product) and holiday snowfall without slowing first paint.
  useEffect(() => {
    const cancelSnow = scheduleIdle(() => {
      if (HOLIDAY_THEME_ENABLED) setShowSnowfall(true);
    }, 900);

    const timer1 = window.setTimeout(() => {
      loadShopPage().catch(() => {});
    }, 1800);

    const timer2 = window.setTimeout(() => {
      loadProductPage().catch(() => {});
    }, 3200);

    return () => {
      cancelSnow();
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
    };
  }, []);

  // Helper to merge incoming database products: authority is always Firestore/Cloud DB.
  // Deleted products in DB must NEVER be resurrected.
  const mergeProducts = (incomingFromDb: Product[], syncToCloud = false): Product[] => {
    if (!Array.isArray(incomingFromDb) || incomingFromDb.length === 0) {
      return DEFAULT_PRODUCTS;
    }

    const initialMap = new Map<string, Product>();
    INITIAL_PRODUCTS.forEach(p => initialMap.set(p.id, p));

    const isBlackFridayPromoActive = isBlackFridayActive();

    return incomingFromDb.map(p => {
      const initial = initialMap.get(p.id);

      let bestFront = p.imageFront;
      if (isBrokenImageUrl(bestFront)) {
        bestFront = initial?.imageFront || FALLBACK_JERSEY_IMAGE;
      }
      bestFront = sanitizeImageUrl(bestFront, initial?.imageFront || FALLBACK_JERSEY_IMAGE);

      let bestBack = p.imageBack;
      if (isBrokenImageUrl(bestBack)) {
        bestBack = initial?.imageBack || undefined;
      }
      if (bestBack) {
        bestBack = sanitizeImageUrl(bestBack, initial?.imageBack);
      }

      let rawImages = Array.isArray(p.images) && p.images.length > 0 ? p.images : (initial?.images || [bestFront]);
      if (rawImages.some(img => isBrokenImageUrl(img)) && initial?.images) {
        rawImages = initial.images;
      }
      const sanitizedImages = rawImages.map(img => sanitizeImageUrl(img, bestFront));

      let mergedProd: Product = {
        ...(initial || {}),
        ...p,
        imageFront: bestFront,
        imageBack: bestBack,
        images: sanitizedImages
      };

      const hasLegacyBackToSchool =
        /back\s*to\s*school/i.test(mergedProd.descriptionKa || '') ||
        /back\s*to\s*school/i.test(mergedProd.descriptionEn || '') ||
        (mergedProd.tags || []).some(t => /back\s*to\s*school/i.test(t));

      const needsBlackFridayPriceUpdate = isBlackFridayPromoActive && mergedProd.price !== 49;

      if (hasLegacyBackToSchool || needsBlackFridayPriceUpdate) {
        const regularPrice =
          mergedProd.originalPrice && mergedProd.originalPrice > 49
            ? mergedProd.originalPrice
            : mergedProd.price > 49
              ? mergedProd.price
              : initial?.originalPrice || 55;

        const cleanDescKa = (mergedProd.descriptionKa || '')
          .replace(/\(BACK TO SCHOOL SALE!\)/gi, '(BLACK FRIDAY • 27–30 ნოემბერი!)')
          .replace(/\(ფასდაკლება!\)/gi, '(BLACK FRIDAY • 27–30 ნოემბერი!)')
          .replace(/\b(55|59|67|75)₾/g, '49₾');

        const cleanDescEn = (mergedProd.descriptionEn || '')
          .replace(/\(BACK TO SCHOOL SALE!\)/gi, '(BLACK FRIDAY • Nov 27–30!)')
          .replace(/\(Sale!\)/gi, '(BLACK FRIDAY • Nov 27–30!)')
          .replace(/\b(55|59|67|75)\s*GEL/gi, '49 GEL');

        const cleanTags = Array.from(
          new Set([
            ...(mergedProd.tags || []).filter(t => !/back\s*to\s*school/i.test(t)),
            'Black Friday',
            'Sale'
          ])
        );

        mergedProd = {
          ...mergedProd,
          price: 49,
          originalPrice: regularPrice,
          descriptionKa: cleanDescKa.includes('BLACK FRIDAY')
            ? cleanDescKa
            : cleanDescKa.replace(/49₾/, '49₾ (BLACK FRIDAY • 27–30 ნოემბერი!)'),
          descriptionEn: cleanDescEn.includes('BLACK FRIDAY')
            ? cleanDescEn
            : cleanDescEn.replace(/49 GEL/, '49 GEL (BLACK FRIDAY • Nov 27–30!)'),
          tags: cleanTags
        };

        if (syncToCloud && !migratedProductsRef.current.has(mergedProd.id)) {
          migratedProductsRef.current.add(mergedProd.id);
          loadFirebase()
            .then(({ dbUpdateProduct }) =>
              dbUpdateProduct(mergedProd.id, {
                price: mergedProd.price,
                originalPrice: mergedProd.originalPrice,
                descriptionKa: mergedProd.descriptionKa,
                descriptionEn: mergedProd.descriptionEn,
                tags: mergedProd.tags
              })
            )
            .catch(() => {});
        }
      }

      if (!mergedProd.originalPrice || (mergedProd.price && mergedProd.originalPrice <= mergedProd.price)) {
        delete mergedProd.originalPrice;
      }

      return endExpiredPromo(mergedProd);
    });
  };

  const mergeBlogPosts = (incomingFromDb: BlogPost[], syncToCloud = false): BlogPost[] => {
    const map = new Map<string, BlogPost>();

    INITIAL_BLOG_POSTS.forEach(bp => map.set(bp.slug, bp));

    let hadLegacyBackToSchool = false;

    if (Array.isArray(incomingFromDb)) {
      incomingFromDb.forEach(bp => {
        if (bp.slug === 'back-to-school-sale-2026') {
          hadLegacyBackToSchool = true;
          return;
        }
        if (bp.slug) {
          const existing = map.get(bp.slug);
          let cover = bp.coverImage;
          if (isBrokenImageUrl(cover) || cover === '/back-to-school-poster.jpg') {
            cover = existing?.coverImage || '/black-friday-poster.jpg';
          }
          map.set(bp.slug, {
            ...(existing || {}),
            ...bp,
            coverImage: sanitizeImageUrl(cover, existing?.coverImage || '/black-friday-poster.jpg')
          });
        }
      });
    }

    if (syncToCloud && hadLegacyBackToSchool && !migratedBlogRef.current) {
      migratedBlogRef.current = true;
      loadFirebase()
        .then(({ dbDeleteBlogPost, dbAddBlogPost }) => {
          dbDeleteBlogPost('back-to-school-sale-2026').catch(() => {});
          const bfPost = INITIAL_BLOG_POSTS.find(b => b.slug === 'black-friday-sale-2026');
          if (bfPost) {
            dbAddBlogPost(bfPost).catch(() => {});
          }
        })
        .catch(() => {});
    }

    return Array.from(map.values());
  };

  // 1. Local IndexedDB cache for an instant first paint
  useEffect(() => {
    getCachedData<Product[]>('products').then(cached => {
      if (Array.isArray(cached) && cached.length > 0) {
        const hasInvalid = cached.some((p: Product) => isBrokenImageUrl(p?.imageFront));
        if (!hasInvalid) {
          setProducts(mergeProducts(cached));
        }
      }
    });
    getCachedData<BlogPost[]>('blogPosts').then(cached => {
      if (Array.isArray(cached) && cached.length > 0) {
        const hasInvalid = cached.some((b: BlogPost) => isBrokenImageUrl(b?.coverImage));
        if (!hasInvalid) {
          setBlogPosts(mergeBlogPosts(cached));
        }
      }
    });
    getCachedData<PlayerInfo[]>('players').then(cached => {
      if (Array.isArray(cached) && cached.length > 0) {
        const hasInvalid = cached.some((pl: PlayerInfo) => isBrokenImageUrl(pl?.image));
        if (!hasInvalid) {
          setPlayers(sanitizePlayers(cached));
        }
      }
    });
    getCachedData<TeamInfo[]>('teams').then(cached => {
      if (Array.isArray(cached) && cached.length > 0) {
        const hasInvalid = cached.some((t: TeamInfo) => isBrokenImageUrl(t?.heroImage));
        if (!hasInvalid) {
          setTeams(sanitizeTeams(cached));
        }
      }
    });
  }, []);

  // 2. Catalog data source.
  // Visitors load /catalog.json first (zero Firestore reads, zero Firebase SDK download).
  // Only admin browsers or environments without /catalog.json dynamically import Firebase.
  const isAdminRoute = currentPath.startsWith('/admin');
  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};

    const applyProducts = (data: Product[], live: boolean) => {
      if (cancelled || !Array.isArray(data)) return;
      const merged = mergeProducts(data, live);
      setProducts(merged);
      setCachedData('products', merged);
    };
    const applyPlayers = (data: PlayerInfo[]) => {
      if (cancelled || !Array.isArray(data) || data.length === 0) return;
      const sanitized = sanitizePlayers(data);
      setPlayers(sanitized);
      setCachedData('players', sanitized);
    };
    const applyTeams = (data: TeamInfo[]) => {
      if (cancelled || !Array.isArray(data) || data.length === 0) return;
      const sanitized = sanitizeTeams(data);
      setTeams(sanitized);
      setCachedData('teams', sanitized);
    };
    const applyBlogPosts = (data: BlogPost[], live: boolean) => {
      if (cancelled || !Array.isArray(data)) return;
      const merged = mergeBlogPosts(data, live);
      setBlogPosts(merged);
      setCachedData('blogPosts', merged);
    };

    const subscribeLive = () => {
      loadFirebase()
        .then(({ subscribeProducts, subscribePlayers, subscribeTeams, subscribeBlogPosts }) => {
          if (cancelled) return;
          const unsubs = [
            subscribeProducts(data => applyProducts(data, true)),
            subscribePlayers(applyPlayers),
            subscribeTeams(applyTeams),
            subscribeBlogPosts(data => applyBlogPosts(data, true))
          ];
          unsubscribe = () => unsubs.forEach(u => u());
        })
        .catch(() => {});
    };

    let liveForThisBrowser = false;
    try {
      if (isAdminRoute) localStorage.setItem(LIVE_DATA_KEY, '1');
      liveForThisBrowser = localStorage.getItem(LIVE_DATA_KEY) === '1';
    } catch {
      liveForThisBrowser = isAdminRoute;
    }

    if (liveForThisBrowser) {
      subscribeLive();
    } else {
      fetch('/catalog.json', { cache: 'no-cache' })
        .then(res => {
          if (!res.ok) throw new Error(`catalog.json: ${res.status}`);
          return res.json();
        })
        .then((catalog: { products?: Product[]; players?: PlayerInfo[]; teams?: TeamInfo[]; blogPosts?: BlogPost[] }) => {
          if (!Array.isArray(catalog.products) || catalog.products.length === 0) throw new Error('catalog.json is empty');
          applyProducts(catalog.products, false);
          applyPlayers(catalog.players || []);
          applyTeams(catalog.teams || []);
          applyBlogPosts(catalog.blogPosts || [], false);
        })
        .catch(() => {
          if (!cancelled) subscribeLive();
        });
    }

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [isAdminRoute]);

  // Sync browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname + window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add Product handler (Firestore + API + Local State)
  const handleAddProduct = async (newProdData: Partial<Product>) => {
    try {
      const playerEnVal = typeof newProdData.playerEn === 'string' ? newProdData.playerEn.trim() : '';
      const playerKaVal = typeof newProdData.playerKa === 'string' ? newProdData.playerKa.trim() : '';
      const hasPlayer = Boolean(playerEnVal || playerKaVal);
      const rawNumber = Number(newProdData.number);

      const newProd: Product = {
        id: `prod-${Date.now()}`,
        titleKa: newProdData.titleKa || 'ახალი მაისური',
        titleEn: newProdData.titleEn || 'New Jersey',
        playerSlug: hasPlayer ? (newProdData.playerSlug || playerEnVal.toLowerCase().replace(/\s+/g, '-')) : '',
        playerKa: playerKaVal,
        playerEn: playerEnVal,
        number: hasPlayer && !Number.isNaN(rawNumber) ? rawNumber : 0,
        nationalTeamKa: newProdData.nationalTeamKa || 'საქართველო',
        nationalTeamEn: newProdData.nationalTeamEn || 'Georgia',
        teamSlug: newProdData.teamSlug || 'georgia',
        clubKa: newProdData.clubKa || '',
        clubEn: newProdData.clubEn || '',
        category: newProdData.category || 'Jersey',
        kitType: newProdData.kitType || 'Fan Version',
        sizes: Array.isArray(newProdData.sizes) && newProdData.sizes.length > 0 ? newProdData.sizes : ['L'],
        price: Number(newProdData.price) || 55,
        originalPrice: newProdData.originalPrice ? Number(newProdData.originalPrice) : undefined,
        isFeatured: Boolean(newProdData.isFeatured),
        isWc26: Boolean(newProdData.isWc26),
        isNiche: Boolean(newProdData.isNiche),
        imageFront: sanitizeImageUrl(newProdData.imageFront, FALLBACK_JERSEY_IMAGE),
        imageBack: newProdData.imageBack ? sanitizeImageUrl(newProdData.imageBack) : '',
        images: newProdData.images || [sanitizeImageUrl(newProdData.imageFront, FALLBACK_JERSEY_IMAGE)],
        descriptionKa: newProdData.descriptionKa || 'FUT Universe-ის ახალი ექსპონატი.',
        descriptionEn: newProdData.descriptionEn || 'New addition to FUT Universe library.',
        inStock: true,
        releaseYear: 2026,
        tags: newProdData.tags || ['WC26', 'Jersey']
      };

      const optimizedProd = await optimizeProductImages(newProd);
      setProducts(prev => [optimizedProd, ...prev]);

      const { dbAddProduct } = await loadFirebase();
      await dbAddProduct(optimizedProd);

      try {
        const apiRes = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer shotarameqeni' },
          body: JSON.stringify({ ...optimizedProd, adminSecret: 'shotarameqeni' })
        });
        if (apiRes.ok) {
          const persistedProd = await apiRes.json();
          setProducts(prev => prev.map(p => p.id === optimizedProd.id ? persistedProd : p));
        }
      } catch (e) {
        console.warn('Server sync error on add:', e);
      }
    } catch (e) {
      console.error('Failed to add product:', e);
    }
  };

  // Delete Product handler
  const handleDeleteProduct = async (productId: string) => {
    try {
      setProducts(prev => prev.filter(p => p.id !== productId));
      const { dbDeleteProduct } = await loadFirebase();
      await dbDeleteProduct(productId);
      fetch(`/api/products/${productId}`, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer shotarameqeni', 'x-admin-secret': 'shotarameqeni' }
      }).catch(() => {});
    } catch (e) {
      console.error('Failed to delete product:', e);
    }
  };

  // Update Product handler
  const handleUpdateProduct = async (productId: string, updatedData: Partial<Product>) => {
    try {
      const optimizedData = await optimizeProductImages(updatedData);
      setProducts(prev => prev.map(p => p.id === productId ? { ...p, ...optimizedData } as Product : p));
      const { dbUpdateProduct } = await loadFirebase();
      await dbUpdateProduct(productId, optimizedData);
      try {
        const apiRes = await fetch(`/api/products/${productId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer shotarameqeni' },
          body: JSON.stringify({ ...optimizedData, adminSecret: 'shotarameqeni' })
        });
        if (apiRes.ok) {
          const persistedProd = await apiRes.json();
          setProducts(prev => prev.map(p => p.id === productId ? persistedProd : p));
        }
      } catch (e) {
        console.warn('Server sync error on update:', e);
      }
    } catch (e) {
      console.error('Failed to update product:', e);
    }
  };

  // Add Blog Post handler
  const handleAddBlogPost = async (newPostData: Partial<BlogPost>) => {
    try {
      const newPost: BlogPost = {
        slug: newPostData.slug || `post-${Date.now()}`,
        titleKa: newPostData.titleKa || '',
        titleEn: newPostData.titleEn || '',
        excerptKa: newPostData.excerptKa || '',
        excerptEn: newPostData.excerptEn || '',
        contentKa: newPostData.contentKa || '',
        contentEn: newPostData.contentEn || '',
        publishDate: new Date().toISOString().split('T')[0],
        readTime: '4 წუთი',
        coverImage: sanitizeImageUrl(newPostData.coverImage, INLINE_SVG_JERSEY),
        author: 'FUT Universe Editorial',
        tags: newPostData.tags || ['FUT Universe', 'Georgia'],
        relatedPlayerSlugs: newPostData.relatedPlayerSlugs || []
      };

      const { dbAddBlogPost } = await loadFirebase();
      await dbAddBlogPost(newPost);

      setBlogPosts(prev => [newPost, ...prev.filter(b => b.slug !== newPost.slug)]);

      fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newPost, adminSecret: 'shotarameqeni' })
      }).catch(() => {});
    } catch (e) {
      console.error('Failed to add blog post:', e);
    }
  };

  // Update Blog Post handler
  const handleUpdateBlogPost = async (slug: string, updatedData: Partial<BlogPost>) => {
    try {
      setBlogPosts(prev => prev.map(b => b.slug === slug ? { ...b, ...updatedData } as BlogPost : b));
      const { dbUpdateBlogPost } = await loadFirebase();
      await dbUpdateBlogPost(slug, updatedData);
    } catch (e) {
      console.error('Failed to update blog post:', e);
    }
  };

  // Delete Blog Post handler
  const handleDeleteBlogPost = async (slug: string) => {
    try {
      setBlogPosts(prev => prev.filter(b => b.slug !== slug));
      const { dbDeleteBlogPost } = await loadFirebase();
      await dbDeleteBlogPost(slug);
    } catch (e) {
      console.error('Failed to delete blog post:', e);
    }
  };

  // Route parser
  const pathWithoutQuery = currentPath.split('?')[0];
  const urlParams = new URLSearchParams(currentPath.split('?')[1] || '');

  let pageContent: React.ReactNode = null;

  if (pathWithoutQuery === '/' || pathWithoutQuery === '') {
    pageContent = (
      <HomePage
        products={products}
        players={players}
        teams={teams}
        blogPosts={blogPosts}
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery === '/shop') {
    const isWc26Only = urlParams.get('wc26') === 'true';
    const isOnSaleOnly = urlParams.get('sale') === 'true';
    const playerParam = urlParams.get('player') || 'all';
    const teamParam = urlParams.get('team') || 'all';
    pageContent = (
      <ShopPage
        products={products}
        players={players}
        teams={teams}
        navigate={navigate}
        lang={lang}
        initialFilter={{ isWc26Only, isOnSaleOnly, player: playerParam, nationalTeam: teamParam }}
      />
    );
  } else if (pathWithoutQuery.startsWith('/product/')) {
    const id = pathWithoutQuery.replace('/product/', '');
    pageContent = (
      <ProductPage
        productId={id}
        products={products}
        players={players}
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery.startsWith('/player/') || pathWithoutQuery.startsWith('/მაისური/')) {
    const slug = pathWithoutQuery.replace('/player/', '').replace('/მაისური/', '');
    pageContent = (
      <PlayerLandingPage
        playerSlug={slug}
        players={players}
        products={products}
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery.startsWith('/team/') || pathWithoutQuery.startsWith('/გუნდი/')) {
    const slug = pathWithoutQuery.replace('/team/', '').replace('/გუნდი/', '');
    pageContent = (
      <TeamLandingPage
        teamSlug={slug}
        teams={teams}
        products={products}
        players={players}
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery.startsWith('/collection/') && findCollection(pathWithoutQuery.replace('/collection/', ''))) {
    pageContent = (
      <CollectionPage
        collection={findCollection(pathWithoutQuery.replace('/collection/', ''))!}
        products={products}
        players={players}
        teams={teams}
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery === '/journal') {
    pageContent = (
      <JournalPage
        blogPosts={blogPosts}
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery.startsWith('/journal/')) {
    const slug = pathWithoutQuery.replace('/journal/', '');
    pageContent = (
      <BlogPostPage
        postSlug={slug}
        blogPosts={blogPosts}
        players={players}
        products={products}
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery === '/about') {
    pageContent = (
      <AboutPage
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery === '/contact') {
    pageContent = (
      <ContactPage
        lang={lang}
        navigate={navigate}
      />
    );
  } else if (pathWithoutQuery === '/privacy') {
    pageContent = (
      <PrivacyPage
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery === '/terms') {
    pageContent = (
      <TermsPage
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery === '/thank-you') {
    pageContent = (
      <ThankYouPage
        navigate={navigate}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery === '/admin') {
    pageContent = (
      <AdminPage
        products={products}
        blogPosts={blogPosts}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        onAddBlogPost={handleAddBlogPost}
        onUpdateBlogPost={handleUpdateBlogPost}
        onDeleteBlogPost={handleDeleteBlogPost}
        lang={lang}
      />
    );
  } else if (pathWithoutQuery === '/sitemap.xml') {
    const baseUrl = 'https://futuniverse.netlify.app';
    const staticPages = ['/', '/shop', '/about', '/contact', '/journal', '/privacy', '/terms'];
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    staticPages.forEach(p => {
      xml += `  <url>\n    <loc>${baseUrl}${p}</loc>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n`;
    });
    players.forEach(pl => {
      xml += `  <url>\n    <loc>${baseUrl}/player/${pl.slug}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
    });
    teams.forEach(t => {
      xml += `  <url>\n    <loc>${baseUrl}/team/${t.slug}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
    });
    products.forEach(pr => {
      xml += `  <url>\n    <loc>${baseUrl}/product/${pr.id}</loc>\n    <changefreq>daily</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
    });
    blogPosts.forEach(b => {
      xml += `  <url>\n    <loc>${baseUrl}/journal/${b.slug}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
    });
    xml += `</urlset>`;

    return (
      <div className="min-h-screen bg-[#1e1e1e] text-[#d4d4d4] font-mono text-xs sm:text-sm p-4 sm:p-6">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-700 text-xs font-sans">
            <div className="flex items-center space-x-3">
              <span className="px-2 py-0.5 rounded bg-[#008ba3] text-white font-semibold">XML Sitemap</span>
              <span className="text-zinc-400">https://futuniverse.netlify.app/sitemap.xml</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => navigator.clipboard?.writeText(xml)}
                className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-600 transition cursor-pointer"
              >
                Copy XML
              </button>
              <button
                onClick={() => navigate('/')}
                className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-600 transition cursor-pointer"
              >
                ← Back to Site
              </button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap break-all leading-relaxed select-all bg-[#141414] p-4 rounded-lg border border-zinc-800 overflow-x-auto">
            {xml}
          </pre>
        </div>
      </div>
    );
  } else if (pathWithoutQuery === '/robots.txt') {
    const robotsTxt = `User-agent: *\nAllow: /\nSitemap: https://futuniverse.netlify.app/sitemap.xml\n`;
    return (
      <div className="min-h-screen bg-[#1e1e1e] text-[#d4d4d4] font-mono text-xs sm:text-sm p-4 sm:p-6">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-700 text-xs font-sans">
            <div className="flex items-center space-x-3">
              <span className="px-2 py-0.5 rounded bg-[#008ba3] text-white font-semibold">robots.txt</span>
              <span className="text-zinc-400">https://futuniverse.netlify.app/robots.txt</span>
            </div>
            <button
              onClick={() => navigate('/')}
              className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-600 transition cursor-pointer"
            >
              ← Back to Site
            </button>
          </div>
          <pre className="whitespace-pre-wrap break-all leading-relaxed select-all bg-[#141414] p-4 rounded-lg border border-zinc-800">
            {robotsTxt}
          </pre>
        </div>
      </div>
    );
  } else {
    pageContent = (
      <NotFoundPage
        navigate={navigate}
        lang={lang}
      />
    );
  }

  const isHolidayActive = HOLIDAY_THEME_ENABLED && pathWithoutQuery !== '/admin';

  return (
    <div
      className={`${
        isHolidayActive ? 'holiday-theme' : 'bg-[#fcfcfd]'
      } min-h-screen text-zinc-900 flex flex-col justify-between font-sans selection:bg-[#00e5ff] selection:text-black`}
    >
      {isHolidayActive && showSnowfall && (
        <Suspense fallback={null}>
          <HolidaySnowfall />
        </Suspense>
      )}
      <SEOHead
        currentPath={currentPath}
        lang={lang}
        products={products}
        players={players}
        teams={teams}
        blogPosts={blogPosts}
      />
      <Navbar
        currentPath={pathWithoutQuery}
        navigate={navigate}
        lang={lang}
        setLang={setLang}
        products={products}
        players={players}
        teams={teams}
      />

      <main className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          {pageContent}
        </Suspense>
      </main>

      <Footer
        navigate={navigate}
        lang={lang}
        players={players}
        teams={teams}
      />

      {pathWithoutQuery !== '/admin' && (
        <CookieBanner
          lang={lang}
          navigate={navigate}
          elevatedOnMobile={pathWithoutQuery.startsWith('/product/')}
        />
      )}
    </div>
  );
}
