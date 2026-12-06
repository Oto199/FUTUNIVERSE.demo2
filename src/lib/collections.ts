import type { Product, TeamInfo } from '../types';

/**
 * Search-focused collection pages (/collection/<slug>), written for what people in
 * Georgia actually type into Google: "რეტრო მაისურები", "საკლუბო მაისურები", ...
 * Shared by the app (route + page header), the SEO builder and the prerender script.
 */
export interface JerseyCollection {
  slug: string;
  titleKa: string;
  titleEn: string;
  introKa: string;
  introEn: string;
  match: (p: Product, nationSlugs: Set<string>) => boolean;
}

/** Season as written in the jersey name ("2000/01", "2024"); the stored releaseYear is often the listing year. */
export function seasonLabel(product: Product): string {
  const m = /\b(?:19|20)\d{2}(?:\/\d{2})?\b/.exec(`${product.titleEn || ''} ${product.titleKa || ''}`);
  return m ? m[0] : product.releaseYear ? String(product.releaseYear) : '';
}

/** First year of the season ("2000/01" -> 2000), or 0 when unknown. */
export function seasonYear(product: Product): number {
  return parseInt(seasonLabel(product).slice(0, 4), 10) || 0;
}

const isNation = (p: Product, nationSlugs: Set<string>) =>
  p.teamCategory === 'nation' || (p.teamCategory !== 'club' && nationSlugs.has(p.teamSlug));

export const COLLECTIONS: JerseyCollection[] = [
  {
    slug: 'retro',
    titleKa: 'რეტრო საფეხბურთო მაისურები',
    titleEn: 'Retro Football Jerseys',
    introKa:
      'ლეგენდარული რეტრო მაისურები თბილისში: ზიდანი, რონალდინიო, ბექჰემი, ტოტი, რონალდუ და სხვა საკულტო ფორმები მსოფლიო ჩემპიონატებიდან და საკლუბო ისტორიიდან. მიწოდება თბილისში იმავე დღეს.',
    introEn:
      'Legendary retro football shirts in Tbilisi: Zidane, Ronaldinho, Beckham, Totti, Ronaldo and more iconic kits from World Cups and club history. Same-day delivery in Tbilisi.',
    match: p => /retro/i.test(p.kitType || '') || (seasonYear(p) > 0 && seasonYear(p) <= 2010)
  },
  {
    slug: 'world-cup-2026',
    titleKa: '2026 მსოფლიო ჩემპიონატის მაისურები',
    titleEn: 'World Cup 2026 Jerseys',
    introKa:
      '2026 წლის მსოფლიო ჩემპიონატის ნაკრებების მაისურები თბილისში: არგენტინა, პორტუგალია, ინგლისი, გერმანია, კოლუმბია და სხვა. მარაგშია, მიწოდება თბილისში იმავე დღეს.',
    introEn:
      'World Cup 2026 national team jerseys in Tbilisi: Argentina, Portugal, England, Germany, Colombia and more. In stock with same-day delivery in Tbilisi.',
    match: (p, nations) => isNation(p, nations) && seasonYear(p) >= 2026
  },
  {
    slug: 'club-jerseys',
    titleKa: 'საკლუბო მაისურები',
    titleEn: 'Club Football Jerseys',
    introKa:
      'საკლუბო საფეხბურთო მაისურები თბილისში: რეალ მადრიდი, მანჩესტერ იუნაიტედი, ლივერპული, მანჩესტერ სიტი, რომა და სხვა. ახალი სეზონის და რეტრო ფორმები.',
    introEn:
      'Club football jerseys in Tbilisi: Real Madrid, Manchester United, Liverpool, Manchester City, Roma and more. New-season and retro kits.',
    match: (p, nations) => !isNation(p, nations)
  },
  {
    slug: 'national-teams',
    titleKa: 'ნაკრებების მაისურები',
    titleEn: 'National Team Jerseys',
    introKa:
      'ეროვნული ნაკრებების საფეხბურთო მაისურები თბილისში: არგენტინა, საფრანგეთი, ბრაზილია, პორტუგალია, ინგლისი, გერმანია და სხვა — ახალი და რეტრო.',
    introEn:
      'National team football jerseys in Tbilisi: Argentina, France, Brazil, Portugal, England, Germany and more — new and retro.',
    match: (p, nations) => isNation(p, nations)
  }
];

export function nationSlugsOf(teams: TeamInfo[]): Set<string> {
  return new Set(teams.map(t => t.slug));
}

export function findCollection(slug: string): JerseyCollection | undefined {
  return COLLECTIONS.find(c => c.slug === slug);
}

export function collectionProducts(collection: JerseyCollection, products: Product[], teams: TeamInfo[]): Product[] {
  const nations = nationSlugsOf(teams);
  return products.filter(p => collection.match(p, nations));
}

/** Display name for a team or club slug, even when it has no entry in the teams list (clubs). */
export function teamDisplayName(slug: string, teams: TeamInfo[], products: Product[]): { ka: string; en: string } {
  const team = teams.find(t => t.slug === slug);
  if (team) return { ka: team.nameKa, en: team.nameEn };
  const prod = products.find(p => p.teamSlug === slug);
  if (prod) return { ka: prod.clubKa || prod.nationalTeamKa, en: prod.clubEn || prod.nationalTeamEn };
  const fallback = slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return { ka: fallback, en: fallback };
}

/** Every team/club slug that has at least one jersey. */
export function teamSlugsWithProducts(products: Product[]): string[] {
  return Array.from(new Set(products.map(p => p.teamSlug).filter(Boolean)));
}
