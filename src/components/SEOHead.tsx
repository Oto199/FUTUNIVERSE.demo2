import React, { useEffect, useMemo } from 'react';
import { Product, PlayerInfo, TeamInfo, BlogPost } from '../types';

interface SEOHeadProps {
  currentPath: string;
  lang: 'ka' | 'en';
  products: Product[];
  players: PlayerInfo[];
  teams: TeamInfo[];
  blogPosts: BlogPost[];
}

interface SEOMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'product' | 'article';
  image: string;
  robots: string;
  jsonLd: Record<string, unknown> | null;
}

const SITE_NAME = 'FUT Universe';
const DEFAULT_ORIGIN = 'https://futuniverse.netlify.app';

function truncateMetaDescription(text: string, maxLength = 158): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function resolveAbsoluteImageUrl(rawImage: string | undefined, origin: string): string {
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

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string) {
  let link = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data: Record<string, unknown> | null) {
  const scriptId = 'seo-structured-data';
  let script = document.head.querySelector(`script#${scriptId}`) as HTMLScriptElement | null;

  if (!data) {
    if (script) script.remove();
    return;
  }

  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  currentPath,
  lang,
  products,
  players,
  teams,
  blogPosts
}) => {
  const seo = useMemo<SEOMetadata>(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : DEFAULT_ORIGIN;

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
            ? `${product.titleKa} — ${product.playerKa} #${product.number} | ${SITE_NAME}`
            : `${product.titleEn} — ${product.playerEn} #${product.number} | ${SITE_NAME}`;

        const rawDesc =
          lang === 'ka'
            ? `${product.descriptionKa || `${product.playerKa} (#${product.number}) — ${product.nationalTeamKa} ${product.kitType} მაისური.`} ფასი: ${product.price} ₾ — FUT Universe თბილისი.`
            : `${product.descriptionEn || `${product.playerEn} (#${product.number}) ${product.nationalTeamEn} ${product.kitType} football jersey.`} Price: ${product.price} GEL at FUT Universe Tbilisi.`;

        const description = truncateMetaDescription(rawDesc);
        const image = resolveAbsoluteImageUrl(product.imageFront, origin);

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
            image: [
              resolveAbsoluteImageUrl(product.imageFront, origin),
              ...(product.imageBack ? [resolveAbsoluteImageUrl(product.imageBack, origin)] : [])
            ],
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
          ? `${found?.bioKa || `${displayNameKa}-ს ოფიციალური მაისურები.`} იპოვეთ ${displayNameKa}-ს (#${number}) ${teamKa} და საკლუბო მაისურები FUT Universe-ში.`
          : `${found?.bioEn || `Official ${displayNameEn} jerseys.`} Shop ${displayNameEn} (#${number}) ${teamEn} and club kits at FUT Universe Tbilisi.`
      );

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: resolveAbsoluteImageUrl(found?.image, origin),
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
      const nameKa = found?.nameKa || slug.charAt(0).toUpperCase() + slug.slice(1);
      const nameEn = found?.nameEn || slug.charAt(0).toUpperCase() + slug.slice(1);

      const title =
        lang === 'ka'
          ? `${nameKa} (${nameEn}) მაისურები | ${SITE_NAME} თბილისი`
          : `${nameEn} National Team Kits & Jerseys | ${SITE_NAME}`;

      const description = truncateMetaDescription(
        lang === 'ka'
          ? `${found?.descriptionKa || `${nameKa}-ს ოფიციალური ფორმები.`} შეარჩიეთ ${nameKa}-ს საშინაო, გასვლითი და რეტრო მაისურები თბილისში.`
          : `${found?.descriptionEn || `Official ${nameEn} football kits.`} Explore ${nameEn} home, away, and retro jerseys in Tbilisi at FUT Universe.`
      );

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        image: resolveAbsoluteImageUrl(found?.heroImage, origin),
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
          : 'Learn about FUT Universe in Tbilisi: our curated football jersey archive, authenticity standards, and 14-15 day custom kit import service.'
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

    // 9. Home Page (/)
    if (normalizedPath === '/') {
      const title =
        lang === 'ka'
          ? `${SITE_NAME} | ყველაფერი საფეხბურთო ორბიტის გარშემო`
          : `${SITE_NAME} | Football Jersey Library & Archive Tbilisi`;

      const description = truncateMetaDescription(
        lang === 'ka'
          ? 'ფეხბურთის მაისურების ბიბლიოთეკა თბილისში. იშვიათი და ნიშური მოთამაშეების WC26, რეტრო და საკლუბო მაისურები.'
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
          '@type': 'Store',
          name: SITE_NAME,
          description,
          url: origin,
          image: defaultImage,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tbilisi',
            addressCountry: 'GE'
          },
          priceRange: '₾₾'
        }
      };
    }

    // 10. Shop Page (/shop and fallback routes)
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
          ? '2026 წლის მსოფლიო ჩემპიონატის ეროვნული ნაკრებების ოფიციალური მაისურები FUT Universe-ის კატალოგში.'
          : 'Explore 2026 World Cup national team jerseys and authentic player editions in the FUT Universe Tbilisi catalog.';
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
  }, [currentPath, lang, products, players, teams, blogPosts]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = seo.title;

    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'robots', seo.robots);

    // OpenGraph tags
    upsertMetaTag('property', 'og:type', seo.ogType);
    upsertMetaTag('property', 'og:site_name', SITE_NAME);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', seo.canonicalUrl);
    upsertMetaTag('property', 'og:image', seo.image);
    upsertMetaTag('property', 'og:locale', lang === 'ka' ? 'ka_GE' : 'en_US');

    // Twitter / X Card tags
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', seo.image);

    // Canonical URL
    upsertLinkTag('canonical', seo.canonicalUrl);

    // Schema.org JSON-LD
    upsertJsonLd(seo.jsonLd);
  }, [seo, lang]);

  return null;
};
