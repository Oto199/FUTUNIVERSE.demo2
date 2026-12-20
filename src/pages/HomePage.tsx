import React, { lazy, Suspense } from 'react';
import { ArrowRight, BookOpen, MessageCircle, Instagram, Layers, MapPin, Zap } from 'lucide-react';
import { Product, PlayerInfo, TeamInfo, BlogPost } from '../types';
import { ProductCard } from '../components/ProductCard';
import DriftWall, { DriftWallItem } from '../components/reactbits/DriftWall';
import { handleImageError, sanitizeImageUrl } from '../lib/imageUtils';
import { formatDaysAgo } from '../lib/dateUtils';
import { INITIAL_PRODUCTS } from '../data/initialData';
import { isBlackFridayActive } from '../lib/promo';
import { HOLIDAY_THEME_ENABLED } from '../lib/holidayTheme';
import { HolidayGiftBox } from '../components/holiday/HolidayGiftBox';

// Lazy-load heavy Black Friday showcase modules (including `motion` & canvas FluxLines) only when Black Friday is active
const Stack = lazy(() => import('../components/Stack'));
const MobileSaleShowcase = lazy(() =>
  import('../components/MobileSaleShowcase').then((m) => ({ default: m.MobileSaleShowcase }))
);
const FluxLines = lazy(() => import('../components/reactbits/FluxLines'));

