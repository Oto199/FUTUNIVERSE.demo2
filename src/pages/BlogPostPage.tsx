import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BlogPost, PlayerInfo, Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { sanitizeImageUrl, handleImageError } from '../lib/imageUtils';
import { formatDaysAgo } from '../lib/dateUtils';

interface BlogPostPageProps {
  postSlug: string;
  blogPosts: BlogPost[];
  players: PlayerInfo[];
  products: Product[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  postSlug,
  blogPosts,
  players,
  products,
  navigate,
  lang
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [postSlug]);

  const post = blogPosts.find(b => b.slug === postSlug) || blogPosts[0];

  if (!post) return null;

  const relatedPlayers = players.filter(pl => post.relatedPlayerSlugs?.includes(pl.slug));
  const relatedProducts = products.filter(p =>
    post.relatedPlayerSlugs?.some(slug =>
      p.playerSlug.toLowerCase().includes(slug.toLowerCase()) ||
      p.tags?.some(t => t.toLowerCase().includes(slug.toLowerCase()))
    )
  ).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Back link */}
      <div>
        <button
          type="button"
          onClick={() => navigate('/journal')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'ka' ? 'ჟურნალში დაბრუნება' : 'Back to Journal'}</span>
        </button>
      </div>

      {/* Article Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-500 font-medium tabular-nums">
          <span className="text-[#007a91] font-semibold">{post.publishDate}</span>
          <span className="text-zinc-300">·</span>
          <span>{formatDaysAgo(post.publishDate, lang)}</span>
          <span className="text-zinc-300">·</span>
          <span className="text-zinc-700">{post.author}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 leading-tight tracking-tight">
          {lang === 'ka' ? post.titleKa : post.titleEn}
        </h1>

        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
          {lang === 'ka' ? post.excerptKa : post.excerptEn}
        </p>
      </header>

      {/* Cover Image */}
      <div className="rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100 flex items-center justify-center p-2 sm:p-4">
        <img
          src={sanitizeImageUrl(post.coverImage)}
          alt={lang === 'ka' ? post.titleKa : post.titleEn}
          onError={handleImageError}
          className="max-h-[720px] w-auto max-w-full rounded-xl object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Article Body Content */}
      <div className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-8">
        <div className="whitespace-pre-line text-zinc-800 text-sm sm:text-base leading-relaxed">
          {lang === 'ka' ? post.contentKa : post.contentEn}
        </div>
      </div>

      {/* Internal links to mentioned player landing pages */}
      {relatedPlayers.length > 0 && (
        <section className="p-6 rounded-2xl bg-white border border-zinc-200 space-y-4">
          <h2 className="text-[11px] font-semibold text-[#007a91] uppercase tracking-[0.2em]">
            {lang === 'ka' ? 'სტატიაში ნახსენები მოთამაშეები' : 'Mentioned Players'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedPlayers.map((pl) => (
              <button
                key={pl.slug}
                type="button"
                onClick={() => navigate(`/player/${pl.slug}`)}
                className="p-3 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-400 text-left flex items-center justify-between transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={sanitizeImageUrl(pl.image)}
                    alt={pl.nameKa}
                    onError={handleImageError}
                    className="w-9 h-9 rounded-full object-cover border border-zinc-200 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-zinc-950 truncate">
                      {lang === 'ka' ? `${pl.nameKa} მაისური` : `${pl.nameEn} Jersey`}
                    </p>
                    <p className="text-[11px] text-[#007a91] font-medium truncate">
                      {lang === 'ka' ? pl.teamKa : pl.teamEn} #{pl.number}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Mentioned Products Cards */}
      {relatedProducts.length > 0 && (
        <section className="space-y-5 pt-6 border-t border-zinc-200">
          <h2 className="text-lg font-extrabold text-zinc-950">
            {lang === 'ka' ? 'შესაბამისი მაისურები მარაგში' : 'Matching Jerseys in Stock'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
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
    </div>
  );
};
