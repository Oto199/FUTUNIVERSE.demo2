import React, { useEffect } from 'react';
import { ArrowLeft, MessageCircle, ArrowRight, Instagram } from 'lucide-react';
import { TeamInfo, Product, PlayerInfo } from '../types';
import { ProductCard } from '../components/ProductCard';
import { INLINE_SVG_JERSEY } from '../lib/imageUtils';
import { teamDisplayName } from '../lib/collections';

interface TeamLandingPageProps {
  teamSlug: string;
  teams: TeamInfo[];
  products: Product[];
  players: PlayerInfo[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const TeamLandingPage: React.FC<TeamLandingPageProps> = ({
  teamSlug,
  teams,
  products,
  players,
  navigate,
  lang
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [teamSlug]);

  const clubName = teamDisplayName(teamSlug, teams, products);
  const team = teams.find(t => t.slug === teamSlug) || {
    slug: teamSlug,
    nameKa: clubName.ka,
    nameEn: clubName.en,
    flagEmoji: '',
    descriptionKa: `${clubName.ka}-ს საფეხბურთო მაისურები თბილისში — ახალი და რეტრო ფორმები FUT Universe-ში.`,
    descriptionEn: `${clubName.en} football jerseys in Tbilisi — new and retro kits at FUT Universe.`,
    heroImage: INLINE_SVG_JERSEY
  };

  const teamProducts = products.filter(
    p => p.teamSlug === team.slug || p.nationalTeamEn.toLowerCase() === team.nameEn.toLowerCase()
  );

  const teamPlayers = players.filter(pl => pl.teamSlug === team.slug);
  const isClub = !teams.some(t => t.slug === teamSlug);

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

      {/* Team Editorial Hero */}
      <section className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-10">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2.5">
            {team.flagEmoji && !isClub && (
              <span className="text-2xl leading-none">{team.flagEmoji}</span>
            )}
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
              {isClub
                ? (lang === 'ka' ? 'კლუბის არქივი' : 'Club Archive')
                : (lang === 'ka' ? 'ეროვნული ნაკრების არქივი' : 'National Team Archive')}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight leading-tight">
            {lang === 'ka' ? `${team.nameKa} მაისურები` : `${team.nameEn} Jerseys`}
          </h1>

          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            {lang === 'ka' ? team.descriptionKa : team.descriptionEn}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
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
          </div>
        </div>
      </section>

      {/* Team Roster Player Page Links */}
      {teamPlayers.length > 0 && (
        <section className="p-6 rounded-2xl bg-white border border-zinc-200 space-y-3.5">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
            {lang === 'ka' ? `${team.nameKa} — მოთამაშეები` : `${team.nameEn} — Players`}
          </h2>
          <div className="flex flex-wrap gap-2">
            {teamPlayers.map((pl) => (
              <button
                key={pl.slug}
                type="button"
                onClick={() => navigate(`/player/${pl.slug}`)}
                className="px-3.5 py-2 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-400 text-zinc-900 text-xs font-semibold inline-flex items-center gap-2 transition"
              >
                <span>{lang === 'ka' ? pl.nameKa : pl.nameEn} #{pl.number}</span>
                <ArrowRight className="w-3 h-3 text-[#007a91]" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Team Products Grid */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4 pb-3 border-b border-zinc-200">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
              {lang === 'ka' ? 'მარაგი' : 'Inventory'}
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-950">
              {lang === 'ka'
                ? `${team.nameKa}-ს ყველა ხელმისაწვდომი ფორმა`
                : `All Available ${team.nameEn} Kits`}
            </h2>
          </div>
          <span className="text-xs font-medium text-zinc-500 tabular-nums shrink-0">
            {teamProducts.length} {lang === 'ka' ? 'მაისური' : 'items'}
          </span>
        </div>

        {teamProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelect={(id) => navigate(`/product/${id}`)}
                lang={lang}
              />
            ))}
          </div>
        ) : (
          <div className="p-10 text-center rounded-2xl bg-white border border-zinc-200 space-y-2.5">
            <p className="text-sm text-zinc-950 font-bold">
              {lang === 'ka'
                ? `${team.nameKa} — ახალი მაისურების მიღება იგეგმება`
                : `${team.nameEn} — New Kits Arriving Soon`}
            </p>
            <p className="text-xs text-zinc-600">
              {lang === 'ka'
                ? 'დაგვიკავშირდით Instagram-ზე ან Messenger-ში წინასწარი შეკვეთისთვის (14-15 დღე).'
                : 'Message us on Instagram or Messenger to pre-order any kit (14-15 days).'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
