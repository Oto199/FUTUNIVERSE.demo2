import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowLeft, Truck, Share2, Info, Instagram, Clock, Send, Gift, Check, X } from 'lucide-react';
import { Product, Size, PlayerInfo } from '../types';
import { ProductCard } from '../components/ProductCard';
import { handleImageError, sanitizeImageUrl } from '../lib/imageUtils';
import { HOLIDAY_THEME_ENABLED, SavedHolidayGift, getActiveGiftForProduct, loadHolidayGiftAsync } from '../lib/holidayTheme';

interface ProductPageProps {
  productId: string;
  products: Product[];
  players: PlayerInfo[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const ProductPage: React.FC<ProductPageProps> = ({
  productId,
  products,
  players,
  navigate,
  lang
}) => {
  const product = products.find(p => p.id === productId);
  const [selectedSize, setSelectedSize] = useState<Size>(product?.sizes[0] || 'M');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isCopied, setIsCopied] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeGift, setActiveGift] = useState<SavedHolidayGift | null>(() =>
    HOLIDAY_THEME_ENABLED ? getActiveGiftForProduct(productId) : null
  );

  useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0]);
    }
    setActiveImageIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (!HOLIDAY_THEME_ENABLED) {
      setActiveGift(null);
      return;
    }
    const syncGift = getActiveGiftForProduct(productId);
    setActiveGift(syncGift);
    if (!syncGift) {
      let active = true;
      loadHolidayGiftAsync().then((saved) => {
        if (active && saved && saved.productId === productId) {
          setActiveGift(saved);
        }
      });
      return () => {
        active = false;
      };
    }
  }, [productId, product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="p-8 sm:p-12 rounded-2xl bg-white border border-zinc-200 space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
            {lang === 'ka' ? 'ინდივიდუალური შეკვეთა · 14-15 დღეში' : 'Custom Orders · 14-15 Days'}
          </p>

          <div className="space-y-2.5 max-w-lg mx-auto">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950">
              {lang === 'ka' ? 'ეს მაისური მარაგში აღარ არის? ჩამოგიტანთ' : 'Kit Out of Stock? We Import on Order'}
            </h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {lang === 'ka'
                ? 'FUT Universe გთავაზობთ ნებისმიერი მაისურის ჩამოტანას 14-15 დღეში. აირჩიეთ სასურველი მოთამაშე, ნომერი და ზომა (S-4XL).'
                : 'We can import any player kit, retro classic, or club jersey and deliver it in 14-15 days with official customization.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="https://www.instagram.com/futt_universe/"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm transition inline-flex items-center gap-2"
            >
              <Instagram className="w-4 h-4" />
              <span>{lang === 'ka' ? 'შეკვეთა Instagram-ზე' : 'Order via Instagram'}</span>
            </a>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 font-semibold text-xs sm:text-sm transition inline-flex items-center gap-2"
            >
              <Send className="w-4 h-4 text-[#007a91]" />
              <span>{lang === 'ka' ? 'საკონტაქტო ფორმა' : 'Contact Form'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="px-4 py-3 rounded-xl text-zinc-600 hover:text-zinc-950 text-xs font-semibold transition"
            >
              {lang === 'ka' ? 'კატალოგში დაბრუნება' : 'Back to Catalog'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const images = Array.from(
    new Set([product.imageFront, ...(product.images || []), product.imageBack].filter(Boolean))
  ) as string[];

  const playerObj = (product.playerSlug || product.playerEn.trim())
    ? players.find(pl =>
        (product.playerSlug && pl.slug === product.playerSlug) ||
        (product.playerEn.trim() && pl.nameEn.toLowerCase().includes(product.playerEn.trim().toLowerCase()))
      )
    : undefined;

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.teamSlug === product.teamSlug || p.isNiche === product.isNiche))
    .slice(0, 4);

  const copyPageUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const displayTitle = lang === 'ka'
    ? ((product.playerKa || product.playerEn)
        ? `${product.playerKa || product.playerEn}${product.number > 0 ? ` #${product.number}` : ''} ${product.nationalTeamKa} ${product.kitType} მაისური`
        : product.titleKa)
    : ((product.playerEn || product.playerKa)
        ? `${product.playerEn || product.playerKa}${product.number > 0 ? ` #${product.number}` : ''} ${product.nationalTeamEn} ${product.kitType} Jersey`
        : product.titleEn);

  const primaryBadge = product.isWc26
    ? '2025/26 Official'
    : product.isNiche
      ? (lang === 'ka' ? 'ექსკლუზიური არქივი' : 'Exclusive Archive')
      : null;

  const descriptionText = lang === 'ka'
    ? (product.descriptionKa || product.descriptionEn)
    : (product.descriptionEn || product.descriptionKa);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-12 space-y-12">
      {/* Back Link */}
      <div>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'ka' ? 'კატალოგში დაბრუნება' : 'Back to Catalog'}</span>
        </button>
      </div>

      {/* Product Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] rounded-2xl bg-zinc-100 border border-zinc-200 overflow-hidden">
            <img
              src={sanitizeImageUrl(images[activeImageIndex] || product.imageFront)}
              alt={displayTitle}
              referrerPolicy="no-referrer"
              onError={handleImageError}
              className="w-full h-full object-cover"
            />

            {primaryBadge && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-lg text-[11px] font-semibold uppercase tracking-wider bg-zinc-950/90 text-white">
                {primaryBadge}
              </span>
            )}
          </div>

          {/* Thumbnail switcher */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                    activeImageIndex === idx
                      ? 'border-zinc-950 opacity-100'
                      : 'border-zinc-200 opacity-65 hover:opacity-100 hover:border-zinc-400'
                  }`}
                >
                  <img
                    src={sanitizeImageUrl(img)}
                    alt={`${displayTitle} — ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Title, Sizes, Direct Order CTA */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#007a91]">
              <span>{lang === 'ka' ? product.nationalTeamKa : product.nationalTeamEn}</span>
              <span className="text-zinc-300">·</span>
              <span className="text-zinc-600">{product.kitType} Kit</span>
              {product.number > 0 && (
                <>
                  <span className="text-zinc-300">·</span>
                  <span className="text-zinc-950 font-bold tabular-nums">#{product.number}</span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 leading-snug tracking-tight">
              {displayTitle}
            </h1>
          </div>

          {/* Price display */}
          <div
            className={`p-5 rounded-2xl border flex items-center justify-between gap-4 ${
              activeGift
                ? 'bg-gradient-to-r from-[#0a1d16] via-[#0e1b24] to-[#1a0d14] border-amber-300/40'
                : 'bg-white border-zinc-200'
            }`}
          >
            <div>
              {activeGift ? (
                <>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 mb-0.5">
                    <Gift className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'ka'
                        ? `საახალწლო საჩუქარი -30% (${activeGift.code})`
                        : `New Year Gift -30% (${activeGift.code})`}
                    </span>
                  </span>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-extrabold text-amber-300 tabular-nums">
                      {activeGift.salePrice} ₾
                    </span>
                    <span className="text-sm text-slate-400 line-through tabular-nums">
                      {activeGift.regularPrice} ₾
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 block">
                    {lang === 'ka' ? 'ფასი' : 'Price'}
                  </span>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    <span className="text-3xl font-extrabold text-zinc-950 tabular-nums">
                      {product.price} ₾
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-zinc-400 line-through tabular-nums">
                        {product.originalPrice} ₾
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="text-right shrink-0">
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap ${
                  activeGift ? 'text-emerald-300' : 'text-emerald-700'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{lang === 'ka' ? 'მარაგშია თბილისში' : 'In Stock Tbilisi'}</span>
              </span>
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-zinc-700 uppercase tracking-wider">
                {lang === 'ka' ? 'აირჩიეთ ზომა' : 'Select Size'}
              </span>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-[#007a91] hover:underline font-semibold inline-flex items-center gap-1"
              >
                <Info className="w-3.5 h-3.5" />
                <span>{lang === 'ka' ? 'ზომების გიდი' : 'Size Guide'}</span>
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`py-3 rounded-xl text-sm font-bold border transition ${
                    selectedSize === sz
                      ? 'bg-zinc-950 text-white border-zinc-950'
                      : 'bg-white text-zinc-800 border-zinc-300 hover:border-zinc-950'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* ORDER BUTTONS */}
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://www.instagram.com/futt_universe/"
                target="_blank"
                rel="noreferrer"
                className="py-3.5 px-4 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                <Instagram className="w-4 h-4" />
                <span>
                  {lang === 'ka'
                    ? `Instagram (${selectedSize})`
                    : `Instagram (${selectedSize})`}
                </span>
              </a>

              <a
                href="https://m.me/61590795092247"
                target="_blank"
                rel="noreferrer"
                className="py-3.5 px-4 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4 text-[#007a91]" />
                <span>
                  {lang === 'ka'
                    ? `Messenger (${selectedSize})`
                    : `Messenger (${selectedSize})`}
                </span>
              </a>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-600 px-1 pt-0.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#007a91]" />
                <span>{lang === 'ka' ? 'თბილისში 2 საათში' : '2hr Tbilisi Express'}</span>
              </span>
              <button
                type="button"
                onClick={copyPageUrl}
                className="flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 font-medium transition"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isCopied ? (lang === 'ka' ? 'დაკოპირდა' : 'Copied') : (lang === 'ka' ? 'გაზიარება' : 'Share')}</span>
              </button>
            </div>

            {/* Custom order notice */}
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 flex items-start gap-3 text-xs">
              <Clock className="w-4 h-4 text-[#007a91] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-zinc-950">
                  {lang === 'ka' ? 'გჭირდებათ სხვა ზომა (S-4XL) ან სხვა მოთამაშე?' : 'Need another size (S-4XL) or player?'}
                </p>
                <p className="text-zinc-600 leading-relaxed">
                  {lang === 'ka'
                    ? 'ჩამოგვაქვს ნებისმიერი მაისური შეკვეთით 14-15 დღეში.'
                    : 'We import any kit on custom order in 14-15 days.'}{' '}
                  <a
                    href="https://www.instagram.com/futt_universe/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#007a91] underline font-semibold"
                  >
                    {lang === 'ka' ? 'მოგვწერეთ Instagram-ზე' : 'Message on Instagram'}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Description Card */}
          {descriptionText && (
            <div className="p-5 rounded-2xl bg-white border border-zinc-200 space-y-2.5 text-sm leading-relaxed">
              <h2 className="font-bold text-zinc-950 text-sm pb-2 border-b border-zinc-100">
                {lang === 'ka' ? 'აღწერა და დეტალები' : 'Description & Details'}
              </h2>
              <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed">{descriptionText}</p>
            </div>
          )}

          {/* Player page quick link */}
          {playerObj && (
            <div className="p-4 rounded-2xl bg-white border border-zinc-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={sanitizeImageUrl(playerObj.image)}
                  alt={playerObj.nameKa}
                  onError={handleImageError}
                  className="w-10 h-10 rounded-full object-cover border border-zinc-200 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-zinc-950 truncate">
                    {lang === 'ka' ? playerObj.nameKa : playerObj.nameEn}
                  </p>
                  <p className="text-[11px] text-[#007a91] font-medium truncate">{playerObj.wc26Role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/player/${playerObj.slug}`)}
                className="px-3.5 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-xs font-semibold shrink-0 transition"
              >
                {lang === 'ka' ? 'მოთამაშის გვერდი' : 'Player Page'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Size Guide Modal */}
      {isSizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsSizeGuideOpen(false)}
        >
          <div
            className="bg-white border border-zinc-200 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-zinc-200 pb-3">
              <h3 className="text-sm font-bold text-zinc-950 uppercase tracking-wider">
                {lang === 'ka' ? 'მაისურების ზომების გიდი' : 'Jersey Size Guide'}
              </h3>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                className="p-1 text-zinc-400 hover:text-zinc-950"
                aria-label="Close size guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-zinc-700 space-y-1 tabular-nums">
              <div className="grid grid-cols-3 gap-2 bg-zinc-100 p-2.5 rounded-lg font-bold text-zinc-950">
                <span>SIZE</span>
                <span>{lang === 'ka' ? 'გულმკერდი' : 'CHEST'}</span>
                <span>{lang === 'ka' ? 'სიმაღლე' : 'HEIGHT'}</span>
              </div>
              {[
                ['S', '88–96 cm', '165–173 cm'],
                ['M', '96–104 cm', '173–180 cm'],
                ['L', '104–112 cm', '180–186 cm'],
                ['XL', '112–124 cm', '186–193 cm'],
                ['XXL', '124–136 cm', '193–200 cm'],
              ].map(([sz, chest, height]) => (
                <div key={sz} className="grid grid-cols-3 gap-2 p-2.5 border-b border-zinc-100 last:border-b-0">
                  <span className="font-bold text-zinc-950">{sz}</span>
                  <span>{chest}</span>
                  <span>{height}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-zinc-500 leading-relaxed">
              {lang === 'ka'
                ? 'მაისურები დამზადებულია სპორტული Slim-Fit / Match-Fit ჭრით. თავისუფალი სტილისთვის აირჩიეთ 1 ზომით დიდი.'
                : 'Kits are cut in an athletic Slim-Fit / Match-Fit profile. Size up one size for a looser fit.'}
            </p>
          </div>
        </div>
      )}

      {/* RELATED JERSEYS SECTION */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-8 border-t border-zinc-200">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
              {lang === 'ka' ? 'არქივიდან' : 'From the Archive'}
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-950">
              {lang === 'ka' ? 'ასევე შეიძლება დაგაინტერესოთ' : 'You Might Also Like'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelect={(id) => navigate(`/product/${id}`)}
                lang={lang}
              />
            ))}
          </div>
        </section>
      )}
      {/* Sticky Mobile Order Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-zinc-200 px-4 py-3 shadow-[0_-6px_24px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div className="min-w-0">
            <p className="text-[11px] text-zinc-500 font-medium truncate">
              {lang === 'ka' ? `ზომა: ${selectedSize}` : `Size: ${selectedSize}`}
              {activeGift ? ' · -30%' : ''}
            </p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-zinc-950 tabular-nums leading-tight">
                {activeGift ? activeGift.salePrice : product.price} ₾
              </span>
              {(activeGift ? activeGift.regularPrice : product.originalPrice) && (
                <span className="text-xs text-zinc-400 line-through tabular-nums">
                  {activeGift ? activeGift.regularPrice : product.originalPrice} ₾
                </span>
              )}
            </div>
          </div>

          <a
            href="https://www.instagram.com/futt_universe/"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs inline-flex items-center gap-2 shrink-0 transition"
          >
            <Instagram className="w-4 h-4" />
            <span>{lang === 'ka' ? `შეკვეთა (${selectedSize})` : `Order (${selectedSize})`}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
