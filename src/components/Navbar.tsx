import React, { useState } from 'react';
import { Search, Menu, X, ArrowRight, Instagram, Clock, Send } from 'lucide-react';
import { Product, PlayerInfo, TeamInfo } from '../types';
import { sanitizeImageUrl, handleImageError } from '../lib/imageUtils';
import { HOLIDAY_THEME_ENABLED } from '../lib/holidayTheme';
import { HolidayGarland } from './holiday/HolidayGarland';

interface NavbarProps {
  currentPath: string;
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
  setLang: (lang: 'ka' | 'en') => void;
  products: Product[];
  players: PlayerInfo[];
  teams: TeamInfo[];
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  navigate,
  lang,
  setLang,
  products,
  players,
  teams
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const filteredProducts = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.titleKa.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.playerKa.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.playerEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.nationalTeamKa.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 4)
    : [];

  const filteredPlayers = searchQuery.trim()
    ? players
        .filter(
          (pl) =>
            pl.nameKa.toLowerCase().includes(searchQuery.toLowerCase()) ||
            pl.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
            pl.slug.includes(searchQuery.toLowerCase())
        )
        .slice(0, 3)
    : [];

  const filteredTeams = searchQuery.trim()
    ? teams
        .filter(
          (t) =>
            t.nameKa.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.slug.includes(searchQuery.toLowerCase())
        )
        .slice(0, 3)
    : [];

  const handleSelectResult = (path: string) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    navigate(path);
  };

  const navItems = [
    { path: '/', labelKa: 'მთავარი', labelEn: 'Home' },
    { path: '/shop', labelKa: 'კატალოგი', labelEn: 'Catalog' },
    { path: '/journal', labelKa: 'ჟურნალი', labelEn: 'Journal' },
    { path: '/about', labelKa: 'შესახებ', labelEn: 'About' },
    { path: '/contact', labelKa: 'კონტაქტი', labelEn: 'Contact' }
  ];

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b ${
        HOLIDAY_THEME_ENABLED
          ? 'bg-white/95 border-zinc-200/90 shadow-xs'
          : 'bg-white/95 border-zinc-200'
      }`}
    >
      {HOLIDAY_THEME_ENABLED && <HolidayGarland lang={lang} />}

      {/* Clean 3-Zone Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="cursor-pointer flex items-center gap-3 group select-none shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007a91] rounded-lg"
        >
          <div className="w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/logo.png"
              alt="FUT Universe"
              className="w-full h-full object-contain p-0.5 group-hover:scale-105 transition-transform duration-200"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-display font-extrabold text-2xl tracking-tight text-zinc-950 uppercase whitespace-nowrap">
            FUT <span className="text-[#007a91]">UNIVERSE</span>
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Text Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold">
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-zinc-950 font-bold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#007a91]'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {lang === 'ka' ? item.labelKa : item.labelEn}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search Action + Hidden Admin Entry + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="h-10 px-3.5 rounded-lg bg-zinc-100 hover:bg-zinc-200/80 border border-zinc-200 text-zinc-800 transition flex items-center gap-2 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4 text-[#007a91]" />
            <span className="hidden sm:inline">{lang === 'ka' ? 'ძებნა' : 'Search'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="w-2 h-8 opacity-0 cursor-default select-none"
            tabIndex={-1}
            aria-hidden="true"
          >
            Admin
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden w-10 h-10 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-800 flex items-center justify-center cursor-pointer"
          >
            {isMenuOpen ? <X className="w-5 h-5 text-[#007a91]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-zinc-200 px-4 pt-3 pb-5 space-y-1.5 shadow-lg">
          {navItems.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  navigate(item.path);
                }}
                className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm transition cursor-pointer ${
                  isActive
                    ? 'bg-zinc-100 text-zinc-950 font-bold'
                    : 'text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 font-medium'
                }`}
              >
                {lang === 'ka' ? item.labelKa : item.labelEn}
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-zinc-200 flex items-center justify-between gap-3">
            <a
              href="https://www.instagram.com/futt_universe/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-[#007a91] font-bold"
            >
              <Instagram className="w-4 h-4" />
              <span>{lang === 'ka' ? 'Instagram-ით შეკვეთა' : 'Order via Instagram'}</span>
            </a>
            <button
              type="button"
              onClick={() => setLang(lang === 'ka' ? 'en' : 'ka')}
              className="px-3 py-1.5 rounded-lg text-xs bg-zinc-100 text-zinc-800 border border-zinc-200 font-semibold cursor-pointer"
            >
              {lang === 'ka' ? 'English' : 'ქართული'}
            </button>
          </div>
        </div>
      )}

      {/* Global Instant Search Overlay */}
      {isSearchOpen && (
        <div
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 z-50 bg-zinc-950/60 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-zinc-200 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-zinc-200 flex items-center gap-3 bg-zinc-50">
              <Search className="w-5 h-5 text-[#007a91] shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder={
                  lang === 'ka'
                    ? 'მოძებნეთ მოთამაშე ან გუნდი (მაგ. ვირცი, ვალვერდე, ზიდანი...)'
                    : 'Search player or team...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-zinc-900 placeholder-zinc-400 text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="p-1.5 rounded-lg hover:bg-zinc-200 text-zinc-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 max-h-[70vh] overflow-y-auto space-y-6 bg-white">
              {!searchQuery.trim() && (
                <div className="py-4 space-y-3">
                  <p className="text-xs text-zinc-500 font-semibold">
                    {lang === 'ka' ? 'პოპულარული ძიებები' : 'Popular Searches'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Florian Wirtz',
                      'Kobbie Mainoo',
                      'Valverde',
                      'Zidane 2006',
                      'Julián Álvarez',
                      'Bruno Fernandes',
                      'Luis Díaz'
                    ].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setSearchQuery(term)}
                        className="px-3 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200 text-xs text-zinc-800 hover:border-[#007a91] hover:text-[#007a91] font-medium transition cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredPlayers.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-zinc-500 mb-2">
                    {lang === 'ka' ? 'მოთამაშეები' : 'Players'}
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {filteredPlayers.map((pl) => (
                      <div
                        key={pl.slug}
                        onClick={() => handleSelectResult(`/player/${pl.slug}`)}
                        className="p-3 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 cursor-pointer flex items-center justify-between transition"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={sanitizeImageUrl(pl.image)}
                            alt={pl.nameKa}
                            onError={handleImageError}
                            className="w-10 h-10 rounded-full object-cover border border-zinc-200"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className="text-sm font-bold text-zinc-900">
                              {pl.nameKa} ({pl.nameEn})
                            </p>
                            <p className="text-xs text-[#007a91] font-medium">
                              {pl.teamKa} #{pl.number} · {pl.position}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-zinc-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredTeams.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-zinc-500 mb-2">
                    {lang === 'ka' ? 'ნაკრებები' : 'National Teams'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredTeams.map((t) => (
                      <div
                        key={t.slug}
                        onClick={() => handleSelectResult(`/team/${t.slug}`)}
                        className="p-3 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 cursor-pointer flex items-center gap-3 transition"
                      >
                        <span className="text-xl">{t.flagEmoji}</span>
                        <div>
                          <p className="text-sm font-bold text-zinc-900">{t.nameKa}</p>
                          <p className="text-xs text-zinc-500">{t.nameEn}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredProducts.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-zinc-500 mb-2">
                    {lang === 'ka' ? 'მაისურები' : 'Jerseys'}
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {filteredProducts.map((prod) => (
                      <div
                        key={prod.id}
                        onClick={() => handleSelectResult(`/product/${prod.id}`)}
                        className="p-3 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 cursor-pointer flex items-center justify-between transition"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={sanitizeImageUrl(prod.imageFront)}
                            alt={prod.titleKa}
                            onError={handleImageError}
                            className="w-12 h-12 rounded-lg object-cover border border-zinc-200"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className="text-sm font-bold text-zinc-900">{prod.titleKa}</p>
                            <p className="text-xs text-zinc-500">
                              {prod.nationalTeamKa} · {prod.kitType}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-zinc-950 font-mono tabular-nums">
                          {prod.price} ₾
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {searchQuery.trim() &&
                filteredPlayers.length === 0 &&
                filteredTeams.length === 0 &&
                filteredProducts.length === 0 && (
                  <div className="py-6 px-5 rounded-xl bg-zinc-50 border border-zinc-200 text-center space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007a91]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'ka' ? 'ჩამოტანა შეკვეთით · 14-15 დღეში' : 'Custom Order · 14-15 Days'}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-base font-bold text-zinc-900">
                        {lang === 'ka'
                          ? `ვერ იპოვეთ "${searchQuery}"? ჩამოგიტანთ შეკვეთით.`
                          : `Can't find "${searchQuery}"? We import it in 14-15 days.`}
                      </h4>
                      <p className="text-xs text-zinc-600 max-w-md mx-auto">
                        {lang === 'ka'
                          ? 'ნებისმიერი კლუბის, ნაკრების თუ რეტრო მოდელის მაისურს ჩამოგიტანთ სასურველი მოთამაშის სახელითა და ნომრით.'
                          : 'We import any club, national team, or retro kit with official name and number printing.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      <a
                        href="https://www.instagram.com/futt_universe/"
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition flex items-center gap-1.5"
                      >
                        <Instagram className="w-3.5 h-3.5" />
                        <span>{lang === 'ka' ? 'შეკვეთა Instagram-ზე' : 'Order via Instagram'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleSelectResult('/contact')}
                        className="px-4 py-2 rounded-lg bg-white border border-zinc-300 text-zinc-800 text-xs font-semibold hover:border-zinc-400 transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5 text-[#007a91]" />
                        <span>{lang === 'ka' ? 'საკონტაქტო ფორმა' : 'Contact Form'}</span>
                      </button>
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
