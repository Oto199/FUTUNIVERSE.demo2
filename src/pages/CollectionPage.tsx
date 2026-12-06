import React, { useEffect } from 'react';
import { Product, PlayerInfo, TeamInfo } from '../types';
import { ShopPage } from './ShopPage';
import { COLLECTIONS, collectionProducts, type JerseyCollection } from '../lib/collections';

interface CollectionPageProps {
  collection: JerseyCollection;
  products: Product[];
  players: PlayerInfo[];
  teams: TeamInfo[];
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

/** /collection/<slug>: a searchable intro + the catalog limited to that collection. */
export const CollectionPage: React.FC<CollectionPageProps> = ({ collection, products, players, teams, navigate, lang }) => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [collection.slug]);

  const items = collectionProducts(collection, products, teams);

  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <nav className="flex flex-wrap gap-2" aria-label={lang === 'ka' ? 'კოლექციები' : 'Collections'}>
          {COLLECTIONS.map(c => (
            <a
              key={c.slug}
              href={`/collection/${c.slug}`}
              onClick={e => {
                e.preventDefault();
                navigate(`/collection/${c.slug}`);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                c.slug === collection.slug
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-zinc-700 border-zinc-300 hover:border-black'
              }`}
            >
              {lang === 'ka' ? c.titleKa : c.titleEn}
            </a>
          ))}
        </nav>
      </section>
      <ShopPage
        key={collection.slug}
        products={items}
        players={players}
        teams={teams}
        navigate={navigate}
        lang={lang}
        heading={lang === 'ka' ? collection.titleKa : collection.titleEn}
        intro={lang === 'ka' ? collection.introKa : collection.introEn}
      />
    </div>
  );
};
