import type { Product, PlayerInfo, TeamInfo, BlogPost } from '../types';
import { findCollection, collectionProducts, teamDisplayName, seasonLabel } from './collections';
export { seasonLabel } from './collections';

/**
 * Pure SEO metadata builder shared by the browser (SEOHead) and the build-time
 * prerender script (scripts/prerender.ts), so crawlers and link previews
 * (Google, Facebook, Instagram, Viber, Telegram) get the same tags users see.
 */

export interface SeoData {
  products: Product[];
  players: PlayerInfo[];
  teams: TeamInfo[];
  blogPosts: BlogPost[];
}

export const SITE_NAME = 'FUT Universe';
export const DEFAULT_ORIGIN = 'https://futuniverse.netlify.app';
export const INSTAGRAM_URL = 'https://www.instagram.com/futt_universe/';
export const FACEBOOK_URL = 'https://www.facebook.com/p/Fut-Universe-61590795092247/';

export interface SEOMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'product' | 'article';
  image: string;
  robots: string;
  jsonLd: Record<string, unknown> | null;
}


export function truncateMetaDescription(text: string, maxLength = 158): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

export function resolveAbsoluteImageUrl(rawImage: string | undefined, origin: string): string {
  if (!rawImage || typeof rawImage !== 'string') {
    return `${origin}/logo.png`;
  }
  const trimmed = rawImage.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  if (trimmed.startsWith('/')) {
    return `${origin}${trimmed}`;
  }
  return `${origin}/logo.png`;
}

/**
 * Jersey photos are stored inline (base64) in the database, which crawlers cannot use as a
 * preview image. The build (scripts/prerender.ts) writes each jersey's front photo to
 * /img/p/<id>.webp; `hasBuiltImage` says whether that file exists.
 */
export function productImagePath(id: string): string {
  return `/img/p/${id}.webp`;
}

export function productPreviewImage(product: Product, origin: string, hasBuiltImage: (id: string) => boolean): string {
  const front = product.imageFront || '';
  if (front.startsWith('http://') || front.startsWith('https://')) return front;
  if (front.startsWith('/')) return `${origin}${front}`;
  if (hasBuiltImage(product.id)) return `${origin}${productImagePath(product.id)}`;
  return `${origin}/logo.png`;
}

