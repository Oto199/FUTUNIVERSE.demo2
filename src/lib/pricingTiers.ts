import { KitType } from '../types';

export type PricingTierId = 'fan_short_55' | 'fan_long_67' | 'retro_short_67' | 'retro_long_75';

export interface PricingTierOption {
  id: PricingTierId;
  price: number;
  kitType: KitType;
  sleeve: 'short' | 'long';
  labelKa: string;
  labelEn: string;
  shortLabelKa: string;
  shortLabelEn: string;
}

export const AI_PRICING_TIERS: Record<PricingTierId, PricingTierOption> = {
  fan_short_55: {
    id: 'fan_short_55',
    price: 55,
    kitType: 'Fan Version',
    sleeve: 'short',
    labelKa: 'Fan Version (მოკლე მკლავი) — 55₾',
    labelEn: 'Fan Version Short Sleeve — 55 GEL',
    shortLabelKa: '55₾ • Fan მოკლე',
    shortLabelEn: '55 GEL • Fan Short',
  },
  fan_long_67: {
    id: 'fan_long_67',
    price: 67,
    kitType: 'Fan Version',
    sleeve: 'long',
    labelKa: 'Fan Version (გრძელი მკლავი) — 67₾',
    labelEn: 'Fan Version Long Sleeve — 67 GEL',
    shortLabelKa: '67₾ • Fan გრძელი',
    shortLabelEn: '67 GEL • Fan Long',
  },
  retro_short_67: {
    id: 'retro_short_67',
    price: 67,
    kitType: 'Retro',
    sleeve: 'short',
    labelKa: 'Retro (მოკლე მკლავი) — 67₾',
    labelEn: 'Retro Short Sleeve — 67 GEL',
    shortLabelKa: '67₾ • Retro მოკლე',
    shortLabelEn: '67 GEL • Retro Short',
  },
  retro_long_75: {
    id: 'retro_long_75',
    price: 75,
    kitType: 'Retro',
    sleeve: 'long',
    labelKa: 'Retro (გრძელი მკლავი) — 75₾',
    labelEn: 'Retro Long Sleeve — 75 GEL',
    shortLabelKa: '75₾ • Retro გრძელი',
    shortLabelEn: '75 GEL • Retro Long',
  },
};

export const AI_PRICING_TIER_LIST: PricingTierOption[] = [
  AI_PRICING_TIERS.fan_short_55,
  AI_PRICING_TIERS.fan_long_67,
  AI_PRICING_TIERS.retro_short_67,
  AI_PRICING_TIERS.retro_long_75,
];

export const BLACK_FRIDAY_PRICE = 49;
