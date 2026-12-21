import React from 'react';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';

interface NotFoundPageProps {
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ navigate, lang }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="p-8 sm:p-12 rounded-2xl bg-white border border-zinc-200 text-center space-y-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#007a91]">
          {lang === 'ka' ? 'შეცდომა 404' : 'Error 404'}
        </p>

        <div className="space-y-3">
          <p className="text-6xl sm:text-8xl font-extrabold font-display tracking-tight text-zinc-950 leading-none tabular-nums">
            404
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
            {lang === 'ka' ? 'გვერდი ვერ მოიძებნა' : 'Page Not Found'}
          </h1>
          <p className="text-sm text-zinc-600 max-w-md mx-auto leading-relaxed">
            {lang === 'ka'
              ? 'მოთხოვნილი მისამართი არ არსებობს ან მაისური გადატანილია. დაათვალიერეთ ჩვენი სრული კატალოგი ან დაბრუნდით მთავარ გვერდზე.'
              : 'The page you are looking for does not exist or may have moved. Browse our jersey catalog or return to the homepage.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="px-6 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition cursor-pointer"
          >
            <span>{lang === 'ka' ? 'კატალოგის ნახვა' : 'Browse Catalog'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'ka' ? 'მთავარი გვერდი' : 'Back to Home'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-4 py-3 rounded-xl text-zinc-600 hover:text-zinc-950 font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#007a91]" />
            <span>{lang === 'ka' ? 'კონტაქტი' : 'Contact Us'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
