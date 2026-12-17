import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, BookOpen, MessageCircle, Search, Instagram, Layers, MapPin, Award, CheckCircle2, Zap, Tag, Percent, ShoppingBag } from 'lucide-react';
import { Product, PlayerInfo, TeamInfo, BlogPost } from '../types';
import { ProductCard } from '../components/ProductCard';
import Stack from '../components/Stack';
import { MobileSaleShowcase } from '../components/MobileSaleShowcase';
import ShinyText from '../components/reactbits/ShinyText';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import TrueFocus from '../components/reactbits/TrueFocus';
import DecryptedText from '../components/reactbits/DecryptedText';
import ClickSpark from '../components/reactbits/ClickSpark';
import DriftWall, { DriftWallItem } from '../components/reactbits/DriftWall';
import FluxLines from '../components/reactbits/FluxLines';
import { handleImageError, sanitizeImageUrl } from '../lib/imageUtils';
import { formatDaysAgo } from '../lib/dateUtils';
import { INITIAL_PRODUCTS } from '../data/initialData';
import { isBlackFridayActive } from '../lib/promo';
import { HOLIDAY_THEME_ENABLED } from '../lib/holidayTheme';
import { HolidayGiftBox } from '../components/holiday/HolidayGiftBox';

interface HomePageProps {
  products: Product[];
  players: PlayerInfo[];
  teams: TeamInfo[];
  blogPosts: BlogPost[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  players,
  teams,
  blogPosts,
  navigate,
  lang
}) => {
  const validProducts = Array.isArray(products) && products.length > 0 ? products : INITIAL_PRODUCTS;
  const showBlackFriday = isBlackFridayActive();

  const blackFridayProducts = validProducts.filter(p => 
    p.tags?.some(t => t.toLowerCase().includes('black friday') || t.toLowerCase().includes('sale')) ||
    (p.originalPrice && p.originalPrice > p.price) ||
    p.price === 49
  );
  const featuredNicheProducts = validProducts.filter(p => p.isNiche || p.isFeatured).slice(0, 8);
  const saleStackItems = (blackFridayProducts.length > 0 ? blackFridayProducts : validProducts).slice(0, 12);
  const saleStackCards = saleStackItems.map((prod) => (
    <div key={`sale-stack-${prod.id}`} className="relative w-full h-full bg-[#060609] border border-white/25 rounded-2xl overflow-hidden group shadow-2xl select-none">
      <img
        src={sanitizeImageUrl(prod.imageFront)}
        alt={lang === 'ka' ? prod.titleKa : prod.titleEn}
        referrerPolicy="no-referrer"
        onError={handleImageError}
        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent pointer-events-none" />

      {/* Badges */}
      <div className="absolute top-3 left-3 flex items-center space-x-1.5 pointer-events-none">
        <div className="px-2.5 py-1 bg-black border border-white/30 text-white text-[10px] font-black uppercase tracking-wider rounded shadow-lg flex items-center space-x-1">
          <span>🖤 BLACK FRIDAY</span>
        </div>
        {prod.kitType && (
          <div className="px-2 py-0.5 bg-black/80 backdrop-blur-sm border border-white/20 text-zinc-200 text-[10px] font-mono font-bold rounded">
            {prod.kitType}
          </div>
        )}
      </div>

      {prod.sizes && prod.sizes.length > 0 && (
        <div className="absolute top-3 right-3 px-2 py-0.5 bg-black/80 backdrop-blur-sm border border-white/20 text-white text-[10px] font-mono font-bold rounded pointer-events-none">
          {prod.sizes.join(', ')}
        </div>
      )}

      {/* Details */}
      <div className="absolute bottom-4 left-4 right-4 space-y-1.5 text-left">
        <p className="text-[10px] font-bold text-[#00e5ff] uppercase tracking-wider">
          {lang === 'ka' ? prod.nationalTeamKa : prod.nationalTeamEn}
        </p>
        <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-tight line-clamp-1">
          {lang === 'ka' ? prod.titleKa : prod.titleEn}
        </h3>
        <p className="text-xs text-zinc-300 line-clamp-1 italic">
          {lang === 'ka' ? prod.descriptionKa : prod.descriptionEn}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white font-display">{prod.price} ₾</span>
            {prod.originalPrice && (
              <span className="text-xs text-zinc-400 line-through font-mono">{prod.originalPrice} ₾</span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${prod.id}`);
            }}
            className="px-3.5 py-1.5 bg-white hover:bg-[#00e5ff] text-black text-[11px] font-black uppercase tracking-wider transition rounded-lg flex items-center space-x-1.5 cursor-pointer z-10 shadow-lg shadow-white/10"
          >
            <span>{lang === 'ka' ? 'შეკვეთა' : 'View / Order'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  ));

  const driftWallItems: DriftWallItem[] = validProducts.map((prod) => ({
    id: prod.id,
    image: sanitizeImageUrl(prod.imageFront),
    title: lang === 'ka' ? prod.titleKa : prod.titleEn
  }));

  return (
    <div className="space-y-16 pb-16">
      {/* MAIN TOP HERO SECTION: DRIFT WALL + STATS WITH NO MARGIN */}
      <div className="w-full">
        {/* MAIN FIRST DIV: DRIFT WALL HERO */}
        <div className="relative w-full overflow-hidden bg-[#050508] border-b border-white/10">
          <div className="relative w-full h-[580px] sm:h-[700px] flex items-center justify-center">
            <DriftWall
              items={driftWallItems}
              columns={5}
              tileWidth={220}
              tileHeight={140}
              gap={20}
              tilt={16}
              turn={-14}
              perspective={1200}
              depth={120}
              speed={42}
              direction="up"
              variance={0.45}
              parallax={0.6}
              lift={64}
              fade={0.12}
              dim={0.92}
              overlayColor="transparent"
              onTileClick={(item) => {
                if (item.id) navigate(`/product/${item.id}`);
              }}
            />

            {/* Overlay text / CTA overlay */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#050508]/90 via-transparent to-[#050508]/60 flex flex-col items-center justify-between p-6 sm:p-10 text-center z-20">
              <div
                className={`pointer-events-auto backdrop-blur-md bg-black/80 px-5 py-2.5 rounded-full border shadow-2xl flex items-center space-x-3 ${
                  HOLIDAY_THEME_ENABLED ? 'border-amber-300/45' : 'border-white/20'
                }`}
              >
                <img src="/logo.png" alt="FUT Universe Logo" className="w-6 h-6 rounded-full object-contain border border-[#00e5ff]/60 bg-black" referrerPolicy="no-referrer" />
                <span className="text-xs font-black uppercase tracking-widest text-white">
                  {HOLIDAY_THEME_ENABLED
                    ? lang === 'ka'
                      ? 'FUT UNIVERSE • შობა-ახალი წელი 2027'
                      : 'FUT UNIVERSE • HOLIDAY EDITION 2027'
                    : `FUT UNIVERSE • ${lang === 'ka' ? 'თბილისის საფეხბურთო გალერეა' : 'TBILISI FOOTBALL GALLERY'}`}
                </span>
              </div>

              <div
                className={`pointer-events-auto max-w-xl space-y-3 bg-black/85 backdrop-blur-md p-6 sm:p-8 rounded-2xl border shadow-2xl ${
                  HOLIDAY_THEME_ENABLED ? 'border-amber-300/35' : 'border-white/20'
                }`}
              >
                <div className="flex items-center justify-center space-x-2.5">
                  <img src="/logo.png" alt="FUT Universe" className="w-8 h-8 rounded-xl border border-cyan-400/50 shadow-lg shadow-cyan-500/20 object-contain bg-black p-0.5" referrerPolicy="no-referrer" />
                  <span
                    className={`text-xs font-mono font-bold tracking-widest uppercase ${
                      HOLIDAY_THEME_ENABLED ? 'text-amber-300' : 'text-[#00e5ff]'
                    }`}
                  >
                    {HOLIDAY_THEME_ENABLED ? 'FUT UNIVERSE · 2027' : 'FUT UNIVERSE'}
                  </span>
                </div>
                <h2 className="text-xl sm:text-3xl font-black text-white uppercase tracking-tight">
                  {lang === 'ka' ? 'ყველაფერი საფეხბურთო ორბიტის გარშემო.' : 'EVERYTHING AROUND FOOTBALL’S ORBIT'}
                </h2>
                <div className="pt-2 flex justify-center">
                  <ClickSpark sparkColor="#00e5ff">
                    <button
                      onClick={() => navigate('/shop')}
                      className="px-6 py-3 bg-[#00e5ff] hover:bg-[#33ebff] text-black font-black text-xs uppercase tracking-widest flex items-center space-x-2 transition cursor-pointer shadow-xl shadow-cyan-500/20 rounded-xl"
                    >
                      <span>{lang === 'ka' ? 'მაღაზიის დათვალიერება' : 'EXPLORE ALL KITS'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </ClickSpark>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 100% საუკეთესო ხარისხი... STATS BAR DIRECTLY BELOW MAIN DIV (NO MARGIN) */}
        <div className="w-full bg-[#080811] border-b border-white/10 py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-6 text-center sm:text-left divide-x divide-white/10">
              <div className="space-y-1 sm:pl-0">
                <div className="text-3xl sm:text-4xl font-black text-white font-display tracking-tight">100%</div>
                <div className="micro-label">{lang === 'ka' ? 'საუკეთესო ხარისხი' : 'Best Quality'}</div>
              </div>
              <div className="space-y-1 pl-4 sm:pl-8">
                <div className="text-xl sm:text-2xl md:text-3xl font-black text-[#00e5ff] font-display tracking-tight leading-none">{lang === 'ka' ? 'რეტრო და ახალი' : 'Retro & New'}</div>
                <div className="micro-label text-slate-400 text-[10px]">{lang === 'ka' ? 'უდიდესი კოლექცია' : 'Largest Collection'}</div>
              </div>
              <div className="space-y-1 pl-4 sm:pl-8">
                <div className="text-3xl sm:text-4xl font-black text-white font-display tracking-tight">24/7</div>
                <div className="micro-label">{lang === 'ka' ? 'თბილისის ექსპრესი' : 'Tbilisi Velocity'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CHRISTMAS & NEW YEAR INTERACTIVE GIFT BOX (-30% RANDOM SHIRT) */}
      {HOLIDAY_THEME_ENABLED && (
        <HolidayGiftBox products={validProducts} navigate={navigate} lang={lang} />
      )}

      {/* BLACK FRIDAY 🖤🔥 BANNER & SHOWCASE (NOV 27-30 • EVERYTHING 49 GEL) — hidden automatically after Nov 30 */}
      {showBlackFriday && (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#050507] border border-white/20 p-6 sm:p-10 shadow-2xl shadow-black/60">
          {/* FluxLines WebGL Background */}
          <div className="absolute inset-0 pointer-events-none">
            <FluxLines
              colors={['#ffffff', '#e4e4e7', '#00e5ff']}
              glow={2}
              rimWidth={0.2}
              lineWidth={1}
              flowDirection="down"
              mouseInteraction
              clickSwirl
              transparent
              opacity={0.75}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/85 via-[#050507]/55 to-[#050507]/30" />
          </div>

          <div className="relative z-10">
            {/* Top Showcase: Split into Headline/Info on Left & Interactive 3D Stack on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Info & Badges */}
              <div className="lg:col-span-7 space-y-5 text-left">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-black/90 border border-white/30 text-white text-xs font-black uppercase tracking-wider shadow-lg">
                  <span>🖤⚡ BLACK FRIDAY • {lang === 'ka' ? '27–30 ნოემბერი' : 'NOV 27–30'}</span>
                </div>
                
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight leading-tight">
                  {lang === 'ka' 
                    ? 'BLACK FRIDAY — აბსოლუტურად ყველა მაისური 49₾! 🔥' 
                    : 'BLACK FRIDAY — EVERYTHING IS 49 GEL! 🔥'}
                </h2>
                
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {lang === 'ka'
                    ? '27-დან 30 ნოემბრის ჩათვლით, FUT Universe-ში მთელი კოლექცია — Fan Version, Player Version, რეტრო ლეგენდები და საკლუბო მაისურები — ყველაფერი ერთ ფასად, სულ რაღაც 49 ლარად!'
                    : 'From November 27–30, every single jersey in FUT Universe — Fan Version, Player Version, Retro Legends, and Club kits — is flat-priced at just 49 GEL. No exceptions!'}
                </p>

                {/* Price & Date Catch Pills */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/10 border border-white/25 text-zinc-100 text-xs font-bold backdrop-blur-sm">
                    <span>🖤 {lang === 'ka' ? 'ყველა მაისური (Fan • Player • Retro)' : 'ALL KITS (Fan • Player • Retro)'}</span>
                    <span className="text-[#00e5ff] font-mono font-black text-base">— 49₾</span>
                  </div>
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#00e5ff]/10 border border-[#00e5ff]/40 text-[#00e5ff] text-xs font-bold backdrop-blur-sm">
                    <span>📅 {lang === 'ka' ? 'მხოლოდ 27–30 ნოემბერს' : 'Nov 27–30 Only'}</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => navigate('/journal/black-friday-sale-2026')}
                    className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition border border-white/20 flex items-center space-x-2 cursor-pointer backdrop-blur-sm"
                  >
                    <BookOpen className="w-4 h-4 text-[#00e5ff]" />
                    <span>{lang === 'ka' ? 'აქციის დეტალები' : 'Black Friday Details'}</span>
                  </button>
                  <button
                    onClick={() => navigate('/shop?sale=true')}
                    className="px-6 py-3 rounded-xl bg-white hover:bg-[#00e5ff] text-black font-black text-xs uppercase tracking-widest transition flex items-center space-x-2 shadow-lg shadow-white/10 cursor-pointer"
                  >
                    <span>{lang === 'ka' ? 'ყველა 49₾ მაისური' : 'Shop All 49 GEL Kits'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: High-Contrast Interactive Showcase for Black Friday */}
              <div className="lg:col-span-5 relative flex flex-col items-center w-full">
                {/* Mobile version: Ultra-smooth 60fps gesture-based showcase with kit switcher and thumbnail strip */}
                <div className="w-full block lg:hidden">
                  <MobileSaleShowcase
                    products={saleStackItems}
                    lang={lang}
                    onSelectProduct={(id) => navigate(`/product/${id}`)}
                  />
                </div>

                {/* Desktop version: 3D interactive stack */}
                <div className="hidden lg:flex flex-col items-center w-full">
                  <div className="w-full max-w-[320px] sm:max-w-[360px] aspect-[4/5] relative">
                    <Stack
                      randomRotation={true}
                      sensitivity={160}
                      sendToBackOnClick={true}
                      autoplay={true}
                      autoplayDelay={3500}
                      pauseOnHover={true}
                      cards={saleStackCards}
                    />
                  </div>
                  <p className="text-[11px] text-zinc-300 mt-3 flex items-center space-x-1.5 font-medium tracking-wide">
                    <Layers className="w-3.5 h-3.5 text-[#00e5ff]" />
                    <span>
                      {lang === 'ka'
                        ? 'დააჭირეთ ან გადაფურცლეთ BLACK FRIDAY (49₾) მაისურების სანახავად'
                        : 'Click or swipe card to reveal next Black Friday 49 GEL kit'}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* LIBRARY PHILOSOPHY SECTION - ULTRA SLEEK BENTO GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bento Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bento Card 1 - Main Highlight (Span 2 on desktop) */}
            <div className="md:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0d0d1f] via-[#090915] to-[#04040a] border border-white/10 hover:border-[#00e5ff]/50 p-8 sm:p-10 flex flex-col justify-between group transition duration-500 shadow-2xl">
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-[#00e5ff]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#00e5ff]/20 transition duration-700" />
              
              <div className="relative z-10 space-y-4 max-w-xl">
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 text-[10px] font-mono font-extrabold uppercase bg-[#00e5ff] text-black rounded-lg tracking-wider">
                    PLAYER VERSION & RETRO
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">100% IN-STOCK</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight leading-tight group-hover:text-[#00e5ff] transition duration-300">
                  {lang === 'ka' ? 'ექსკლუზიური საფეხბურთო მაისურები' : 'Exclusive Football Jerseys'}
                </h3>

                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                  {lang === 'ka'
                    ? 'ვირცი, კობი მეინუ, ბრუნო ფერნანდეში, ხულიან ალვარესი, ფედერიკო ვალვერდე, ლუის დიაზი და ზიდანის 2006 წლის ლეგენდარული რეტრო მაისური — ყველაფერი ადგილზეა თბილისში.'
                    : 'Florian Wirtz, Kobbie Mainoo, Bruno Fernandes, Julián Álvarez, Federico Valverde, Luis Díaz, and Zidane 2006 retro — available in stock in Tbilisi.'}
                </p>

                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  <span className="px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-zinc-300 font-medium">✓ {lang === 'ka' ? 'ოფიციალური შრიფტები' : 'Official Fonts'}</span>
                  <span className="px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-zinc-300 font-medium">✓ {lang === 'ka' ? 'ჩემპიონთა ლიგის პატჩები' : 'UCL Patches'}</span>
                  <span className="px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-zinc-300 font-medium">✓ {lang === 'ka' ? 'სუნთქვადი ქსოვილი' : 'Player-Spec Fabric'}</span>
                </div>
              </div>

              <div className="relative z-10 pt-8 flex items-center justify-between border-t border-white/10 mt-6">
                <button
                  onClick={() => navigate('/shop')}
                  className="px-6 py-3 bg-[#00e5ff] hover:bg-[#33ebff] text-black font-black text-xs uppercase tracking-widest flex items-center space-x-2 transition cursor-pointer rounded-xl shadow-lg shadow-cyan-500/20"
                >
                  <span>{lang === 'ka' ? 'კატალოგის დათვალიერება' : 'VIEW CATALOG'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="flex items-center space-x-2 text-xs text-zinc-400 font-mono">
                  <MapPin className="w-4 h-4 text-[#00e5ff]" />
                  <span>TBILISI, GEORGIA</span>
                </div>
              </div>
            </div>

            {/* Bento Card 2 - Speed & Location */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c0c1b] to-[#05050d] border border-white/10 hover:border-[#00e5ff]/50 p-8 flex flex-col justify-between group transition duration-500 shadow-xl">
              <div className="space-y-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-[#00e5ff]/10 border border-[#00e5ff]/30 flex items-center justify-center text-[#00e5ff] group-hover:scale-110 transition duration-300">
                  <Zap className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-black text-white uppercase tracking-tight">
                  {lang === 'ka' ? 'სწრაფი მიწოდება' : 'Express Delivery'}
                </h3>

                <p className="text-zinc-400 text-xs leading-relaxed">
                  {lang === 'ka'
                    ? 'შეკვეთა ბარდება იმავე დღეს თბილისში, ხოლო რეგიონებში 1-2 სამუშაო დღეში. Instagram-ით პირდაპირი კონსულტაცია.'
                    : 'Same-day delivery in Tbilisi and 1-2 days across regions. Direct consultation via Instagram.'}
                </p>
              </div>

              <div className="pt-6 relative z-10">
                <button
                  onClick={() => navigate('/contact')}
                  className="w-full py-3 bg-black/60 hover:bg-black/90 border border-white/15 hover:border-[#00e5ff]/50 text-white hover:text-[#00e5ff] font-bold text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition rounded-xl"
                >
                  <MessageCircle className="w-4 h-4 text-[#00e5ff]" />
                  <span>{lang === 'ka' ? 'კონტაქტი & IG' : 'CONTACT & IG'}</span>
                </button>
              </div>
            </div>
          </div>
      </section>

      {/* FEATURED NICHE PICKS CATALOG */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2 text-left">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#00e5ff]/20 text-[#00e5ff] border border-[#00e5ff]/30 uppercase tracking-widest">
              CURATED ARCHIVE
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white uppercase tracking-tight">
              {lang === 'ka' ? 'ექსკლუზიური არქივი & ახალი კოლექცია' : 'EXCLUSIVE ARCHIVE & NEW CATALOG'}
            </h2>
            <p className="text-xs text-zinc-400">
              {lang === 'ka' ? 'მოთამაშეები, რომლებსაც ჭეშმარიტი ფეხბურთის მოყვარულები ეძებენ' : 'Kits sought after by true football aficionados'}
            </p>
          </div>

          <ClickSpark sparkColor="#00e5ff">
            <button
              onClick={() => navigate('/shop')}
              className="px-4 py-2.5 bg-black hover:bg-zinc-900 border border-white/20 text-white hover:text-[#00e5ff] text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition cursor-pointer"
            >
              <span>{lang === 'ka' ? 'ყველა მაისურის ნახვა' : 'View Full Catalog'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </ClickSpark>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredNicheProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(id) => navigate(`/product/${id}`)}
              lang={lang}
            />
          ))}
        </div>
      </section>

      {/* INSTAGRAM FEED STRIP (@futt_universe) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Instagram className="w-5 h-5 text-[#00e5ff]" />
            <h3 className="text-base font-bold text-white">
              Instagram: <a href="https://instagram.com/futt_universe" target="_blank" rel="noreferrer" className="text-[#00e5ff] hover:underline">@futt_universe</a>
            </h3>
          </div>
          <a
            href="https://instagram.com/futt_universe"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-[#00e5ff] hover:underline font-semibold"
          >
            {lang === 'ka' ? 'გამოყევით ინსტაგრამზე' : 'Follow on Instagram'}
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {validProducts.slice(0, 4).map((item) => (
            <a
              key={item.id}
              href="https://instagram.com/futt_universe"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden border border-slate-800 bg-slate-950"
            >
              <img src={sanitizeImageUrl(item.imageFront)} alt={lang === 'ka' ? item.titleKa : item.titleEn} onError={handleImageError} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center p-2 text-center">
                <p className="text-xs font-semibold text-white flex items-center space-x-1">
                  <Instagram className="w-3.5 h-3.5 text-[#00e5ff]" />
                  <span>{lang === 'ka' ? item.titleKa : item.titleEn}</span>
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SEO JOURNAL PREVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-[#00e5ff] uppercase tracking-widest">FOOTBALL JOURNAL</span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {lang === 'ka' ? 'ქართული საფეხბურთო სტატიები & გიდი' : 'Georgian Football Journal'}
            </h2>
          </div>
          <button
            onClick={() => navigate('/journal')}
            className="text-xs text-[#00e5ff] hover:underline font-semibold flex items-center space-x-1"
          >
            <span>{lang === 'ka' ? 'ყველა სტატია' : 'All Articles'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.slice(0, 3).map((post) => (
            <SpotlightCard
              key={post.slug}
              onClick={() => navigate(`/journal/${post.slug}`)}
              className="p-5 border-white/10 bg-[#090915] hover:border-[#00e5ff]/50 cursor-pointer transition group"
              spotlightColor="rgba(0, 229, 255, 0.15)"
            >
              <div className="flex flex-col justify-between h-full space-y-4 text-left">
                <div className="space-y-3">
                  <div className="aspect-[16/9] rounded-xl overflow-hidden bg-black">
                    <img src={sanitizeImageUrl(post.coverImage)} alt={post.titleKa} onError={handleImageError} className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex items-center space-x-2 text-[11px] text-zinc-400">
                    <span className="text-[#00e5ff] font-mono">{post.publishDate}</span>
                    <span>•</span>
                    <span>{formatDaysAgo(post.publishDate, lang)}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-[#00e5ff] transition line-clamp-2">
                    {lang === 'ka' ? post.titleKa : post.titleEn}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2">
                    {lang === 'ka' ? post.excerptKa : post.excerptEn}
                  </p>
                </div>

                <div className="text-xs text-[#00e5ff] font-semibold flex items-center space-x-1 pt-2 border-t border-white/10">
                  <span>{lang === 'ka' ? 'სრულად წაკითხვა' : 'Read Article'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
};
