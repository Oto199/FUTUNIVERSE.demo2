import React, { useState, useMemo } from 'react';
import {
  SlidersHorizontal,
  X,
  RotateCcw,
  Filter,
  Clock,
  PackageCheck,
  Send,
  Instagram,
  ShieldCheck,
  ArrowRight,
  Search
} from 'lucide-react';
import { promoLabel } from '../lib/promo';
import { Product, PlayerInfo, TeamInfo, FilterState, Size } from '../types';
import { ProductCard } from '../components/ProductCard';
import { TOP_CLUBS, TOP_NATIONS } from '../data/teamsList';

interface ShopPageProps {
  products: Product[];
  players: PlayerInfo[];
  teams: TeamInfo[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
  initialFilter?: Partial<FilterState>;
  /** Overrides the header title/intro (used by collection pages) */
  heading?: string;
  intro?: string;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  teams,
  navigate,
  lang,
  initialFilter,
  heading,
  intro
}) => {
  const [filterState, setFilterState] = useState<FilterState>({
    nationalTeam: initialFilter?.nationalTeam || 'all',
    club: initialFilter?.club || 'all',
    player: initialFilter?.player || 'all',
    category: initialFilter?.category || 'all',
    kitType: initialFilter?.kitType || 'all',
    size: initialFilter?.size || 'all',
    minPrice: initialFilter?.minPrice || 0,
    maxPrice: initialFilter?.maxPrice || 500,
    sortBy: initialFilter?.sortBy || 'newest',
    searchQuery: initialFilter?.searchQuery || '',
    isOnSaleOnly: initialFilter?.isOnSaleOnly || false,
    isFeaturedOnly: initialFilter?.isFeaturedOnly || false,
    isInStockOnly: initialFilter?.isInStockOnly || false,
    isWc26Only: initialFilter?.isWc26Only || false,
    isNicheOnly: initialFilter?.isNicheOnly || false,
  });

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Extract unique clubs for club filter dropdown
  const uniqueClubs = useMemo(() => {
    const set = new Set<string>();
    products.forEach(p => {
      if (p.clubKa) set.add(p.clubKa);
      if (p.clubEn) set.add(p.clubEn);
    });
    return Array.from(set);
  }, [products]);

  // COMBINABLE FILTER LOGIC
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search Query
      if (filterState.searchQuery.trim()) {
        const q = filterState.searchQuery.toLowerCase();
        const matchesTitle = p.titleKa.toLowerCase().includes(q) || p.titleEn.toLowerCase().includes(q);
        const matchesPlayer = p.playerKa.toLowerCase().includes(q) || p.playerEn.toLowerCase().includes(q);
        const matchesTeam = p.nationalTeamKa.toLowerCase().includes(q) || p.nationalTeamEn.toLowerCase().includes(q);
        const matchesTag = p.tags.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesPlayer && !matchesTeam && !matchesTag) return false;
      }

      // Nationality / National Team Filter
      if (filterState.nationalTeam !== 'all') {
        const target = filterState.nationalTeam.toLowerCase().trim();
        const matchedNation = TOP_NATIONS.find(n => n.slug === target || n.nameEn.toLowerCase() === target || n.nameKa.toLowerCase() === target);

        const nameKa = (matchedNation?.nameKa || target).toLowerCase();
        const nameEn = (matchedNation?.nameEn || target).toLowerCase();

        const nKa = (p.nationalTeamKa || '').toLowerCase();
        const nEn = (p.nationalTeamEn || '').toLowerCase();
        const titleKa = p.titleKa.toLowerCase();
        const titleEn = p.titleEn.toLowerCase();
        const slug = (p.teamSlug || '').toLowerCase();

        const matches = nKa.includes(nameKa) || nKa.includes(target) ||
                        nEn.includes(nameEn) || nEn.includes(target) ||
                        slug === target ||
                        titleKa.includes(nameKa) || titleKa.includes(target) ||
                        titleEn.includes(nameEn) || titleEn.includes(target) ||
                        p.tags.some(t => {
                          const tagLower = t.toLowerCase();
                          return tagLower.includes(nameKa) || tagLower.includes(nameEn) || tagLower.includes(target);
                        });

        if (!matches) return false;
      }

      // Club / Team Filter
      if (filterState.club !== 'all') {
        const target = filterState.club.toLowerCase().trim();
        const matchedClub = TOP_CLUBS.find(c => c.slug === target || c.nameEn.toLowerCase() === target || c.nameKa.toLowerCase() === target);
        const matchedNation = TOP_NATIONS.find(n => n.slug === target || n.nameEn.toLowerCase() === target || n.nameKa.toLowerCase() === target);

        const nameKa = (matchedClub?.nameKa || matchedNation?.nameKa || target).toLowerCase();
        const nameEn = (matchedClub?.nameEn || matchedNation?.nameEn || target).toLowerCase();

        const cKa = (p.clubKa || '').toLowerCase();
        const cEn = (p.clubEn || '').toLowerCase();
        const nKa = (p.nationalTeamKa || '').toLowerCase();
        const nEn = (p.nationalTeamEn || '').toLowerCase();
        const titleKa = p.titleKa.toLowerCase();
        const titleEn = p.titleEn.toLowerCase();
        const slug = (p.teamSlug || '').toLowerCase();

        const matches = cKa.includes(nameKa) || cKa.includes(target) ||
                        cEn.includes(nameEn) || cEn.includes(target) ||
                        nKa.includes(nameKa) || nKa.includes(target) ||
                        nEn.includes(nameEn) || nEn.includes(target) ||
                        slug === target ||
                        titleKa.includes(nameKa) || titleKa.includes(target) ||
                        titleEn.includes(nameEn) || titleEn.includes(target) ||
                        p.tags.some(t => {
                          const tagLower = t.toLowerCase();
                          return tagLower.includes(nameKa) || tagLower.includes(nameEn) || tagLower.includes(target);
                        });

        if (!matches) return false;
      }

      // Player
      if (filterState.player !== 'all') {
        if (p.playerSlug !== filterState.player && !p.playerEn.toLowerCase().includes(filterState.player.toLowerCase())) {
          return false;
        }
      }

      // Category
      if (filterState.category !== 'all') {
        if (p.category.toLowerCase() !== filterState.category.toLowerCase()) {
          return false;
        }
      }

      // Kit Type (Flexible & Precision Matching)
      if (filterState.kitType !== 'all') {
        const selKit = filterState.kitType.toLowerCase().trim();
        const itemKit = (p.kitType || '').toLowerCase().trim();

        let matchesKit = false;
        if (selKit === 'home') {
          matchesKit = itemKit.includes('home');
        } else if (selKit === 'away') {
          matchesKit = itemKit.includes('away');
        } else if (selKit === 'third') {
          matchesKit = itemKit.includes('third');
        } else if (selKit === 'goalkeeper' || selKit === 'gk') {
          matchesKit = itemKit.includes('goalkeeper') || itemKit.includes('gk') || itemKit.includes('მეკარე');
        } else if (selKit === 'retro') {
          matchesKit = itemKit.includes('retro') || p.tags.some(t => t.toLowerCase().includes('retro'));
        } else if (selKit === 'player' || selKit === 'player version') {
          matchesKit = itemKit.includes('player') || p.tags.some(t => t.toLowerCase().includes('player'));
        } else if (selKit === 'fan' || selKit === 'fan version') {
          matchesKit = itemKit.includes('fan') || p.tags.some(t => t.toLowerCase().includes('fan'));
        } else if (selKit === 'special') {
          matchesKit = itemKit.includes('special') || itemKit.includes('ucl') || itemKit.includes('final');
        } else {
          matchesKit = itemKit === selKit || itemKit.includes(selKit);
        }

        if (!matchesKit) return false;
      }

      // Size
      if (filterState.size !== 'all') {
        if (!p.sizes.includes(filterState.size as Size)) {
          return false;
        }
      }

      // Price
      if (p.price < filterState.minPrice || p.price > filterState.maxPrice) {
        return false;
      }

      // On Sale Only
      if (filterState.isOnSaleOnly) {
        const isDiscounted = Boolean(p.originalPrice && p.originalPrice > p.price);
        const hasSaleTag = p.tags.some(t => {
          const l = t.toLowerCase();
          return l === 'sale' || l === 'ფასდაკლება' || l === 'discount';
        });
        if (!isDiscounted && !hasSaleTag) {
          return false;
        }
      }

      // Featured Only
      if (filterState.isFeaturedOnly && !p.isFeatured) {
        return false;
      }

      // In Stock Only
      if (filterState.isInStockOnly && !p.inStock) {
        return false;
      }

      // WC26 Only
      if (filterState.isWc26Only && !p.isWc26) {
        return false;
      }

      // Niche Only
      if (filterState.isNicheOnly && !p.isNiche) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filterState.sortBy === 'price-asc') return a.price - b.price;
      if (filterState.sortBy === 'price-desc') return b.price - a.price;
      if (filterState.sortBy === 'popular') return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      return b.releaseYear - a.releaseYear;
    });
  }, [products, filterState]);

  const resetFilters = () => {
    setFilterState({
      nationalTeam: 'all',
      club: 'all',
      player: 'all',
      category: 'all',
      kitType: 'all',
      size: 'all',
      minPrice: 0,
      maxPrice: 500,
      sortBy: 'newest',
      searchQuery: '',
      isWc26Only: false,
      isNicheOnly: false,
      isOnSaleOnly: false,
      isFeaturedOnly: false,
      isInStockOnly: false,
    });
  };

  const hasActiveFilters =
    filterState.nationalTeam !== 'all' ||
    filterState.club !== 'all' ||
    filterState.player !== 'all' ||
    filterState.category !== 'all' ||
    filterState.kitType !== 'all' ||
    filterState.size !== 'all' ||
    filterState.searchQuery !== '' ||
    filterState.isWc26Only ||
    filterState.isNicheOnly ||
    filterState.isOnSaleOnly ||
    filterState.isFeaturedOnly ||
    filterState.isInStockOnly ||
    filterState.maxPrice < 500;

  const selectClass =
    'w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-medium focus:outline-none focus:border-zinc-950 focus:bg-white transition';

  const toggleBtnClass = (active: boolean) =>
    `px-3 py-2 rounded-xl text-xs font-semibold border transition text-left flex items-center justify-between ${
      active
        ? 'bg-zinc-950 text-white border-zinc-950'
        : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:bg-white'
    }`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Editorial Catalog Header */}
      <header className="pb-6 border-b border-zinc-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
            FUT Universe Catalog
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950">
            {heading || (lang === 'ka' ? 'მაისურების კატალოგი' : 'Full Jersey Catalog')}
          </h1>
          <p className="text-sm text-zinc-600 max-w-2xl leading-relaxed">
            {intro ||
              (lang === 'ka'
                ? 'გაფილტრეთ კლუბის, ნაკრების, ფორმის ტიპის ან ზომის მიხედვით. ყველა მაისური ხელმისაწვდომია თბილისში.'
                : 'Filter by club, national team, kit type, or size. Ready for fast delivery in Tbilisi.')}
          </p>
        </div>

        <div className="text-xs font-medium text-zinc-500 tabular-nums shrink-0">
          {lang === 'ka'
            ? `სულ ${filteredProducts.length} მაისური`
            : `${filteredProducts.length} jerseys shown`}
        </div>
      </header>

      {/* Main Layout: Sidebar Filters + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Mobile Filter Trigger */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border border-zinc-200 rounded-2xl">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center gap-2 text-sm font-semibold text-zinc-950"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#007a91]" />
            <span>
              {lang === 'ka' ? 'ფილტრები' : 'Filters'} ({filteredProducts.length})
            </span>
          </button>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-zinc-500 hover:text-zinc-950 underline"
            >
              {lang === 'ka' ? 'გასუფთავება' : 'Reset'}
            </button>
          )}
        </div>

        {/* Sidebar Filters (Desktop sticky card & Mobile full-screen sheet) */}
        <aside
          className={`${
            isMobileFilterOpen
              ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto'
              : 'hidden lg:block bg-white border border-zinc-200 rounded-2xl p-5 lg:sticky lg:top-24'
          } space-y-5`}
        >
          <div className="flex items-center justify-between pb-3.5 border-b border-zinc-200">
            <h2 className="text-xs font-bold text-zinc-950 uppercase tracking-wider flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-[#007a91]" />
              <span>{lang === 'ka' ? 'ფილტრები' : 'Filters'}</span>
            </h2>
            <div className="flex items-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-medium text-zinc-500 hover:text-zinc-950 flex items-center gap-1 transition"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{lang === 'ka' ? 'გასუფთავება' : 'Reset'}</span>
                </button>
              )}
              {isMobileFilterOpen && (
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 text-zinc-500 hover:text-zinc-950"
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* 1. Search Bar */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
              {lang === 'ka' ? 'ძებნა' : 'Search'}
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder={lang === 'ka' ? 'მოთამაშე ან გუნდი...' : 'Player or team...'}
                value={filterState.searchQuery}
                onChange={(e) => setFilterState(prev => ({ ...prev, searchQuery: e.target.value }))}
                className="w-full bg-zinc-50 border border-zinc-300 rounded-xl pl-9 pr-8 py-2.5 text-xs text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 focus:bg-white transition"
              />
              {filterState.searchQuery && (
                <button
                  type="button"
                  onClick={() => setFilterState(prev => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* 2. Team / Club Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
              {lang === 'ka' ? 'გუნდი / კლუბი' : 'Club or Team'}
            </label>
            <select
              value={filterState.club}
              onChange={(e) => setFilterState(prev => ({ ...prev, club: e.target.value }))}
              className={selectClass}
            >
              <option value="all">{lang === 'ka' ? 'ყველა კლუბი და გუნდი' : 'All Clubs & Teams'}</option>

              <optgroup label={lang === 'ka' ? 'პოპულარული კლუბები' : 'Top Clubs'}>
                {TOP_CLUBS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {lang === 'ka' ? `${c.nameKa} (${c.nameEn})` : c.nameEn}
                  </option>
                ))}
              </optgroup>

              <optgroup label={lang === 'ka' ? 'ეროვნული ნაკრებები' : 'National Teams'}>
                {TOP_NATIONS.map((n) => (
                  <option key={n.slug} value={n.slug}>
                    {lang === 'ka' ? `${n.nameKa} (${n.nameEn})` : n.nameEn}
                  </option>
                ))}
              </optgroup>

              {uniqueClubs.filter(uc => !TOP_CLUBS.some(tc => tc.nameKa === uc || tc.nameEn === uc)).length > 0 && (
                <optgroup label={lang === 'ka' ? 'სხვა კლუბები' : 'Other Clubs'}>
                  {uniqueClubs
                    .filter(uc => !TOP_CLUBS.some(tc => tc.nameKa === uc || tc.nameEn === uc))
                    .map((club) => (
                      <option key={club} value={club}>
                        {club}
                      </option>
                    ))}
                </optgroup>
              )}
            </select>
          </div>

          {/* 3. Nationality / National Team Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
              {lang === 'ka' ? 'ეროვნული ნაკრები' : 'National Team'}
            </label>
            <select
              value={filterState.nationalTeam}
              onChange={(e) => setFilterState(prev => ({ ...prev, nationalTeam: e.target.value }))}
              className={selectClass}
            >
              <option value="all">{lang === 'ka' ? 'ყველა ნაკრები' : 'All National Teams'}</option>

              <optgroup label={lang === 'ka' ? 'ნაკრებები' : 'Popular National Teams'}>
                {TOP_NATIONS.map((n) => (
                  <option key={n.slug} value={n.slug}>
                    {lang === 'ka' ? `${n.nameKa} (${n.nameEn})` : n.nameEn}
                  </option>
                ))}
              </optgroup>

              {teams.filter(t => !TOP_NATIONS.some(tn => tn.slug === t.slug || tn.nameKa === t.nameKa)).length > 0 && (
                <optgroup label={lang === 'ka' ? 'სხვა ნაკრებები' : 'Other National Teams'}>
                  {teams
                    .filter(t => !TOP_NATIONS.some(tn => tn.slug === t.slug || tn.nameKa === t.nameKa))
                    .map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {lang === 'ka' ? `${t.nameKa} (${t.nameEn})` : t.nameEn}
                      </option>
                    ))}
                </optgroup>
              )}
            </select>
          </div>

          {/* 4. Kit Type Filter */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
              {lang === 'ka' ? 'ფორმის ტიპი' : 'Kit Type'}
            </label>
            <select
              value={filterState.kitType}
              onChange={(e) => setFilterState(prev => ({ ...prev, kitType: e.target.value }))}
              className={selectClass}
            >
              <option value="all">{lang === 'ka' ? 'ყველა ფორმის ტიპი' : 'All Kit Types'}</option>
              <option value="Home">{lang === 'ka' ? 'საშინაო (Home)' : 'Home'}</option>
              <option value="Away">{lang === 'ka' ? 'საგარეო (Away)' : 'Away'}</option>
              <option value="Third">{lang === 'ka' ? 'მესამე (Third)' : 'Third'}</option>
              <option value="Goalkeeper">{lang === 'ka' ? 'მეკარის (Goalkeeper)' : 'Goalkeeper'}</option>
              <option value="Retro">{lang === 'ka' ? 'რეტრო (Retro Classic)' : 'Retro Classic'}</option>
              <option value="Player Version">{lang === 'ka' ? 'პროფესიონალური (Player Version)' : 'Player Version'}</option>
              <option value="Fan Version">{lang === 'ka' ? 'ფან ვერსია (Fan Version)' : 'Fan Version'}</option>
              <option value="Special">{lang === 'ka' ? 'სპეციალური / UCL Final' : 'Special / UCL Final'}</option>
            </select>
          </div>

          {/* 5. Collections & Availability */}
          <div className="space-y-2 pt-3 border-t border-zinc-200">
            <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider block">
              {lang === 'ka' ? 'კოლექციები' : 'Collections'}
            </label>
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => setFilterState(prev => ({ ...prev, isOnSaleOnly: !prev.isOnSaleOnly }))}
                className={toggleBtnClass(filterState.isOnSaleOnly)}
              >
                <span>{promoLabel(lang)}</span>
                {filterState.isOnSaleOnly && <span className="text-[10px] opacity-80">✓</span>}
              </button>

              <button
                type="button"
                onClick={() => setFilterState(prev => ({ ...prev, isWc26Only: !prev.isWc26Only }))}
                className={toggleBtnClass(filterState.isWc26Only)}
              >
                <span>{lang === 'ka' ? 'ახალი კოლექცია (WC 2026)' : 'New Collection (WC 2026)'}</span>
                {filterState.isWc26Only && <span className="text-[10px] opacity-80">✓</span>}
              </button>

              <button
                type="button"
                onClick={() => setFilterState(prev => ({ ...prev, isNicheOnly: !prev.isNicheOnly }))}
                className={toggleBtnClass(filterState.isNicheOnly)}
              >
                <span>{lang === 'ka' ? 'ექსკლუზიური არქივი' : 'Exclusive Archive'}</span>
                {filterState.isNicheOnly && <span className="text-[10px] opacity-80">✓</span>}
              </button>

              <button
                type="button"
                onClick={() => setFilterState(prev => ({ ...prev, isFeaturedOnly: !prev.isFeaturedOnly }))}
                className={toggleBtnClass(filterState.isFeaturedOnly)}
              >
                <span>{lang === 'ka' ? 'პოპულარული' : 'Featured'}</span>
                {filterState.isFeaturedOnly && <span className="text-[10px] opacity-80">✓</span>}
              </button>

              <button
                type="button"
                onClick={() => setFilterState(prev => ({ ...prev, isInStockOnly: !prev.isInStockOnly }))}
                className={toggleBtnClass(filterState.isInStockOnly)}
              >
                <span>{lang === 'ka' ? 'მხოლოდ მარაგშია' : 'In Stock Only'}</span>
                {filterState.isInStockOnly && <span className="text-[10px] opacity-80">✓</span>}
              </button>
            </div>
          </div>

          {/* 6. Size Filter */}
          <div className="space-y-2 pt-3 border-t border-zinc-200">
            <label className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider block">
              {lang === 'ka' ? 'ზომა' : 'Size'}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {['all', 'S', 'M', 'L', 'XL', 'XXL', 'Kids'].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFilterState(prev => ({ ...prev, size: sz }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    filterState.size === sz
                      ? 'bg-zinc-950 text-white border-zinc-950'
                      : 'bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:bg-white'
                  }`}
                >
                  {sz === 'all' ? (lang === 'ka' ? 'ყველა' : 'All') : sz}
                </button>
              ))}
            </div>
          </div>

          {/* 7. Price Range Slider */}
          <div className="space-y-2 pt-3 border-t border-zinc-200">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                {lang === 'ka' ? 'მაქს. ფასი' : 'Max Price'}
              </span>
              <span className="font-bold text-zinc-950 tabular-nums">{filterState.maxPrice} ₾</span>
            </div>
            <input
              type="range"
              min="50"
              max="500"
              step="10"
              value={filterState.maxPrice}
              onChange={(e) => setFilterState(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
              className="w-full accent-zinc-950 cursor-pointer"
            />
          </div>

          {isMobileFilterOpen && (
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full py-3 rounded-xl bg-zinc-950 text-white font-semibold text-sm"
            >
              {lang === 'ka' ? 'შედეგების ნახვა' : 'Apply Filters'} ({filteredProducts.length})
            </button>
          )}
        </aside>

        {/* Main Product Grid Column */}
        <main className="lg:col-span-3 space-y-6">
          {/* Clean Toolbar: Count + Sort */}
          <div className="px-4 py-3 rounded-2xl bg-white border border-zinc-200 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-zinc-600 font-medium">
              <span>{lang === 'ka' ? 'ნაპოვნია ' : 'Showing '}</span>
              <strong className="text-zinc-950 font-bold tabular-nums">{filteredProducts.length}</strong>
              <span>{lang === 'ka' ? ' ნივთი' : ' items'}</span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-zinc-500 font-medium">{lang === 'ka' ? 'სორტირება:' : 'Sort:'}</span>
              <select
                value={filterState.sortBy}
                onChange={(e) => setFilterState(prev => ({ ...prev, sortBy: e.target.value as FilterState['sortBy'] }))}
                className="bg-zinc-50 border border-zinc-300 text-zinc-900 font-semibold rounded-lg px-3 py-1.5 focus:outline-none focus:border-zinc-950"
              >
                <option value="newest">{lang === 'ka' ? 'ახალი დამატებული' : 'Newest'}</option>
                <option value="price-asc">{lang === 'ka' ? 'ფასი: დაბლიდან მაღლა' : 'Price: Low to High'}</option>
                <option value="price-desc">{lang === 'ka' ? 'ფასი: მაღლიდან დაბლა' : 'Price: High to Low'}</option>
                <option value="popular">{lang === 'ka' ? 'პოპულარული' : 'Most Popular'}</option>
              </select>
            </div>
          </div>

          {/* Active Removable Filter Chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-zinc-500 font-medium">
                {lang === 'ka' ? 'აქტიური:' : 'Active:'}
              </span>
              {filterState.isOnSaleOnly && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, isOnSaleOnly: false }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-950 text-xs text-white flex items-center gap-1.5 font-medium"
                >
                  <span>{promoLabel(lang)}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.nationalTeam !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, nationalTeam: 'all' }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-900 border border-zinc-300 flex items-center gap-1.5 font-medium"
                >
                  <span>{filterState.nationalTeam}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.club !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, club: 'all' }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-900 border border-zinc-300 flex items-center gap-1.5 font-medium"
                >
                  <span>{filterState.club}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.player !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, player: 'all' }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-900 border border-zinc-300 flex items-center gap-1.5 font-medium"
                >
                  <span>{filterState.player}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.kitType !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, kitType: 'all' }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-900 border border-zinc-300 flex items-center gap-1.5 font-medium"
                >
                  <span>{filterState.kitType}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.size !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, size: 'all' }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-900 border border-zinc-300 flex items-center gap-1.5 font-medium"
                >
                  <span>{lang === 'ka' ? `ზომა ${filterState.size}` : `Size ${filterState.size}`}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.isWc26Only && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, isWc26Only: false }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-950 text-xs text-white flex items-center gap-1.5 font-medium"
                >
                  <span>WC 2026</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.isFeaturedOnly && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, isFeaturedOnly: false }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-900 border border-zinc-300 flex items-center gap-1.5 font-medium"
                >
                  <span>{lang === 'ka' ? 'პოპულარული' : 'Featured'}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.isInStockOnly && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, isInStockOnly: false }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-900 border border-zinc-300 flex items-center gap-1.5 font-medium"
                >
                  <span>{lang === 'ka' ? 'მარაგშია' : 'In Stock'}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.isNicheOnly && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, isNicheOnly: false }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-900 border border-zinc-300 flex items-center gap-1.5 font-medium"
                >
                  <span>{lang === 'ka' ? 'ექსკლუზიური არქივი' : 'Exclusive Archive'}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {filterState.maxPrice < 500 && (
                <button
                  type="button"
                  onClick={() => setFilterState(p => ({ ...p, maxPrice: 500 }))}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-900 border border-zinc-300 flex items-center gap-1.5 font-medium tabular-nums"
                >
                  <span>≤ {filterState.maxPrice} ₾</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          )}

          {/* Product Cards Grid */}
          {filteredProducts.length > 0 ? (
            <div className="space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={(id) => navigate(`/product/${id}`)}
                    lang={lang}
                  />
                ))}
              </div>

              {/* Clean Custom Order Banner */}
              <div className="p-6 rounded-2xl bg-white border border-zinc-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[#007a91] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-zinc-950">
                      {lang === 'ka'
                        ? 'ვერ იპოვეთ სასურველი მაისური? ჩამოგიტანთ 14-15 დღეში'
                        : "Can't find your jersey? We import any kit in 14-15 days"}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-0.5">
                      {lang === 'ka'
                        ? 'ნებისმიერი კლუბი, ნაკრები, რეტრო მოდელი და ოფიციალური ბეჭდვა.'
                        : 'Any club, national team, retro classic, and custom official player printing.'}
                    </p>
                  </div>
                </div>
                <a
                  href="https://www.instagram.com/futt_universe/"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 px-5 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs transition inline-flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{lang === 'ka' ? 'შეკვეთა Instagram-ზე' : 'Order on Instagram'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl bg-white border border-zinc-200 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
                {lang === 'ka' ? 'ინდივიდუალური შეკვეთა · 14-15 დღეში' : 'Custom Order Service · 14-15 Days'}
              </p>

              <div className="space-y-2.5 max-w-xl mx-auto">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
                  {lang === 'ka'
                    ? 'ვერ იპოვეთ სასურველი მაისური? ჩამოგიტანთ შეკვეთით'
                    : "Can't find the jersey you want? We'll order it for you"}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {lang === 'ka'
                    ? 'FUT Universe-ში შეგიძლიათ შეუკვეთოთ მსოფლიოს ნებისმიერი კლუბის, ნაკრების თუ ისტორიული რეტრო სეზონის მაისური. ჩამოტანა ხდება 14-15 დღეში.'
                    : 'At FUT Universe, you can order any club, national team, or vintage retro jersey, delivered straight to Tbilisi in 14-15 days.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto text-left">
                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
                  <div className="flex items-center gap-2 text-zinc-950 font-bold text-xs">
                    <Clock className="w-4 h-4 text-[#007a91]" />
                    <span>{lang === 'ka' ? '14-15 დღეში ჩამოტანა' : '14-15 Days Delivery'}</span>
                  </div>
                  <p className="text-[11px] text-zinc-600">
                    {lang === 'ka' ? 'სწრაფი საერთაშორისო რეისი პირდაპირ თბილისში' : 'Express international transit straight to Tbilisi'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
                  <div className="flex items-center gap-2 text-zinc-950 font-bold text-xs">
                    <PackageCheck className="w-4 h-4 text-[#007a91]" />
                    <span>{lang === 'ka' ? 'ნებისმიერი გუნდი და მოთამაშე' : 'Any Club & Player'}</span>
                  </div>
                  <p className="text-[11px] text-zinc-600">
                    {lang === 'ka' ? 'სახელი, ნომერი და ოფიციალური პაჩები (S-4XL)' : 'Custom name, number, and tournament sleeve patches (S-4XL)'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
                  <div className="flex items-center gap-2 text-zinc-950 font-bold text-xs">
                    <ShieldCheck className="w-4 h-4 text-[#007a91]" />
                    <span>{lang === 'ka' ? 'ხარისხის გარანტია' : 'Quality Checked'}</span>
                  </div>
                  <p className="text-[11px] text-zinc-600">
                    {lang === 'ka' ? 'სუნთქვადი Dry-Fit ქსოვილი და შემოწმებული ბეჭდვა' : 'Breathable fabrics and inspected official prints'}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="https://www.instagram.com/futt_universe/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm transition inline-flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{lang === 'ka' ? 'შეკვეთა Instagram-ზე' : 'Order via Instagram'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 font-semibold text-xs sm:text-sm transition inline-flex items-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#007a91]" />
                  <span>{lang === 'ka' ? 'შეკვეთის ფორმა' : 'Order Form'}</span>
                </button>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-4 py-3 rounded-xl text-zinc-600 hover:text-zinc-950 text-xs font-semibold transition inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{lang === 'ka' ? 'ფილტრების გასუფთავება' : 'Reset Filters'}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
