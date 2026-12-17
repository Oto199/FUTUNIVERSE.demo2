import React from 'react';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { BlogPost } from '../types';
import { sanitizeImageUrl, handleImageError } from '../lib/imageUtils';
import { formatDaysAgo } from '../lib/dateUtils';

interface JournalPageProps {
  blogPosts: BlogPost[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const JournalPage: React.FC<JournalPageProps> = ({ blogPosts, navigate, lang }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Editorial Header */}
      <header className="pb-6 border-b border-zinc-200 space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
          Georgian Football Journal
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950">
          {lang === 'ka' ? 'ქართული საფეხბურთო ჟურნალი' : 'Georgian Football Journal'}
        </h1>
        <p className="text-sm text-zinc-600 max-w-2xl leading-relaxed">
          {lang === 'ka'
            ? 'სტატიები ახალი მაისურების, იშვიათი ექსკლუზიური მოთამაშეებისა და საფეხბურთო არქივის კულტურის შესახებ თბილისში.'
            : 'Articles on new kits, rare archive players, and football jersey culture in Tbilisi.'}
        </p>
      </header>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            onClick={() => navigate(`/journal/${post.slug}`)}
            className="group rounded-2xl bg-white border border-zinc-200 hover:border-zinc-400 cursor-pointer transition flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="aspect-[16/10] bg-zinc-100 overflow-hidden">
                <img
                  src={sanitizeImageUrl(post.coverImage)}
                  alt={lang === 'ka' ? post.titleKa : post.titleEn}
                  onError={handleImageError}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center gap-2.5 text-[11px] text-zinc-500 font-medium tabular-nums">
                  <span className="inline-flex items-center gap-1 text-[#007a91] font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.publishDate}</span>
                  </span>
                  <span className="text-zinc-300">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{formatDaysAgo(post.publishDate, lang)}</span>
                  </span>
                </div>

                <h2 className="text-lg font-bold text-zinc-950 group-hover:text-[#007a91] transition leading-snug">
                  {lang === 'ka' ? post.titleKa : post.titleEn}
                </h2>

                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed line-clamp-3">
                  {lang === 'ka' ? post.excerptKa : post.excerptEn}
                </p>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-950 group-hover:text-[#007a91] transition">
              <span>{lang === 'ka' ? 'სრულად წაკითხვა' : 'Read Article'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
