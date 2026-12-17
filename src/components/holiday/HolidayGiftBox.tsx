import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check, Copy, Gift, Instagram, Snowflake } from 'lucide-react';
import type { Product } from '../../types';
import { handleImageError, sanitizeImageUrl } from '../../lib/imageUtils';
import {
  HOLIDAY_THEME_ENABLED,
  SavedHolidayGift,
  generateHolidayGiftCode,
  getHolidaySalePrice,
  pickRandomHolidayProduct,
  saveHolidayGift
} from '../../lib/holidayTheme';
import {
  GiftBoxStyleConfig,
  WinterfestGiftSvg,
  pickRandomBoxStyle
} from './WinterfestGiftSvg';

interface HolidayGiftBoxProps {
  products: Product[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

type BoxPhase = 'idle' | 'shaking' | 'revealed';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  size: number;
  shape: 'rect' | 'circle' | 'star';
  delay: number;
}

function createConfettiBurst(colors: string[]): ConfettiPiece[] {
  return Array.from({ length: 34 }, (_, i) => {
    const angle = (i / 34) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
    const distance = 85 + Math.random() * 130;
    const shapes: Array<'rect' | 'circle' | 'star'> = ['rect', 'circle', 'star'];
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - 42,
      rotate: (Math.random() - 0.5) * 640,
      color: colors[i % colors.length],
      size: 6 + Math.random() * 7,
      shape: shapes[i % shapes.length],
      delay: Math.random() * 0.09
    };
  });
}

