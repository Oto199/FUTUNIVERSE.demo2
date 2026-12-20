import React, { useState } from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
import { Product, Size } from '../types';
import { handleImageError, sanitizeImageUrl } from '../lib/imageUtils';
import { isBlackFridayActive } from '../lib/promo';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
  lang: 'ka' | 'en';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, lang }) => {
  const [selectedSize, setSelectedSize] = useState<Size>(product.sizes[0] || 'M');
  const [isHovered, setIsHovered] = useState(false);

  const currentImg =
    isHovered && product.imageBack
      ? product.imageBack
      : product.imageFront || product.imageBack;

  // Maximum 1 clean editorial tag on the photo (no multi-badge pileups or emojis)
  const primaryTag =
    product.originalPrice && product.originalPrice > product.price
      ? {
          label: isBlackFridayActive() ? 'Black Friday' : lang === 'ka' ? 'ფასდაკლება' : 'Sale',
          className: 'bg-zinc-950 text-white'
        }
      : product.kitType === 'Retro'
      ? {
          label: lang === 'ka' ? 'რეტრო' : 'Retro',
          className: 'bg-amber-400 text-zinc-950'
        }
      : product.isWc26
      ? {
          label: lang === 'ka' ? 'ახალი' : 'New',
          className: 'bg-[#007a91] text-white'
        }
      : null;

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white border border-zinc-200 hover:border-zinc-300 rounded-2xl flex flex-col justify-between overflow-hidden transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-900/5"
    >
      {/* Top Image Container */}
      <div
        className="relative aspect-[4/3] bg-zinc-100 overflow-hidden cursor-pointer"
        onClick={() => onSelect(product.id)}
      >
        <img
          src={sanitizeImageUrl(currentImg)}
          alt={lang === 'ka' ? product.titleKa : product.titleEn}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleImageError}
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
        />

        {primaryTag && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[11px] font-bold tracking-wide shadow-sm ${primaryTag.className}`}
          >
            {primaryTag.label}
          </span>
        )}
      </div>

      {/* Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3.5 bg-white">
        <div className="space-y-1.5">
          {/* Clean unboxed metadata row */}
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
            <span className="truncate">
              {lang === 'ka' ? product.nationalTeamKa : product.nationalTeamEn}
              <span aria-hidden="true" className="mx-1.5 text-zinc-300">·</span>
              {product.kitType}
            </span>
            {product.number > 0 && (
              <span className="font-mono font-semibold text-zinc-700 shrink-0 tabular-nums">
                #{product.number}
              </span>
            )}
          </div>

          <h3
            onClick={() => onSelect(product.id)}
            className="text-[15px] font-bold text-zinc-950 hover:text-[#007a91] cursor-pointer line-clamp-2 transition-colors leading-snug"
          >
            {lang === 'ka' ? product.titleKa : product.titleEn}
          </h3>

          {/* Clean Tabular Price Baseline */}
          <div className="flex items-baseline gap-2 pt-0.5">
            <span className="text-lg font-extrabold text-zinc-950 font-mono tabular-nums">
              {product.price} ₾
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-zinc-400 line-through font-mono tabular-nums">
                {product.originalPrice} ₾
              </span>
            )}
          </div>
        </div>

        {/* Sizes & Clean Actions */}
        <div className="pt-3 border-t border-zinc-100 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-zinc-500 font-medium">
              {lang === 'ka' ? 'ზომა' : 'Size'}
            </span>
            <div className="flex items-center gap-1 flex-wrap justify-end">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`min-w-[26px] px-2 py-0.5 rounded text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                    selectedSize === sz
                      ? 'bg-zinc-950 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <a
              href="https://www.instagram.com/futt_universe/"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'ka' ? 'შეკვეთა' : 'Order'}</span>
            </a>

            <button
              type="button"
              onClick={() => onSelect(product.id)}
              className="px-3 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200/80 text-zinc-900 font-semibold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{lang === 'ka' ? 'დეტალები' : 'Details'}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
