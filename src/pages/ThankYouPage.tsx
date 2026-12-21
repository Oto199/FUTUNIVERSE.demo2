import React, { useEffect } from 'react';
import { CheckCircle2, Instagram, MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface ThankYouPageProps {
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ navigate, lang }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="p-8 sm:p-12 rounded-2xl bg-white border border-zinc-200 text-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>

        <div className="space-y-2.5 max-w-lg mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
            {lang === 'ka' ? 'შეტყობინება მიღებულია' : 'Message Received'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            {lang === 'ka' ? 'გმადლობთ დაკავშირებისთვის' : 'Thank You for Reaching Out'}
          </h1>
          <p className="text-sm text-zinc-600 leading-relaxed">
            {lang === 'ka'
              ? 'თქვენი შეტყობინება წარმატებით გაიგზავნა. FUT Universe-ის გუნდი დაგიკავშირდებათ უახლოეს დროში. უფრო სწრაფი პასუხისთვის შეგიძლიათ მოგვწეროთ პირდაპირ Instagram-ზე ან Messenger-ში.'
              : 'Your message has been received. The FUT Universe team will get back to you shortly. For the fastest reply, message us directly on Instagram or Messenger.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="https://www.instagram.com/futt_universe/"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition"
          >
            <Instagram className="w-4 h-4" />
            <span>Instagram Direct</span>
          </a>

          <a
            href="https://m.me/61590795092247"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition"
          >
            <MessageCircle className="w-4 h-4 text-[#007a91]" />
            <span>Messenger</span>
          </a>
        </div>

        <div className="pt-6 border-t border-zinc-100 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="text-zinc-950 hover:text-[#007a91] inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <span>{lang === 'ka' ? 'კატალოგში დაბრუნება' : 'Continue Browsing Catalog'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <span aria-hidden="true" className="text-zinc-300">·</span>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-zinc-500 hover:text-zinc-950 inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === 'ka' ? 'მთავარი გვერდი' : 'Home'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPage;
