import React from 'react';
import { MessageCircle, Instagram, Facebook, Truck, Snowflake } from 'lucide-react';
import { TikTokIcon } from './TikTokIcon';
import { COLLECTIONS } from '../lib/collections';
import { HOLIDAY_THEME_ENABLED } from '../lib/holidayTheme';
import { PlayerInfo, TeamInfo } from '../types';

interface FooterProps {
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
  players: PlayerInfo[];
  teams: TeamInfo[];
}

export const Footer: React.FC<FooterProps> = ({ navigate, lang }) => {
  return (
    <footer className="bg-white border-t border-zinc-200 text-zinc-600 text-sm">
      {/* Editorial Brand Banner — clean, no giant ghost watermark */}
      <div
        className={`border-b py-12 px-4 ${
          HOLIDAY_THEME_ENABLED
            ? 'border-emerald-950/20 bg-gradient-to-br from-[#071a12] via-[#0c1d18] to-[#121318] text-white'
            : 'border-zinc-200 bg-zinc-950 text-white'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center space-y-3.5">
          {HOLIDAY_THEME_ENABLED ? (
            <p className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-amber-300 tracking-wide">
              <Snowflake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'ka'
                  ? 'გილოცავთ შობა-ახალ წელს 2027 · FUT Universe თბილისი'
                  : 'Merry Christmas & Happy New Year 2027 · FUT Universe Tbilisi'}
              </span>
            </p>
          ) : (
            <p className="text-xs font-semibold text-[#00e5ff] tracking-wide">
              FUT Universe · Tbilisi Football Archive
            </p>
          )}

          <h2 className="display-large text-white text-balance">
            ყველაფერი საფეხბურთო{' '}
            <span className={HOLIDAY_THEME_ENABLED ? 'text-amber-300' : 'text-[#00e5ff]'}>
              ორბიტის გარშემო
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            {lang === 'ka'
              ? 'თბილისის საფეხბურთო ბიბლიოთეკა და არქივი — ორიგინალი კლუბების, ნაკრებების და რეტრო მაისურები მარაგში და შეკვეთით.'
              : 'Tbilisi football jersey library and archive — authentic club, national team, and retro kits in stock and on custom order.'}
          </p>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center overflow-hidden p-0.5">
              <img
                src="/logo.png"
                alt="FUT Universe"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display font-extrabold text-xl text-zinc-950 tracking-wide uppercase">
              FUT UNIVERSE
            </span>
          </div>

          <p className="text-xs text-zinc-600 leading-relaxed max-w-sm">
            {lang === 'ka'
              ? 'საფეხბურთო მაისურების ბიბლიოთეკა თბილისში. ოფიციალური კოლექციები, იშვიათი მოთამაშეები და რეტრო კლასიკა.'
              : 'Football jersey library in Tbilisi. Official collections, rare player editions, and retro classics.'}
          </p>

          <div className="flex items-center gap-2 text-xs text-zinc-700 font-medium">
            <Truck className="w-4 h-4 text-[#007a91] shrink-0" />
            <span>
              {lang === 'ka'
                ? 'მიწოდება თბილისში იმავე დღეს · მთელ საქართველოში'
                : 'Same-day delivery in Tbilisi · Nationwide shipping'}
            </span>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="https://www.tiktok.com/@fut.universe8"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 flex items-center justify-center transition"
              title="TikTok @fut.universe8"
            >
              <TikTokIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/futt_universe/"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-700 hover:text-[#007a91] hover:border-[#007a91] flex items-center justify-center transition"
              title="Instagram @futt_universe"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/p/Fut-Universe-61590795092247/"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-700 hover:text-[#007a91] hover:border-[#007a91] flex items-center justify-center transition"
              title="Facebook Fut Universe"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://m.me/61590795092247"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-700 hover:text-[#007a91] hover:border-[#007a91] flex items-center justify-center transition"
              title="Facebook Messenger"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Store Links */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-bold text-zinc-950 tracking-wide">
            {lang === 'ka' ? 'ნავიგაცია' : 'Navigation'}
          </h4>
          <ul className="space-y-2 text-xs">
            {[
              { href: '/shop', ka: 'სრული კატალოგი', en: 'Full Catalog' },
              { href: '/journal', ka: 'საფეხბურთო ჟურნალი', en: 'Football Journal' },
              { href: '/about', ka: 'ჩვენ შესახებ', en: 'About Us' },
              { href: '/contact', ka: 'კონტაქტი და მიწოდება', en: 'Contact & Delivery' }
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(link.href);
                  }}
                  className="text-zinc-600 hover:text-zinc-950 transition"
                >
                  {lang === 'ka' ? link.ka : link.en}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Curated Collections */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="text-xs font-bold text-zinc-950 tracking-wide">
            {lang === 'ka' ? 'კოლექციები' : 'Collections'}
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
            {COLLECTIONS.map((c) => (
              <li key={c.slug}>
                <a
                  href={`/collection/${c.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/collection/${c.slug}`);
                  }}
                  className="text-zinc-600 hover:text-zinc-950 transition"
                >
                  {lang === 'ka' ? c.titleKa : c.titleEn}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="opacity-0 cursor-default select-none text-xs"
                tabIndex={-1}
                aria-hidden="true"
              >
                Admin
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Quiet Bottom Copyright Bar */}
      <div className="border-t border-zinc-200 bg-zinc-50 py-4 px-4 text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2027 FUT Universe Tbilisi. {lang === 'ka' ? 'ყველა უფლება დაცულია.' : 'All rights reserved.'}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/privacy');
              }}
              className="hover:text-zinc-900 transition"
            >
              {lang === 'ka' ? 'კონფიდენციალურობა' : 'Privacy Policy'}
            </a>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                navigate('/terms');
              }}
              className="hover:text-zinc-900 transition"
            >
              {lang === 'ka' ? 'წესები და პირობები' : 'Terms'}
            </a>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <a
              href="https://www.instagram.com/futt_universe/"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-700 hover:text-[#007a91] font-semibold transition"
            >
              @futt_universe
            </a>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <a href="/sitemap.xml" className="hover:text-zinc-800 transition">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