interface HomePageProps {
  products: Product[];
  players: PlayerInfo[];
  teams: TeamInfo[];
  blogPosts: BlogPost[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  blogPosts,
  navigate,
  lang
}) => {
  const validProducts = Array.isArray(products) && products.length > 0 ? products : INITIAL_PRODUCTS;
  const showBlackFriday = isBlackFridayActive();

  const blackFridayProducts = showBlackFriday
    ? validProducts.filter(
        (p) =>
          p.tags?.some((t) => t.toLowerCase().includes('black friday') || t.toLowerCase().includes('sale')) ||
          (p.originalPrice && p.originalPrice > p.price) ||
          p.price === 49
      )
    : [];
  const featuredNicheProducts = validProducts.filter((p) => p.isNiche || p.isFeatured).slice(0, 8);
  const saleStackItems = showBlackFriday
    ? (blackFridayProducts.length > 0 ? blackFridayProducts : validProducts).slice(0, 12)
    : [];

  const saleStackCards = saleStackItems.map((prod) => (
    <div
      key={`sale-stack-${prod.id}`}
      className="relative w-full h-full bg-[#060609] border border-white/20 rounded-2xl overflow-hidden group shadow-2xl select-none"
    >
      <img
        src={sanitizeImageUrl(prod.imageFront)}
        alt={lang === 'ka' ? prod.titleKa : prod.titleEn}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={handleImageError}
        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent pointer-events-none" />

      <div className="absolute top-3 left-3 pointer-events-none">
        <span className="px-2.5 py-1 bg-black/90 border border-white/25 text-white text-[10px] font-bold uppercase tracking-wider rounded">
          Black Friday
        </span>
      </div>

      <div className="absolute bottom-4 left-4 right-4 space-y-1.5 text-left">
        <p className="text-[11px] font-semibold text-zinc-300">
          {lang === 'ka' ? prod.nationalTeamKa : prod.nationalTeamEn}
          {prod.kitType ? ` · ${prod.kitType}` : ''}
        </p>
        <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight line-clamp-1">
          {lang === 'ka' ? prod.titleKa : prod.titleEn}
        </h3>

        <div className="flex items-center justify-between pt-2 border-t border-white/15">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white font-display tabular-nums">
              {prod.price} ₾
            </span>
            {prod.originalPrice && (
              <span className="text-xs text-zinc-400 line-through font-mono tabular-nums">
                {prod.originalPrice} ₾
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${prod.id}`);
            }}
            className="px-3.5 py-1.5 bg-white hover:bg-zinc-200 text-zinc-950 text-xs font-bold transition rounded-lg flex items-center gap-1.5 cursor-pointer z-10"
          >
            <span>{lang === 'ka' ? 'ნახვა' : 'View'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  ));

  // Cap hero DriftWall to 15 unique jerseys (3 per column x 5 columns) so the hero stays visually rich without downloading dozens of redundant photos.
  const driftWallItems: DriftWallItem[] = validProducts.slice(0, 15).map((prod) => ({
    id: prod.id,
    image: sanitizeImageUrl(prod.imageFront),
    title: lang === 'ka' ? prod.titleKa : prod.titleEn
  }));

  return (
    <div className="space-y-16 pb-16">
      {/* HERO: 3D DRIFT WALL + CLEAN EDITORIAL OVERLAY + STATS BAR */}
      <div className="w-full">
        <div className="relative w-full overflow-hidden bg-[#06070a] border-b border-white/10">
          <div className="relative w-full h-[540px] sm:h-[640px] flex items-center justify-center">
            <DriftWall
              items={driftWallItems}
              columns={5}
              tileWidth={220}
              tileHeight={140}
              gap={20}
              tilt={16}
              turn={-14}
              perspective={1200}
              depth={120}
              speed={42}
              direction="up"
              variance={0.45}
              parallax={0.6}
              lift={64}
              fade={0.12}
              dim={0.9}
              overlayColor="transparent"
              onTileClick={(item) => {
                if (item.id) navigate(`/product/${item.id}`);
              }}
            />

            {/* Minimal editorial hero overlay */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#06070a]/90 via-[#06070a]/40 to-[#06070a]/45 flex items-center justify-center p-6 text-center z-20">
              <div className="pointer-events-auto flex flex-col items-center space-y-5 max-w-lg">
                <div className="space-y-2">
                  <h1 className="text-4xl sm:text-6xl font-extrabold text-white uppercase tracking-tight leading-none font-display drop-shadow-[0_6px_28px_rgba(0,0,0,0.8)]">
                    FUT UNIVERSE
                  </h1>
                  <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-zinc-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                    {lang === 'ka' ? 'საფეხბურთო მაისურები · თბილისი' : 'Football Jerseys · Tbilisi'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="px-7 py-3.5 bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition cursor-pointer rounded-xl shadow-2xl whitespace-nowrap"
                >
                  <span>{lang === 'ka' ? 'კატალოგი' : 'Shop Kits'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Stats Strip */}
        <div className="w-full bg-[#0a0c10] border-b border-white/10 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-4 sm:gap-8 text-center sm:text-left divide-x divide-white/10">
              <div className="space-y-0.5">
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight tabular-nums">
                  100%
                </div>
                <div className="text-xs text-zinc-400 font-medium">
                  {lang === 'ka' ? 'შემოწმებული ხარისხი' : 'Verified Quality'}
                </div>
              </div>
              <div className="space-y-0.5 pl-4 sm:pl-8">
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight">
                  {lang === 'ka' ? 'რეტრო & ახალი' : 'Retro & New'}
                </div>
                <div className="text-xs text-zinc-400 font-medium">
                  {lang === 'ka' ? 'მუდმივად განახლებადი არქივი' : 'Curated Archive'}
                </div>
              </div>
              <div className="space-y-0.5 pl-4 sm:pl-8">
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight tabular-nums">
                  24/7
                </div>
                <div className="text-xs text-zinc-400 font-medium">
                  {lang === 'ka' ? 'სწრაფი მიწოდება თბილისში' : 'Tbilisi Express Delivery'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CHRISTMAS & NEW YEAR INTERACTIVE GIFT BOX (-30% RANDOM SHIRT) */}
      {HOLIDAY_THEME_ENABLED && (
        <HolidayGiftBox products={validProducts} navigate={navigate} lang={lang} />
      )}

      {/* BLACK FRIDAY SHOWCASE (Only visible Nov 27–30) */}
      {showBlackFriday && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#050507] border border-white/15 p-6 sm:p-10 shadow-2xl">
            <div className="absolute inset-0 pointer-events-none">
              <Suspense fallback={null}>
                <FluxLines
                  colors={['#ffffff', '#e4e4e7', '#00e5ff']}
                  glow={2}
                  rimWidth={0.2}
                  lineWidth={1}
                  flowDirection="down"
                  mouseInteraction
                  clickSwirl
                  transparent
                  opacity={0.65}
                />
              </Suspense>
              <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/85 via-[#050507]/55 to-[#050507]/30" />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5 text-left">
                <p className="text-xs font-semibold text-zinc-300 tracking-wide">
                  Black Friday · {lang === 'ka' ? '27–30 ნოემბერი' : 'Nov 27–30'}
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight leading-tight font-display text-balance">
                  {lang === 'ka'
                    ? 'Black Friday — ყველა მაისური 49₾'
                    : 'Black Friday — Every Jersey 49 GEL'}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {lang === 'ka'
                    ? '27-დან 30 ნოემბრის ჩათვლით, FUT Universe-ში მთელი კოლექცია — Fan Version, Player Version და რეტრო მაისურები — ყველაფერი 49 ლარად.'
                    : 'From November 27–30, every jersey in FUT Universe — Fan Version, Player Version, and Retro Legends — is flat-priced at 49 GEL.'}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/shop?sale=true')}
                    className="px-6 py-3 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-xs uppercase tracking-wider transition flex items-center gap-2 cursor-pointer"
                  >
                    <span>{lang === 'ka' ? 'ყველა 49₾ მაისური' : 'Shop All 49 GEL Kits'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/journal/black-friday-sale-2026')}
                    className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition border border-white/15 flex items-center gap-2 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{lang === 'ka' ? 'აქციის დეტალები' : 'Sale Details'}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative flex flex-col items-center w-full">
                <Suspense fallback={null}>
                  <div className="w-full block lg:hidden">
                    <MobileSaleShowcase
                      products={saleStackItems}
                      lang={lang}
                      onSelectProduct={(id) => navigate(`/product/${id}`)}
                    />
                  </div>
                  <div className="hidden lg:flex flex-col items-center w-full">
                    <div className="w-full max-w-[340px] aspect-[4/5] relative">
                      <Stack
                        randomRotation={true}
                        sensitivity={160}
                        sendToBackOnClick={true}
                        autoplay={true}
                        autoplayDelay={3500}
                        pauseOnHover={true}
                        cards={saleStackCards}
                      />
                    </div>
                    <p className="text-xs text-zinc-400 mt-3 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'ka'
                          ? 'დააჭირეთ ან გადაფურცლეთ მაისურების სანახავად'
                          : 'Click or swipe to browse sale kits'}
                      </span>
                    </p>
                  </div>
                </Suspense>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FEATURED ARCHIVE CATALOG — Fixed crisp dark ink on light canvas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-zinc-200 pb-5">
          <div className="space-y-1.5 text-left">
            <p className="text-xs font-semibold text-[#007a91] tracking-wide">
              {lang === 'ka' ? 'შერჩეული კოლექცია' : 'Curated Archive'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 uppercase tracking-tight font-display">
              {lang === 'ka' ? 'ექსკლუზიური არქივი და ახალი კოლექცია' : 'Exclusive Archive & New Arrivals'}
            </h2>
            <p className="text-sm text-zinc-600">
              {lang === 'ka'
                ? 'მოთამაშეები და ფორმები, რომლებსაც საფეხბურთო არქივის მოყვარულები ეძებენ'
                : 'Rare player editions and classic kits available now in Tbilisi'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="px-4 py-2.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold flex items-center gap-2 transition cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>{lang === 'ka' ? 'ყველა მაისურის ნახვა' : 'View Full Catalog'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredNicheProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(id) => navigate(`/product/${id}`)}
              lang={lang}
            />
          ))}
        </div>
      </section>

      {/* EDITORIAL VALUE PROPOSITION — Cohesive light architectural cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-2xl bg-white border border-zinc-200 p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold text-[#007a91]">
                {lang === 'ka' ? 'Player Version · Fan Version · რეტრო' : 'Player Version · Fan Version · Retro'}
              </p>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 uppercase tracking-tight leading-tight font-display">
                {lang === 'ka' ? 'ექსკლუზიური საფეხბურთო მაისურები' : 'Exclusive Football Jerseys'}
              </h3>

              <p className="text-zinc-600 text-sm leading-relaxed">
                {lang === 'ka'
                  ? 'ვირცი, კობი მეინუ, ბრუნო ფერნანდეში, ხულიან ალვარესი, ფედერიკო ვალვერდე, ლუის დიაზი და ზიდანის 2006 წლის რეტრო მაისური — ოფიციალური შრიფტებით და ტურნირის პაჩებით, ადგილზე თბილისში.'
                  : 'Florian Wirtz, Kobbie Mainoo, Bruno Fernandes, Julián Álvarez, Federico Valverde, Luis Díaz, and Zidane 2006 retro — official nameprints and sleeve patches in stock in Tbilisi.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-500 font-medium pt-1">
                <span>{lang === 'ka' ? 'ოფიციალური შრიფტები' : 'Official Fonts'}</span>
                <span aria-hidden="true" className="text-zinc-300">·</span>
                <span>{lang === 'ka' ? 'ჩემპიონთა ლიგის პაჩები' : 'UCL Patches'}</span>
                <span aria-hidden="true" className="text-zinc-300">·</span>
                <span>{lang === 'ka' ? 'სუნთქვადი ქსოვილი' : 'Match-Spec Fabric'}</span>
              </div>
            </div>

            <div className="pt-5 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="px-5 py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs flex items-center gap-2 transition cursor-pointer rounded-lg whitespace-nowrap"
              >
                <span>{lang === 'ka' ? 'კატალოგის დათვალიერება' : 'View Catalog'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-medium">
                <MapPin className="w-4 h-4 text-[#007a91]" />
                <span>{lang === 'ka' ? 'თბილისი, საქართველო' : 'Tbilisi, Georgia'}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-zinc-200 p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[#007a91]">
                <Zap className="w-5 h-5" />
              </div>

              <h3 className="text-xl font-extrabold text-zinc-950 uppercase tracking-tight font-display">
                {lang === 'ka' ? 'სწრაფი მიწოდება' : 'Express Delivery'}
              </h3>

              <p className="text-zinc-600 text-sm leading-relaxed">
                {lang === 'ka'
                  ? 'შეკვეთა ბარდება იმავე დღეს თბილისში, ხოლო რეგიონებში 1–2 სამუშაო დღეში. ინდივიდუალური ჩამოტანა 14–15 დღეში.'
                  : 'Same-day delivery in Tbilisi and 1–2 business days across regions. Custom kit imports in 14–15 days.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full py-2.5 bg-zinc-100 hover:bg-zinc-200/80 border border-zinc-200 text-zinc-900 font-semibold text-xs flex items-center justify-center gap-2 transition rounded-lg cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#007a91]" />
              <span>{lang === 'ka' ? 'კონტაქტი და Instagram' : 'Contact & Instagram'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* INSTAGRAM FEED STRIP — Fixed crisp dark ink */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 [content-visibility:auto] [contain-intrinsic-size:1px_360px]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Instagram className="w-5 h-5 text-[#007a91] shrink-0" />
            <h2 className="text-lg sm:text-xl font-extrabold text-zinc-950 font-display uppercase tracking-tight">
              Instagram{' '}
              <a
                href="https://instagram.com/futt_universe"
                target="_blank"
                rel="noreferrer"
                className="text-[#007a91] hover:underline font-sans normal-case text-base font-bold ml-1"
              >
                @futt_universe
              </a>
            </h2>
          </div>
          <a
            href="https://instagram.com/futt_universe"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-zinc-700 hover:text-[#007a91] font-semibold transition whitespace-nowrap"
          >
            {lang === 'ka' ? 'გამოყევით ინსტაგრამზე →' : 'Follow on Instagram →'}
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {validProducts.slice(0, 4).map((item) => (
            <a
              key={item.id}
              href="https://instagram.com/futt_universe"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100"
            >
              <img
                src={sanitizeImageUrl(item.imageFront)}
                alt={lang === 'ka' ? item.titleKa : item.titleEn}
                loading="lazy"
                decoding="async"
                onError={handleImageError}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3.5 text-left">
                <p className="text-xs font-semibold text-white line-clamp-2">
                  {lang === 'ka' ? item.titleKa : item.titleEn}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FOOTBALL JOURNAL PREVIEWS — Clean light editorial cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 [content-visibility:auto] [contain-intrinsic-size:1px_440px]">
        <div className="flex items-end justify-between gap-4 border-b border-zinc-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#007a91]">
              {lang === 'ka' ? 'საფეხბურთო ჟურნალი' : 'Football Journal'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 uppercase tracking-tight font-display">
              {lang === 'ka' ? 'სტატიები და გიდი' : 'Articles & Guides'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/journal')}
            className="text-xs text-zinc-700 hover:text-[#007a91] font-semibold flex items-center gap-1 transition cursor-pointer whitespace-nowrap"
          >
            <span>{lang === 'ka' ? 'ყველა სტატია' : 'All Articles'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.slice(0, 3).map((post) => (
            <article
              key={post.slug}
              onClick={() => navigate(`/journal/${post.slug}`)}
              className="group bg-white border border-zinc-200 hover:border-zinc-300 rounded-2xl overflow-hidden cursor-pointer transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-900/5 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] bg-zinc-100 overflow-hidden">
                  <img
                    src={sanitizeImageUrl(post.coverImage)}
                    alt={lang === 'ka' ? post.titleKa : post.titleEn}
                    loading="lazy"
                    decoding="async"
                    onError={handleImageError}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 space-y-2.5 text-left">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="font-mono">{post.publishDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDaysAgo(post.publishDate, lang)}</span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-950 group-hover:text-[#007a91] transition-colors line-clamp-2 leading-snug">
                    {lang === 'ka' ? post.titleKa : post.titleEn}
                  </h3>
                  <p className="text-xs text-zinc-600 line-clamp-2 leading-relaxed">
                    {lang === 'ka' ? post.excerptKa : post.excerptEn}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-zinc-100 text-xs font-semibold text-zinc-900 group-hover:text-[#007a91] flex items-center justify-between transition-colors">
                <span>{lang === 'ka' ? 'სრულად წაკითხვა' : 'Read Article'}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
