import type { Product } from '../types';

/**
 * Black Friday 2026 (Nov 27–30): every jersey 49 GEL.
 * After BLACK_FRIDAY_END the site shows regular prices again automatically,
 * even if the database still holds the 49 GEL promo values.
 */
export const BLACK_FRIDAY_PRICE = 49;
export const BLACK_FRIDAY_END = new Date('2026-12-01T00:00:00+04:00').getTime(); // midnight Tbilisi time

export function isBlackFridayActive(now: number = Date.now()): boolean {
  return now < BLACK_FRIDAY_END;
}

const PROMO_TAG = /^(black friday|sale|49 gel)$/i;
const PROMO_NOTE_KA = /\s*\(BLACK FRIDAY[^)]*\)!?/gi;
const PROMO_NOTE = /\s*\((BLACK FRIDAY|ფასდაკლება|Sale)[^)]*\)!?/gi;

/** Restores the regular price and text of a product that is still on the expired Black Friday price. */
export function endExpiredPromo(product: Product, now: number = Date.now()): Product {
  if (isBlackFridayActive(now)) return product;

  const isPromoPriced =
    product.price === BLACK_FRIDAY_PRICE &&
    typeof product.originalPrice === 'number' &&
    product.originalPrice > BLACK_FRIDAY_PRICE;
  if (!isPromoPriced) return product;

  const regular = product.originalPrice as number;
  const fixText = (text: string | undefined, currency: '₾' | 'GEL') =>
    (text || '')
      .replace(PROMO_NOTE_KA, '')
      .replace(PROMO_NOTE, '')
      .replace(currency === '₾' ? /\b49\s*₾/g : /\b49\s*GEL/gi, currency === '₾' ? `${regular}₾` : `${regular} GEL`)
      .replace(/\s{2,}/g, ' ')
      .trim();

  const { originalPrice: _dropped, ...rest } = product;
  return {
    ...rest,
    price: regular,
    descriptionKa: fixText(product.descriptionKa, '₾'),
    descriptionEn: fixText(product.descriptionEn, 'GEL'),
    tags: (product.tags || []).filter(t => !PROMO_TAG.test(t.trim()))
  };
}

/** Removes expired "49 GEL / Black Friday" mentions from free text such as player bios. */
export function stripExpiredPromoText(text: string | undefined, now: number = Date.now()): string {
  const value = text || '';
  if (isBlackFridayActive(now)) return value;
  return value
    .replace(/\s*49\s*₾-ად\s*Black Friday აქციაში\s*\([^)]*\)/gi, '')
    .replace(/\s*49\s*₾-ად/g, '')
    .replace(/\s*at 49 GEL( for Black Friday \([^)]*\))?/gi, '')
    .replace(/(\s*\/\s*Sale)?\s*—\s*49\s*₾/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function promoLabel(lang: 'ka' | 'en', now: number = Date.now()): string {
  if (isBlackFridayActive(now)) return '🖤 Black Friday';
  return lang === 'ka' ? 'ფასდაკლება' : 'On Sale';
}
