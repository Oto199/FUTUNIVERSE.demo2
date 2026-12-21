import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface TermsPageProps {
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const TermsPage: React.FC<TermsPageProps> = ({ navigate, lang }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'ka' ? 'მთავარზე დაბრუნება' : 'Back to Home'}</span>
        </button>
      </div>

      <header className="pb-6 border-b border-zinc-200 space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
          {lang === 'ka' ? 'სამართლებრივი ინფორმაცია' : 'Legal'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
          {lang === 'ka' ? 'წესები და პირობები' : 'Terms of Service'}
        </h1>
        <p className="text-xs text-zinc-500">
          {lang === 'ka' ? 'ბოლო განახლება: დეკემბერი 2026 · FUT Universe თბილისი' : 'Last updated: December 2026 · FUT Universe Tbilisi'}
        </p>
      </header>

      <div className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-8 space-y-6 text-sm text-zinc-700 leading-relaxed">
        {lang === 'ka' ? (
          <>
            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">1. შეკვეთის გაფორმება</h2>
              <p>
                FUT Universe ფუნქციონირებს როგორც ონლაინ მაღაზია (ფიზიკური ფილიალის გარეშე). შეკვეთები დასტურდება პირდაპირ Instagram (@futt_universe), Facebook Messenger-ის ან ვებსაიტის საკონტაქტო ფორმის მეშვეობით. ყველა ფასი მითითებულია ქართულ ლარში (₾).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">2. მიწოდების პირობები</h2>
              <p>
                ადგილზე მარაგში არსებული მაისურები თბილისში ბარდება იმავე დღეს (ხშირ შემთხვევაში 2 საათში), ხოლო საქართველოს რეგიონებში — 1–2 სამუშაო დღეში. ინდივიდუალური შეკვეთით ჩამოსატანი მაისურების მიწოდების ვადა შეადგენს 14–15 დღეს.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">3. ზომის შეცვლა და ხარისხის შემოწმება</h2>
              <p>
                თითოეული მაისური გაგზავნამდე მოწმდება ხარისხზე. მარაგში არსებულ სტანდარტულ მაისურებზე მოქმედებს ზომის შეცვლის შესაძლებლობა იმ პირობით, რომ ნივთი არის ჩაუცმელი, დაუზიანებელი და შენარჩუნებული აქვს ეტიკეტი. ინდივიდუალური სახელის/ნომრის ბეჭდვით შეკვეთილი მოდელების დაბრუნება ხდება მხოლოდ წარმოების დეფექტის შემთხვევაში.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">4. კონტაქტი</h2>
              <p>
                დამატებითი კითხვებისთვის დაგვიკავშირდით{' '}
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="text-[#007a91] font-semibold hover:underline cursor-pointer"
                >
                  კონტაქტის გვერდზე
                </button>{' '}
                ან მოგვწერეთ Instagram-ზე (@futt_universe).
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">1. Placing Orders</h2>
              <p>
                FUT Universe operates exclusively as an online jersey store in Tbilisi (no physical showroom). Orders are confirmed directly via Instagram (@futt_universe), Facebook Messenger, or our contact form. All prices are displayed in Georgian Lari (GEL / ₾).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">2. Delivery & Custom Imports</h2>
              <p>
                In-stock jerseys are delivered same-day within Tbilisi (typically within 2 hours) and within 1–2 business days across other regions of Georgia. Custom-ordered kits are imported and delivered in 14–15 days.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">3. Size Exchanges & Quality</h2>
              <p>
                Every jersey is inspected prior to dispatch. Standard in-stock jerseys are eligible for size exchange provided the item is unworn, unwashed, and has original tags intact. Custom-printed orders may only be returned in the event of a manufacturing defect.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">4. Contact</h2>
              <p>
                For any questions about orders, sizing, or delivery, please reach out via our{' '}
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="text-[#007a91] font-semibold hover:underline cursor-pointer"
                >
                  contact page
                </button>{' '}
                or Instagram (@futt_universe).
              </p>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default TermsPage;