export function buildSeo(
  currentPath: string,
  lang: 'ka' | 'en',
  { products, players, teams, blogPosts }: SeoData,
  origin: string = DEFAULT_ORIGIN,
  hasBuiltImage: (id: string) => boolean = () => false
): SEOMetadata {

    const [rawPath = '/', queryString = ''] = currentPath.split('?');
    let decodedPath = rawPath;
    try {
      decodedPath = decodeURIComponent(rawPath);
    } catch {
      decodedPath = rawPath;
    }
    const normalizedPath = decodedPath === '' ? '/' : decodedPath;
    const urlParams = new URLSearchParams(queryString);
    const canonicalUrl = `${origin}${normalizedPath}`;
    const defaultImage = `${origin}/logo.png`;

    // 1. Product Detail Page (/product/:id)
    if (normalizedPath.startsWith('/product/')) {
      const productId = normalizedPath.replace('/product/', '');
      const product = products.find(p => p.id === productId);

      if (product) {
        const title =
          lang === 'ka'
            ? `${product.playerKa} მაისური — ${product.nationalTeamKa} ${seasonLabel(product)} ${product.kitType} | ${product.price}₾ | ${SITE_NAME}`.replace(/\s{2,}/g, ' ')
            : `${product.playerEn} Jersey — ${product.nationalTeamEn} ${seasonLabel(product)} ${product.kitType} | ${product.price} GEL | ${SITE_NAME}`.replace(/\s{2,}/g, ' ');

        const rawDesc =
          lang === 'ka'
            ? `${product.descriptionKa || `${product.playerKa} (#${product.number}) — ${product.nationalTeamKa} ${product.kitType} მაისური.`} ფასი: ${product.price} ₾ — FUT Universe თბილისი.`
            : `${product.descriptionEn || `${product.playerEn} (#${product.number}) ${product.nationalTeamEn} ${product.kitType} football jersey.`} Price: ${product.price} GEL at FUT Universe Tbilisi.`;

        const description = truncateMetaDescription(rawDesc);
        const image = productPreviewImage(product, origin, hasBuiltImage);

        return {
          title,
          description,
          canonicalUrl,
          ogType: 'product',
          image,
          robots: 'index, follow',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: lang === 'ka' ? product.titleKa : product.titleEn,
            image: [image],
            description,
            sku: product.id,
            brand: {
              '@type': 'Brand',
              name: 'FUT Universe Tbilisi'
            },
            offers: {
              '@type': 'Offer',
              url: canonicalUrl,
              priceCurrency: 'GEL',
              price: product.price,
              itemCondition: 'https://schema.org/NewCondition',
              seller: { '@type': 'Organization', name: SITE_NAME, url: origin },
              areaServed: { '@type': 'Country', name: 'Georgia' },
              availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock'
            }
          }
        };
      }

      return {
        title:
          lang === 'ka'
            ? `მაისურის შეკვეთა (14-15 დღე) | ${SITE_NAME}`
            : `Custom Jersey Order (14-15 Days) | ${SITE_NAME}`,
        description: truncateMetaDescription(
          lang === 'ka'
            ? 'მოთხოვნილი მაისური ამჟამად მარაგში არ არის — შეუკვეთეთ ნებისმიერი მოთამაშის ან კლუბის მაისური FUT Universe-ში და ჩამოგიტანთ 14-15 დღეში.'
            : 'Requested jersey is out of stock. Order any player, club, or retro football kit with 14-15 day delivery from FUT Universe Tbilisi.'
        ),
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'index, follow',
        jsonLd: null
      };
    }

    // 2. Blog Post Page (/journal/:slug)
    if (normalizedPath.startsWith('/journal/')) {
      const slug = normalizedPath.replace('/journal/', '');
      const post = blogPosts.find(b => b.slug === slug);

      if (post) {
        const title =
          lang === 'ka'
            ? `${post.titleKa} | ${SITE_NAME} ჟურნალი`
            : `${post.titleEn} | ${SITE_NAME} Journal`;

        const rawDesc =
          lang === 'ka'
            ? post.excerptKa || post.contentKa
            : post.excerptEn || post.contentEn;

        const description = truncateMetaDescription(rawDesc);
        const image = resolveAbsoluteImageUrl(post.coverImage, origin);

        return {
          title,
          description,
          canonicalUrl,
          ogType: 'article',
          image,
          robots: 'index, follow',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: lang === 'ka' ? post.titleKa : post.titleEn,
            description,
            image: [image],
            datePublished: post.publishDate,
            author: {
              '@type': 'Organization',
              name: post.author || 'FUT Universe Editorial'
            },
            publisher: {
              '@type': 'Organization',
              name: SITE_NAME,
              logo: {
                '@type': 'ImageObject',
                url: defaultImage
              }
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': canonicalUrl
            },
            keywords: Array.isArray(post.tags) ? post.tags.join(', ') : undefined
          }
        };
      }
    }

    // 3. Player Landing Page (/player/:slug or /მაისური/:slug)
    if (normalizedPath.startsWith('/player/') || normalizedPath.startsWith('/მაისური/')) {
      const slug = normalizedPath.replace('/player/', '').replace('/მაისური/', '');
      const found = players.find(p => p.slug === slug);
      const displayNameKa = found?.nameKa || slug.charAt(0).toUpperCase() + slug.slice(1);
      const displayNameEn = found?.nameEn || slug.charAt(0).toUpperCase() + slug.slice(1);
      const teamKa = found?.teamKa || 'საერთაშორისო';
      const teamEn = found?.teamEn || 'International';
      const number = found?.number ?? 10;

      const title =
        lang === 'ka'
          ? `${displayNameKa} (${displayNameEn}) მაისური | ${SITE_NAME} თბილისი`
          : `${displayNameEn} #${number} Football Jerseys | ${SITE_NAME}`;

      const description = truncateMetaDescription(
        lang === 'ka'
          ? `${found?.bioKa || `${displayNameKa}-ს საფეხბურთო მაისურები.`} იპოვეთ ${displayNameKa}-ს (#${number}) ${teamKa} და საკლუბო მაისურები FUT Universe-ში.`
          : `${found?.bioEn || `${displayNameEn} football jerseys.`} Shop ${displayNameEn} (#${number}) ${teamEn} and club kits at FUT Universe Tbilisi.`
      );

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: (() => {
          const prod = products.find(p => p.playerSlug === slug);
          return prod ? productPreviewImage(prod, origin, hasBuiltImage) : resolveAbsoluteImageUrl(found?.image, origin);
        })(),
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          description,
          url: canonicalUrl
        }
      };
    }

    // 4. Team Landing Page (/team/:slug or /გუნდი/:slug)
    if (normalizedPath.startsWith('/team/') || normalizedPath.startsWith('/გუნდი/')) {
      const slug = normalizedPath.replace('/team/', '').replace('/გუნდი/', '');
      const found = teams.find(t => t.slug === slug);
      const { ka: nameKa, en: nameEn } = teamDisplayName(slug, teams, products);

      const title =
        lang === 'ka'
          ? `${nameKa} (${nameEn}) მაისურები | ${SITE_NAME} თბილისი`
          : `${nameEn} National Team Kits & Jerseys | ${SITE_NAME}`;

      const description = truncateMetaDescription(
        lang === 'ka'
          ? `${found?.descriptionKa || `${nameKa}-ს საფეხბურთო ფორმები.`} შეარჩიეთ ${nameKa}-ს საშინაო, გასვლითი და რეტრო მაისურები თბილისში.`
          : `${found?.descriptionEn || `${nameEn} football kits.`} Explore ${nameEn} home, away, and retro jerseys in Tbilisi at FUT Universe.`
      );

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: (() => {
          const prod = products.find(p => p.teamSlug === slug);
          return prod ? productPreviewImage(prod, origin, hasBuiltImage) : resolveAbsoluteImageUrl(found?.heroImage, origin);
        })(),
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          description,
          url: canonicalUrl
        }
      };
    }

    // 4b. Collection pages (/collection/:slug)
    if (normalizedPath.startsWith('/collection/')) {
      const collection = findCollection(normalizedPath.replace('/collection/', ''));
      if (collection) {
        const items = collectionProducts(collection, products, teams);
        const title =
          lang === 'ka'
            ? `${collection.titleKa} თბილისში | ${SITE_NAME}`
            : `${collection.titleEn} in Tbilisi | ${SITE_NAME}`;
        const description = truncateMetaDescription(lang === 'ka' ? collection.introKa : collection.introEn);
        return {
          title,
          description,
          canonicalUrl,
          ogType: 'website',
          image: items[0] ? productPreviewImage(items[0], origin, hasBuiltImage) : defaultImage,
          robots: 'index, follow',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: title,
            description,
            url: canonicalUrl,
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: items.length,
              itemListElement: items.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: `${origin}/product/${p.id}`,
                name: lang === 'ka' ? p.titleKa : p.titleEn
              }))
            }
          }
        };
      }
    }

    // 5. Journal Index (/journal)
    if (normalizedPath === '/journal') {
      const title =
        lang === 'ka'
          ? `საფეხბურთო ჟურნალი & გიდი | ${SITE_NAME}`
          : `Georgian Football Journal & Kit Guides | ${SITE_NAME}`;

      const description = truncateMetaDescription(
        lang === 'ka'
          ? 'სტატიები ფეხბურთის მაისურების შესახებ: Player vs Fan ვერსია, 2026 წლის მსოფლიო ჩემპიონატის ფორმები და თბილისის არქივის სიახლეები.'
          : 'Guides on Player vs Fan version football shirts, World Cup 2026 kits, and rare jersey drops in Tbilisi from the FUT Universe Journal.'
      );

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: title,
          description,
          url: canonicalUrl
        }
      };
    }

    // 6. About Page (/about)
    if (normalizedPath === '/about') {
      const title =
        lang === 'ka'
          ? `ჩვენ შესახებ — საფეხბურთო არქივი | ${SITE_NAME}`
          : `About ${SITE_NAME} — Football Jersey Library Tbilisi`;

      const description = truncateMetaDescription(
        lang === 'ka'
          ? 'გაიგეთ მეტი FUT Universe-ის შესახებ — თბილისში შექმნილი ფეხბურთის მაისურების ბიბლიოთეკა, იშვიათი არქივი და შეკვეთა 14-15 დღეში.'
          : 'Learn about FUT Universe in Tbilisi: our curated football jersey archive, quality standards, and 14-15 day custom kit import service.'
      );

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: title,
          description,
          url: canonicalUrl
        }
      };
    }

    // 7. Contact Page (/contact)
    if (normalizedPath === '/contact') {
      const title =
        lang === 'ka'
          ? `კონტაქტი და შეკვეთები | ${SITE_NAME} თბილისი`
          : `Contact & Custom Orders | ${SITE_NAME} Tbilisi`;

      const description = truncateMetaDescription(
        lang === 'ka'
          ? 'დაუკავშირდით FUT Universe-ს თბილისში მაისურის შესაძენად ან ინდივიდუალური შეკვეთისთვის. მიწოდება თბილისსა და მთელ საქართველოში.'
          : 'Contact FUT Universe in Tbilisi via Instagram or our order form to purchase in-stock jerseys or request custom 14-15 day imports.'
      );

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: title,
          description,
          url: canonicalUrl
        }
      };
    }

    // 8. Admin Page (/admin)
    if (normalizedPath === '/admin') {
      return {
        title: `Admin Panel | ${SITE_NAME}`,
        description: 'FUT Universe catalog and editorial management console.',
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'noindex, nofollow',
        jsonLd: null
      };
    }

    // 8b. Privacy Policy (/privacy)
    if (normalizedPath === '/privacy') {
      const title =
        lang === 'ka'
          ? `კონფიდენციალურობის პოლიტიკა | ${SITE_NAME}`
          : `Privacy Policy | ${SITE_NAME}`;
      const description = truncateMetaDescription(
        lang === 'ka'
          ? 'FUT Universe-ის კონფიდენციალურობის პოლიტიკა: როგორ მუშავდება საკონტაქტო ფორმის მონაცემები, ბრაუზერის კეში და ანონიმური სტატისტიკა.'
          : 'FUT Universe Tbilisi privacy policy: how contact form messages, browser cache storage, and privacy-first analytics are handled.'
      );
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: title,
          description,
          url: canonicalUrl
        }
      };
    }

    // 8c. Terms of Service (/terms)
    if (normalizedPath === '/terms') {
      const title =
        lang === 'ka'
          ? `წესები და პირობები | ${SITE_NAME}`
          : `Terms & Conditions | ${SITE_NAME}`;
      const description = truncateMetaDescription(
        lang === 'ka'
          ? 'FUT Universe-ის წესები და პირობები: შეკვეთის გაფორმება, იმავე დღის მიწოდება თბილისში, 14–15 დღიანი შეკვეთები და ზომის გადაცვლა.'
          : 'FUT Universe Tbilisi terms and conditions: ordering, same-day Tbilisi delivery, 14-15 day custom jersey imports, and size exchange policy.'
      );
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: title,
          description,
          url: canonicalUrl
        }
      };
    }

    // 8d. Thank You Page (/thank-you)
    if (normalizedPath === '/thank-you') {
      return {
        title:
          lang === 'ka'
            ? `მადლობა შეტყობინებისთვის | ${SITE_NAME}`
            : `Thank You | ${SITE_NAME}`,
        description: truncateMetaDescription(
          lang === 'ka'
            ? 'თქვენი შეტყობინება მიღებულია. FUT Universe-ის გუნდი მალე დაგიკავშირდებათ.'
            : 'Your message has been received. The FUT Universe Tbilisi team will respond shortly.'
        ),
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'noindex, nofollow',
        jsonLd: null
      };
    }

    // 9. Home Page (/)
    if (normalizedPath === '/') {
      const title =
        lang === 'ka'
          ? `${SITE_NAME} | საფეხბურთო მაისურები თბილისში — რეტრო და 2026 მსოფლიო ჩემპიონატი`
          : `${SITE_NAME} | Football Jerseys in Tbilisi — Retro & World Cup 2026`;

      const description = truncateMetaDescription(
        lang === 'ka'
          ? 'საფეხბურთო მაისურები თბილისში: 2026 მსოფლიო ჩემპიონატის, საკლუბო და რეტრო ლეგენდების მაისურები 55₾-დან. მიწოდება თბილისში იმავე დღეს, შეკვეთა Instagram-ით.'
          : 'Football jersey library and archive in Tbilisi, Georgia. Shop World Cup 2026 kits, niche players, and rare retro football shirts.'
      );

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'OnlineStore',
              '@id': `${origin}/#store`,
              name: SITE_NAME,
              alternateName: ['FUT Universe Tbilisi', 'ფუტ იუნივერსი'],
              description,
              url: origin,
              logo: defaultImage,
              image: defaultImage,
              sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
              areaServed: [
                { '@type': 'City', name: 'Tbilisi' },
                { '@type': 'Country', name: 'Georgia' }
              ],
              currenciesAccepted: 'GEL',
              priceRange: '55₾–75₾'
            },
            {
              '@type': 'WebSite',
              '@id': `${origin}/#website`,
              name: SITE_NAME,
              url: origin,
              inLanguage: ['ka', 'en'],
              publisher: { '@id': `${origin}/#store` }
            }
          ]
        }
      };
    }

    // 10. Shop Page (/shop)
    if (normalizedPath === '/shop') {
      const isWc26Only = urlParams.get('wc26') === 'true';
      const teamParam = urlParams.get('team');
      const playerParam = urlParams.get('player');

      let shopTitle =
        lang === 'ka'
          ? `მაისურების კატალოგი | ${SITE_NAME} თბილისი`
          : `Football Jersey Catalog | ${SITE_NAME} Tbilisi`;

      let shopDesc =
        lang === 'ka'
          ? 'დაათვალიერეთ ფეხბურთის მაისურების სრული კატალოგი: ნაკრებები, კლუბები, რეტრო და ექსკლუზიური მოდელები ადგილზე თბილისში ან შეკვეთით.'
          : 'Browse the full catalog of football jerseys, World Cup 2026 kits, retro classics, and player editions in Tbilisi or by order.';

      if (isWc26Only) {
        shopTitle =
          lang === 'ka'
            ? `WC26 ნაკრებების მაისურები | ${SITE_NAME}`
            : `WC26 National Team Jerseys | ${SITE_NAME}`;
        shopDesc =
          lang === 'ka'
            ? '2026 წლის მსოფლიო ჩემპიონატის ეროვნული ნაკრებების მაისურები FUT Universe-ის კატალოგში.'
            : 'Explore 2026 World Cup national team jerseys and player editions in the FUT Universe Tbilisi catalog.';
      } else if (teamParam && teamParam !== 'all') {
        const matchedTeam = teams.find(t => t.slug === teamParam);
        const tName = lang === 'ka' ? matchedTeam?.nameKa || teamParam : matchedTeam?.nameEn || teamParam;
        shopTitle =
          lang === 'ka'
            ? `${tName} — მაისურების კატალოგი | ${SITE_NAME}`
            : `${tName} Jerseys Catalog | ${SITE_NAME}`;
      } else if (playerParam && playerParam !== 'all') {
        const matchedPlayer = players.find(p => p.slug === playerParam);
        const pName = lang === 'ka' ? matchedPlayer?.nameKa || playerParam : matchedPlayer?.nameEn || playerParam;
        shopTitle =
          lang === 'ka'
            ? `${pName} — მაისურების კატალოგი | ${SITE_NAME}`
            : `${pName} Jerseys Catalog | ${SITE_NAME}`;
      }

      return {
        title: shopTitle,
        description: truncateMetaDescription(shopDesc),
        canonicalUrl,
        ogType: 'website',
        image: defaultImage,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: shopTitle,
          description: truncateMetaDescription(shopDesc),
          url: canonicalUrl
        }
      };
    }

    // 11. Not Found (404)
    return {
      title: lang === 'ka' ? `გვერდი ვერ მოიძებნა (404) | ${SITE_NAME}` : `Page Not Found (404) | ${SITE_NAME}`,
      description: truncateMetaDescription(
        lang === 'ka'
          ? 'მოთხოვნილი გვერდი ვერ მოიძებნა. დაათვალიერეთ FUT Universe-ის საფეხბურთო მაისურების კატალოგი.'
          : 'The requested page could not be found. Browse the FUT Universe football jersey catalog.'
      ),
      canonicalUrl,
      ogType: 'website',
      image: defaultImage,
      robots: 'noindex, nofollow',
      jsonLd: null
    };
}
