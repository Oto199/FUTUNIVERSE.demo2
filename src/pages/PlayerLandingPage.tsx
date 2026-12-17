import React, { useEffect } from 'react';
import { ArrowLeft, MessageCircle, ArrowRight, Instagram } from 'lucide-react';
import { PlayerInfo, Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { handleImageError, INLINE_SVG_JERSEY, sanitizeImageUrl } from '../lib/imageUtils';

interface PlayerLandingPageProps {
  playerSlug: string;
  players: PlayerInfo[];
  products: Product[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const PlayerLandingPage: React.FC<PlayerLandingPageProps> = ({
  playerSlug,
  players,
  products,
  navigate,
  lang
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [playerSlug]);

  const player = players.find(p => p.slug === playerSlug) || {
    slug: playerSlug,
    nameKa: playerSlug.charAt(0).toUpperCase() + playerSlug.slice(1),
    nameEn: playerSlug.charAt(0).toUpperCase() + playerSlug.slice(1),
    teamKa: 'საერთაშორისო',
    teamEn: 'International',
    teamSlug: 'germany',
    position: 'მოთამაშე',
    number: 10,
    bioKa: `${playerSlug}-ს ოფიციალური მაისურები FUT Universe-ის თბილისის ბიბლიოთეკაში.`,
    bioEn: `Official ${playerSlug} jerseys in FUT Universe Tbilisi library.`,
    wc26Role: 'ნაკრების წევრი',
    image: INLINE_SVG_JERSEY
  };

  const playerProducts = products.filter(
    p => p.playerSlug === player.slug || p.playerEn.toLowerCase().includes(player.nameEn.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Back Link */}
      <div>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'ka' ? 'კატალოგში დაბრუნება' : 'Back to Catalog'}</span>
        </button>
      </div>

      {/* Player Editorial Hero */}
      <section className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
              {lang === 'ka' ? player.teamKa : player.teamEn} · #{player.number} · {player.position}
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight leading-tight">
              {lang === 'ka'
                ? `${player.nameKa} მაისური — ${player.teamKa}`
                : `${player.nameEn} Jersey — ${player.teamEn}`}
            </h1>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-700 text-sm leading-relaxed space-y-1.5">
              <p>{lang === 'ka' ? player.bioKa : player.bioEn}</p>
              {player.wc26Role && (
                <p className="text-xs text-[#007a91] font-semibold">{player.wc26Role}</p>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://www.instagram.com/futt_universe/"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs inline-flex items-center gap-2 transition"
              >
                <Instagram className="w-4 h-4" />
                <span>{lang === 'ka' ? 'Instagram-ზე წერა' : 'Order via Instagram'}</span>
              </a>

              <a
                href="https://m.me/61590795092247"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 font-semibold text-xs inline-flex items-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4 text-[#007a91]" />
                <span>{lang === 'ka' ? 'Messenger-ზე წერა' : 'Order via Messenger'}</span>
              </a>

              <button
                type="button"
                onClick={() => navigate(`/team/${player.teamSlug}`)}
                className="px-4 py-3 rounded-xl text-zinc-700 hover:text-zinc-950 font-semibold text-xs transition inline-flex items-center gap-1.5"
              >
                <span>
                  {lang === 'ka'
                    ? `${player.teamKa}-ს ყველა მაისური`
                    : `All ${player.teamEn} Jerseys`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
              <img
                src={sanitizeImageUrl(playerProducts[0]?.imageFront || player.image)}
                alt={player.nameKa}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={handleImageError}
              />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS IN STOCK FOR THIS PLAYER */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4 pb-3 border-b border-zinc-200">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
              {lang === 'ka' ? 'მარაგი' : 'Library Inventory'}
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-950">
              {lang === 'ka'
                ? `${player.nameKa}-ს ხელმისაწვდომი მაისურები`
                : `Available ${player.nameEn} Jerseys`}
            </h2>
          </div>
          <span className="text-xs font-medium text-zinc-500 tabular-nums shrink-0">
            {playerProducts.length} {lang === 'ka' ? 'მაისური' : 'kits'}
          </span>
        </div>

        {playerProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {playerProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelect={(id) => navigate(`/product/${id}`)}
                lang={lang}
              />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-white border border-zinc-200 text-center space-y-3">
            <p className="text-sm text-zinc-950 font-bold">
              {lang === 'ka'
                ? `${player.nameKa}-ს მაისური ჩამოდის შეკვეთით 14-15 დღეში`
                : `${player.nameEn} kits are available on custom order (14-15 days)`}
            </p>
            <p className="text-xs text-zinc-600 max-w-md mx-auto">
              {lang === 'ka'
                ? 'დაგვიკავშირდით Instagram-ზე ან Messenger-ში და ჩამოგიტანთ ორიგინალ პრინტს თქვენს ზომაზე.'
                : 'Message us on Instagram or Messenger to order with official player printing in your size.'}
            </p>
            <a
              href="https://www.instagram.com/futt_universe/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs transition"
            >
              <Instagram className="w-4 h-4" />
              <span>{lang === 'ka' ? 'ინდივიდუალური შეკვეთა Instagram-ზე' : 'Custom Order on Instagram'}</span>
            </a>
          </div>
        )}
      </section>
    </div>
  );
};
