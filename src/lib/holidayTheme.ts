import type { Product } from '../types';

/**
 * MASTER HOLIDAY THEME SWITCH
 * -----------------------------------------------------------
 * After New Year, set HOLIDAY_THEME_ENABLED = false to cleanly
 * disable the entire Christmas / New Year theme & gift box
 * across the whole site in one line (or delete src/components/holiday/).
 */
export const HOLIDAY_THEME_ENABLED = true;

export const HOLIDAY_GIFT_DISCOUNT = 0.3; // 30% off
const GIFT_STORAGE_KEY = 'fut_holiday_gift_v2';
const LAST_PRODUCT_SESSION_KEY = 'fut_holiday_last_product';

let activeGiftInMemory: SavedHolidayGift | null = null;

export interface SavedHolidayGift {
  productId: string;
  code: string;
  discountPct: number;
  regularPrice: number;
  salePrice: number;
  unlockedAt: number;
}

export function getHolidaySalePrice(regularPrice: number): number {
  return Math.max(1, Math.round(regularPrice * (1 - HOLIDAY_GIFT_DISCOUNT)));
}

export function generateHolidayGiftCode(productId: string): string {
  const clean = productId.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(-4) || '2027';
  const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `NY30-${clean}-${rand}`;
}

export function pickRandomHolidayProduct(products: Product[], excludeId?: string): Product | null {
  if (!Array.isArray(products) || products.length === 0) return null;

  let lastId = excludeId || '';
  if (!lastId) {
    try {
      lastId = sessionStorage.getItem(LAST_PRODUCT_SESSION_KEY) || '';
    } catch {
      // Ignore storage access errors
    }
  }

  const pool =
    lastId && products.length > 1
      ? products.filter((p) => p.id !== lastId)
      : products;
  const idx = Math.floor(Math.random() * pool.length);
  const picked = pool[idx] || products[0];

  if (picked) {
    try {
      sessionStorage.setItem(LAST_PRODUCT_SESSION_KEY, picked.id);
    } catch {
      // Ignore storage access errors
    }
  }

  return picked;
}

export function saveHolidayGift(gift: SavedHolidayGift): void {
  activeGiftInMemory = gift;
  try {
    localStorage.removeItem(GIFT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadHolidayGift(): SavedHolidayGift | null {
  if (!HOLIDAY_THEME_ENABLED) return null;
  return activeGiftInMemory;
}

export async function loadHolidayGiftAsync(): Promise<SavedHolidayGift | null> {
  return loadHolidayGift();
}

export function getActiveGiftForProduct(productId: string): SavedHolidayGift | null {
  if (!HOLIDAY_THEME_ENABLED) return null;
  if (activeGiftInMemory && activeGiftInMemory.productId === productId) {
    return activeGiftInMemory;
  }
  return null;
}
