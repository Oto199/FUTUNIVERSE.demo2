import React, { useEffect, useState } from 'react';

interface CookieBannerProps {
  lang: 'ka' | 'en';
  navigate: (path: string) => void;
  elevatedOnMobile?: boolean;
}

const CONSENT_KEY = 'fut_cookie_consent_v1';

export const CookieBanner: React.FC<CookieBannerProps> = ({
  lang,
  navigate,
  elevatedOnMobile = false
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (saved === 'accepted' || saved === 'declined') return;
    } catch {
      return;
    }

    const timer = window.setTimeout(() => setVisible(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const handleChoice = (value: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label={lang === 'ka' ? 'ქუქი-ფაილების შეტყობინება' : 'Cookie notice'}
      className={`fixed left-4 right-4 sm:right-auto sm:max-w-sm z-40 rounded-2xl bg-white/95 backdrop-blur-md border border-zinc-200 p-4 shadow-xl shadow-zinc-900/10 ${
        elevatedOnMobile ? 'bottom-20 lg:bottom-4' : 'bottom-4'
      }`}
    >
      <p className="text-xs text-zinc-700 leading-relaxed">
        {lang === 'ka'
          ? 'ვიყენებთ ბრაუზერის მეხსიერებას საიტის სწრაფი მუშაობისთვის და ანონიმურ ანალიტიკას. დეტალები იხილეთ '
          : 'We use browser storage for faster browsing and privacy-friendly analytics. Read our '}
        <button
          type="button"
          onClick={() => navigate('/privacy')}
          className="text-[#007a91] font-semibold hover:underline cursor-pointer"
        >
          {lang === 'ka' ? 'კონფიდენციალურობის პოლიტიკაში' : 'Privacy Policy'}
        </button>
        .
      </p>

      <div className="flex items-center gap-2 mt-3">
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="flex-1 py-2 px-3 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-semibold transition cursor-pointer"
        >
          {lang === 'ka' ? 'ვეთანხმები' : 'Accept'}
        </button>
        <button
          type="button"
          onClick={() => handleChoice('declined')}
          className="py-2 px-3 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-semibold transition cursor-pointer"
        >
          {lang === 'ka' ? 'უარყოფა' : 'Decline'}
        </button>
      </div>
    </div>
  );
};
