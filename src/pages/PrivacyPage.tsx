import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface PrivacyPageProps {
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ navigate, lang }) => {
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
          {lang === 'ka' ? 'კონფიდენციალურობის პოლიტიკა' : 'Privacy Policy'}
        </h1>
        <p className="text-xs text-zinc-500">
          {lang === 'ka' ? 'ბოლო განახლება: დეკემბერი 2026 · FUT Universe თბილისი' : 'Last updated: December 2026 · FUT Universe Tbilisi'}
        </p>
      </header>

      <div className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-8 space-y-6 text-sm text-zinc-700 leading-relaxed">
        {lang === 'ka' ? (
          <>
            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">1. რა მონაცემებს ვაგროვებთ</h2>
              <p>
                FUT Universe არის ონლაინ საფეხბურთო მაისურების მაღაზია თბილისში. ჩვენ ვაგროვებთ მხოლოდ იმ ინფორმაციას, რომელსაც თავად გვიგზავნით საკონტაქტო ფორმით (სახელი, საკონტაქტო პროფილი/ნომერი და შეტყობინება) ან პირდაპირ Instagram-სა და Facebook Messenger-ში შეკვეთის დასადასტურებლად.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">2. როგორ ვიყენებთ ინფორმაციას</h2>
              <p>
                მოწოდებული ინფორმაცია გამოიყენება მხოლოდ თქვენს კითხვებზე პასუხის გასაცემად, ზომების დასაზუსტებლად და შეკვეთის მიწოდების ორგანიზებისთვის. ჩვენ არ ვყიდით და არ გადავცემთ თქვენს მონაცემებს მესამე პირებს მარკეტინგული მიზნით.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">3. ქუქი-ფაილები, ბრაუზერის ქეში და ანალიტიკა</h2>
              <p>
                ვებსაიტი იყენებს ბრაუზერის ლოკალურ მეხსიერებას (localStorage და IndexedDB) კატალოგის სწრაფი ჩატვირთვისა და თქვენი არჩევანის დამახსოვრებისთვის. ასევე ვიყენებთ კონფიდენციალურობაზე ორიენტირებულ ანალიტიკას (Umami), რომელიც არ აგროვებს პერსონალურ მონაცემებს და არ იყენებს სარეკლამო თვალთვალის ქუქიებს.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">4. მონაცემთა წაშლა და კონტაქტი</h2>
              <p>
                თუ გსურთ თქვენი გაგზავნილი შეტყობინების წაშლა ან გაქვთ კითხვა კონფიდენციალურობასთან დაკავშირებით, მოგვწერეთ Instagram-ზე (@futt_universe) ან{' '}
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="text-[#007a91] font-semibold hover:underline cursor-pointer"
                >
                  საკონტაქტო გვერდიდან
                </button>
                .
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">1. Information We Collect</h2>
              <p>
                FUT Universe is an online football jersey store based in Tbilisi, Georgia. We only collect information you voluntarily provide through our contact form (name, social handle or phone number, and message) or directly via Instagram and Facebook Messenger when placing an order.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">2. How We Use Information</h2>
              <p>
                Your information is used strictly to answer inquiries, confirm sizing or custom printing requests, and coordinate delivery. We never sell or share your personal details with third-party advertisers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">3. Local Storage, Cookies & Analytics</h2>
              <p>
                We use browser storage (localStorage and IndexedDB) to keep catalog browsing fast and remember your cookie preference. We use privacy-focused analytics (Umami) without invasive ad-tracking cookies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-zinc-950">4. Data Deletion & Contact</h2>
              <p>
                To request removal of a contact inquiry or ask any privacy question, reach out via Instagram (@futt_universe) or our{' '}
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="text-[#007a91] font-semibold hover:underline cursor-pointer"
                >
                  contact page
                </button>
                .
              </p>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default PrivacyPage;
