import React, { useEffect, useMemo } from 'react';
import { Product, PlayerInfo, TeamInfo, BlogPost } from '../types';
import { buildSeo, DEFAULT_ORIGIN, SITE_NAME, type SEOMetadata } from '../lib/seo';
import { INITIAL_PRODUCTS } from '../data/initialData';

// Built-in catalog products have preview photos in /public/uploads
const KNOWN_UPLOAD_IDS = new Set(INITIAL_PRODUCTS.map(p => p.id));

interface SEOHeadProps {
  currentPath: string;
  lang: 'ka' | 'en';
  products: Product[];
  players: PlayerInfo[];
  teams: TeamInfo[];
  blogPosts: BlogPost[];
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
      typeof window !== 'undefined' && window.location.origin ? window.location.origin : DEFAULT_ORIGIN;
    return buildSeo(currentPath, lang, { products, players, teams, blogPosts }, origin, id => KNOWN_UPLOAD_IDS.has(id));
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