export const HolidayGiftBox: React.FC<HolidayGiftBoxProps> = ({ products, navigate, lang }) => {
  const [boxStyle] = useState<GiftBoxStyleConfig>(() => pickRandomBoxStyle());
  const [phase, setPhase] = useState<BoxPhase>('idle');
  const [wonProduct, setWonProduct] = useState<Product | null>(null);
  const [giftInfo, setGiftInfo] = useState<SavedHolidayGift | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showBackImg, setShowBackImg] = useState(false);

  const confettiPieces = useMemo(
    () => createConfettiBurst(boxStyle.confetti),
    [burstKey, boxStyle.confetti]
  );

  if (!HOLIDAY_THEME_ENABLED || products.length === 0) return null;

  const triggerPop = () => {
    if (phase !== 'idle') return;

    const picked = pickRandomHolidayProduct(products);
    if (!picked) return;

    const regularPrice =
      picked.originalPrice && picked.originalPrice > picked.price
        ? picked.originalPrice
        : picked.price;
    const salePrice = getHolidaySalePrice(regularPrice);
    const nextGift: SavedHolidayGift = {
      productId: picked.id,
      code: generateHolidayGiftCode(picked.id),
      discountPct: 30,
      regularPrice,
      salePrice,
      unlockedAt: Date.now()
    };

    setPhase('shaking');
    setShowBackImg(false);
    setCopiedCode(false);

    window.setTimeout(() => {
      setWonProduct(picked);
      setGiftInfo(nextGift);
      saveHolidayGift(nextGift);
      setBurstKey((k) => k + 1);
      setPhase('revealed');
    }, 660);
  };

  const handleCopyCode = () => {
    if (!giftInfo || !wonProduct) return;
    const title = lang === 'ka' ? wonProduct.titleKa : wonProduct.titleEn;
    const msg = `${giftInfo.code} — ${title} (-30%: ${giftInfo.salePrice} GEL)`;
    navigator.clipboard?.writeText(msg).catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  const handleInstagramClaim = () => {
    if (giftInfo && wonProduct) {
      const title = lang === 'ka' ? wonProduct.titleKa : wonProduct.titleEn;
      const msg =
        lang === 'ka'
          ? `გამარჯობა! საახალწლო საჩუქარში მოვიგე -30%: ${title} (${giftInfo.salePrice}₾, კოდი: ${giftInfo.code})`
          : `Hi! I opened the New Year 30% gift for ${title} (${giftInfo.salePrice} GEL, code: ${giftInfo.code})`;
      navigator.clipboard?.writeText(msg).catch(() => {});
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2500);
    }
  };

  const displayImage =
    wonProduct && showBackImg && wonProduct.imageBack
      ? wonProduct.imageBack
      : wonProduct?.imageFront;

  return (
    <section
      aria-label={lang === 'ka' ? 'საახალწლო საჩუქარი -30%' : 'New Year Mystery Gift 30% Off'}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071a12] via-[#0c1d18] to-[#121318] border border-emerald-400/25 shadow-2xl">
        {/* Warm Winterfest lodge ambient lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 w-80 h-80 rounded-full bg-emerald-500/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-8 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl"
        />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 space-y-4 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-semibold text-emerald-300 tracking-wide">
              <Snowflake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{lang === 'ka' ? 'შობა-ახალი წელი 2027' : 'Christmas & New Year 2027'}</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-amber-300 font-bold">-30%</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.02] text-balance font-display uppercase">
              {phase === 'revealed'
                ? lang === 'ka'
                  ? 'შენი საახალწლო საჩუქარი გახსნილია'
                  : 'Your New Year Gift Is Unlocked'
                : lang === 'ka'
                ? 'გახსენი საახალწლო საჩუქარი — -30%'
                : 'Open Your New Year Present — 30% Off'}
            </h2>

            <p className="text-sm text-zinc-300 leading-relaxed max-w-md mx-auto lg:mx-0">
              {phase === 'revealed'
                ? lang === 'ka'
                  ? 'შეინახე შენი უნიკალური კოდი და გამოგვიგზავნე Instagram-ზე, რომ მიიღო ეს მაისური 30%-იანი ფასდაკლებით.'
                  : 'Copy your gift code and message us on Instagram to claim this jersey with your 30% holiday discount.'
                : lang === 'ka'
                ? 'დააჭირე საჩუქარს — გახსნისთანავე შემთხვევითად ამოვა ერთი მაისური ჩვენი კოლექციიდან 30%-იანი ფასდაკლებით.'
                : 'Click the present to unwrap a random jersey from our collection with an instant 30% holiday sale.'}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs text-zinc-400 pt-1">
              <span>{lang === 'ka' ? '1 საჩუქარი თითო მომხმარებელზე' : '1 Mystery Gift Per Visitor'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'ka' ? '-30% მყისიერად' : 'Instant 30% Off'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'ka' ? 'თბილისში მარაგშია' : 'In Stock Tbilisi'}</span>
            </div>
          </div>

          {/* Right Interactive Fortnite-Style Gift Box / Revealed Shirt Column */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-[290px] relative">
            {/* Golden-white unboxing flash + confetti burst */}
            <AnimatePresence>
              {burstKey > 0 && phase === 'revealed' && (
                <div
                  key={`burst-${burstKey}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-30"
                >
                  {/* Radial flash ring */}
                  <motion.div
                    initial={{ scale: 0.25, opacity: 0.95 }}
                    animate={{ scale: 2.3, opacity: 0 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute w-40 h-40 rounded-full bg-[radial-gradient(circle,#ffffff_0%,rgba(253,230,138,0.75)_45%,transparent_72%)] blur-md"
                  />
                  {confettiPieces.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
                      animate={{
                        x: p.x,
                        y: p.y + 48,
                        scale: [0, 1.25, 0.95, 0],
                        rotate: p.rotate,
                        opacity: [1, 1, 0.9, 0]
                      }}
                      transition={{
                        duration: 1.15,
                        delay: p.delay,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      className={
                        p.shape === 'circle'
                          ? 'absolute rounded-full'
                          : p.shape === 'star'
                          ? 'absolute rotate-45 rounded-[2px]'
                          : 'absolute rounded-[2px]'
                      }
                      style={{
                        width: p.size,
                        height: p.shape === 'rect' ? p.size * 0.5 : p.size,
                        backgroundColor: p.color,
                        boxShadow: p.color === '#ffffff' ? '0 0 8px rgba(255,255,255,0.85)' : undefined
                      }}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {phase !== 'revealed' ? (
                <motion.div
                  key="winterfest-present-closed"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.15, transition: { duration: 0.18 } }}
                  className="flex flex-col items-center justify-center gap-4"
                >
                  {/* Clickable Tall Fortnite-Style Green Gift Box */}
                  <motion.button
                    type="button"
                    onClick={triggerPop}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    disabled={phase === 'shaking'}
                    aria-label={lang === 'ka' ? 'გახსენი საახალწლო საჩუქარი' : 'Open New Year present'}
                    className="relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-2xl px-6 py-2 cursor-pointer select-none"
                    animate={
                      phase === 'shaking'
                        ? {
                            rotate: [0, -7, 8, -11, 12, -9, 10, 0],
                            scaleX: [1, 1.06, 0.94, 1.1, 0.9, 1.12, 1.04],
                            scaleY: [1, 0.93, 1.06, 0.89, 1.1, 0.88, 1.05],
                            y: [0, 3, -7, 4, -12, 3, -10]
                          }
                        : isHovered
                        ? {
                            y: -6,
                            rotate: -2,
                            scale: 1.04
                          }
                        : {
                            y: [0, -6, 0],
                            rotate: [-1.2, 1.2, -1.2]
                          }
                    }
                    transition={
                      phase === 'shaking'
                        ? { duration: 0.65, ease: 'easeInOut' }
                        : isHovered
                        ? { type: 'spring', stiffness: 280, damping: 18 }
                        : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
                    }
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Warm ambient hearth spotlight behind box */}
                    <motion.div
                      aria-hidden="true"
                      animate={{
                        scale: phase === 'shaking' ? [1, 1.35, 1.5] : isHovered ? 1.2 : 1,
                        opacity: phase === 'shaking' ? 0.85 : isHovered ? 0.65 : 0.35
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-x-4 top-8 bottom-4 rounded-full blur-2xl pointer-events-none"
                      style={{ backgroundColor: boxStyle.glowColor }}
                    />

                    {/* Rising sparkle motes around the box */}
                    <motion.span
                      aria-hidden="true"
                      animate={{ y: [0, -14, 0], opacity: [0.25, 0.95, 0.25], scale: [0.8, 1.2, 0.8] }}
                      transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute top-6 left-2 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff] pointer-events-none"
                    />
                    <motion.span
                      aria-hidden="true"
                      animate={{ y: [0, -18, 0], opacity: [0.2, 0.9, 0.2], scale: [0.7, 1.15, 0.7] }}
                      transition={{ duration: 2.8, repeat: Infinity, delay: 0.7, ease: 'easeInOut' }}
                      className="absolute top-16 right-1 w-2.5 h-2.5 rounded-full bg-amber-300 shadow-[0_0_10px_#fcd34d] pointer-events-none"
                    />
                    <motion.span
                      aria-hidden="true"
                      animate={{ y: [0, -12, 0], opacity: [0.2, 0.85, 0.2] }}
                      transition={{ duration: 2.1, repeat: Infinity, delay: 1.2, ease: 'easeInOut' }}
                      className="absolute bottom-14 left-1 w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7] pointer-events-none"
                    />

                    <WinterfestGiftSvg
                      style={boxStyle}
                      isHovered={isHovered}
                      isShaking={phase === 'shaking'}
                    />
                  </motion.button>

                  {/* Primary Open CTA */}
                  <button
                    type="button"
                    onClick={triggerPop}
                    disabled={phase === 'shaking'}
                    className="px-6 py-2.5 rounded-xl bg-white hover:bg-emerald-300 active:scale-[0.98] text-zinc-950 font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition shadow-lg shadow-emerald-950/50 cursor-pointer whitespace-nowrap"
                  >
                    <Gift className="w-4 h-4 shrink-0" />
                    <span>
                      {phase === 'shaking'
                        ? lang === 'ka'
                          ? 'იხსნება საჩუქარი...'
                          : 'Unwrapping...'
                        : lang === 'ka'
                        ? 'გახსენი საჩუქარი'
                        : 'Open Present'}
                    </span>
                  </button>
                </motion.div>
              ) : (
                wonProduct &&
                giftInfo && (
                  <motion.div
                    key={`revealed-${wonProduct.id}`}
                    initial={{ opacity: 0, scale: 0.58, y: 28 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 250, damping: 19 }}
                    className="w-full max-w-xl rounded-2xl bg-white/[0.06] backdrop-blur-md border border-emerald-300/35 p-4 sm:p-5 shadow-2xl"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                      {/* Jersey Preview */}
                      <div
                        onClick={() => navigate(`/product/${wonProduct.id}`)}
                        onMouseEnter={() => setShowBackImg(true)}
                        onMouseLeave={() => setShowBackImg(false)}
                        className="sm:col-span-5 relative aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-zinc-950 border border-white/15 cursor-pointer group"
                      >
                        <img
                          src={sanitizeImageUrl(displayImage)}
                          alt={lang === 'ka' ? wonProduct.titleKa : wonProduct.titleEn}
                          referrerPolicy="no-referrer"
                          onError={handleImageError}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-emerald-500 text-zinc-950 text-xs font-extrabold tracking-wide shadow tabular-nums">
                          -30%
                        </div>
                      </div>

                      {/* Details & Claim Controls (No restart button) */}
                      <div className="sm:col-span-7 space-y-3 text-left">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-semibold">
                            <span>{lang === 'ka' ? wonProduct.nationalTeamKa : wonProduct.nationalTeamEn}</span>
                            <span aria-hidden="true" className="text-white/30">·</span>
                            <span className="text-zinc-300">{wonProduct.kitType}</span>
                            {wonProduct.sizes.length > 0 && (
                              <>
                                <span aria-hidden="true" className="text-white/30">·</span>
                                <span className="text-zinc-300 font-mono text-[11px]">{wonProduct.sizes.join('/')}</span>
                              </>
                            )}
                          </div>

                          <h3
                            onClick={() => navigate(`/product/${wonProduct.id}`)}
                            className="text-xl sm:text-2xl font-extrabold text-white leading-tight line-clamp-2 hover:text-emerald-300 transition cursor-pointer font-display uppercase"
                          >
                            {lang === 'ka' ? wonProduct.titleKa : wonProduct.titleEn}
                          </h3>
                        </div>

                        {/* Price Comparison */}
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-3xl sm:text-4xl font-extrabold text-amber-300 font-display tabular-nums leading-none">
                            {giftInfo.salePrice} ₾
                          </span>
                          <span className="text-sm text-zinc-400 line-through font-mono tabular-nums">
                            {giftInfo.regularPrice} ₾
                          </span>
                          <span className="text-xs font-bold text-emerald-300 tabular-nums">
                            {lang === 'ka'
                              ? `ზოგავ ${giftInfo.regularPrice - giftInfo.salePrice}₾`
                              : `Save ${giftInfo.regularPrice - giftInfo.salePrice} GEL`}
                          </span>
                        </div>

                        {/* Copyable Holiday Gift Code */}
                        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-black/45 border border-white/10">
                          <div className="text-xs font-mono text-zinc-300 truncate">
                            <span className="text-zinc-400 mr-1.5">{lang === 'ka' ? 'კოდი:' : 'Code:'}</span>
                            <strong className="text-white tracking-wider">{giftInfo.code}</strong>
                          </div>
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer shrink-0 whitespace-nowrap"
                          >
                            {copiedCode ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-300" />
                                <span>{lang === 'ka' ? 'დაკოპირდა' : 'Copied'}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-amber-300" />
                                <span>{lang === 'ka' ? 'კოპირება' : 'Copy'}</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <a
                            href="https://www.instagram.com/futt_universe/"
                            target="_blank"
                            rel="noreferrer"
                            onClick={handleInstagramClaim}
                            className="flex-1 min-w-[140px] px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                          >
                            <Instagram className="w-3.5 h-3.5 shrink-0" />
                            <span>{lang === 'ka' ? 'შეკვეთა -30%-ით' : 'Claim 30% Off'}</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => navigate(`/product/${wonProduct.id}`)}
                            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                          >
                            <span>{lang === 'ka' ? 'ნახვა' : 'View'}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
