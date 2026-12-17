import React from 'react';
import { ShieldCheck, Sparkles, Instagram, CheckCircle2, Clock, Send, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  navigate: (path: string) => void;
  lang: 'ka' | 'en';
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate, lang }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Editorial Header */}
      <header className="pb-8 border-b border-zinc-200 space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
          {lang === 'ka' ? 'ჩვენი ფილოსოფია' : 'Our Mission & Archive'}
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 tracking-tight leading-tight">
          {lang === 'ka' ? 'ყველაფერი საფეხბურთო ორბიტის გარშემო' : 'Built Around Football Kit Culture'}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
          {lang === 'ka'
            ? 'FUT Universe შეიქმნა თბილისში, როგორც საფეხბურთო მაისურების ბიბლიოთეკა და არქივი. ჩვენ არ ვართ უბრალოდ მაღაზია — ჩვენ ვართ სივრცე, სადაც საფეხბურთო კულტურა ცოცხლობს.'
            : 'FUT Universe was established in Tbilisi as a curated football jersey library and archive for dedicated collectors and fans.'}
        </p>
      </header>

      {/* SPECIAL ORDER SERVICE: 14-15 DAYS IMPORT */}
      <section className="p-6 sm:p-10 rounded-2xl bg-white border border-zinc-200 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
            <Clock className="w-3.5 h-3.5" />
            <span>{lang === 'ka' ? 'ინდივიდუალური შეკვეთა · 14-15 დღეში' : 'Custom Orders · 14-15 Days'}</span>
          </span>
          <span className="text-xs font-semibold text-zinc-600">
            {lang === 'ka' ? 'ნებისმიერი კლუბი, ნაკრები და რეტრო' : 'Any Club, National Team & Retro'}
          </span>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
            {lang === 'ka'
              ? 'ვერ იპოვეთ სასურველი მაისური? ჩამოგიტანთ 14-15 დღეში'
              : "Can't find your jersey? We import it in 14-15 days"}
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed max-w-3xl">
            {lang === 'ka'
              ? 'თუ კატალოგში თქვენი საყვარელი გუნდის, ნაკრების ან რეტრო სეზონის ფორმა ამ ეტაპზე არ არის, გთავაზობთ ინდივიდუალური ჩამოტანის სერვისს. აირჩიეთ მოთამაშე, ნომერი და ოფიციალური ტურნირის პაჩები — მაისური თქვენთან იქნება 14-15 დღეში.'
              : 'If your club kit, national jersey, or vintage retro shirt is not currently in local stock, our custom import service delivers it to Tbilisi in 14-15 days with official printing and sleeve patches.'}
          </p>
        </div>

        {/* 3 Step Process */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2">
            <span className="text-xs font-bold text-[#007a91] tabular-nums">01</span>
            <h3 className="text-sm font-bold text-zinc-950">
              {lang === 'ka' ? 'აირჩიეთ მაისური' : 'Choose Any Jersey'}
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {lang === 'ka' ? 'ნებისმიერი ლიგა, სეზონი, რეტრო თუ ნაკრები სასურველი ზომით (S-4XL)' : 'Any league, classic retro, or national squad in sizes S-4XL'}
            </p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2">
            <span className="text-xs font-bold text-[#007a91] tabular-nums">02</span>
            <h3 className="text-sm font-bold text-zinc-950">
              {lang === 'ka' ? 'დაგვიკავშირდით' : 'Contact Our Team'}
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {lang === 'ka' ? 'გამოგვიგზავნეთ ფოტო ან მოთამაშის სახელი Instagram-ზე' : 'Send a screenshot or kit details via Instagram Direct'}
            </p>
          </div>

          <div className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2">
            <span className="text-xs font-bold text-[#007a91] tabular-nums">03</span>
            <h3 className="text-sm font-bold text-zinc-950">
              {lang === 'ka' ? 'მიიღეთ 14-15 დღეში' : 'Receive in 14-15 Days'}
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {lang === 'ka' ? 'სწრაფი საერთაშორისო ტრანზიტი და მიწოდება თბილისში' : 'Direct international transit and delivery straight to your door'}
            </p>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://www.instagram.com/futt_universe/"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm transition inline-flex items-center gap-2"
          >
            <Instagram className="w-4 h-4" />
            <span>{lang === 'ka' ? 'ინდივიდუალური შეკვეთა Instagram-ზე' : 'Custom Order on Instagram'}</span>
          </a>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 font-semibold text-xs sm:text-sm transition inline-flex items-center gap-2"
          >
            <Send className="w-4 h-4 text-[#007a91]" />
            <span>{lang === 'ka' ? 'საკონტაქტო ფორმა' : 'Contact Form'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="px-4 py-3 rounded-xl text-zinc-600 hover:text-zinc-950 text-xs font-semibold transition inline-flex items-center gap-1"
          >
            <span>{lang === 'ka' ? 'მარაგში არსებული კატალოგი' : 'Browse In-Stock Kits'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Story Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-7 rounded-2xl bg-white border border-zinc-200 space-y-3.5">
          <div className="w-10 h-10 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[#007a91]">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-extrabold text-zinc-950">
            {lang === 'ka' ? 'რატომ ექსკლუზიური კოლექციები?' : 'Why We Stock Exclusive Kits'}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
            {lang === 'ka'
              ? 'ჩვენთან იპოვით რეალურ მარაგში არსებულ ექსკლუზიურ მაისურებს: ფლორიან ვირცი (Player Version), კობი მეინუ, ბრუნო ფერნანდეში, ხულიან ალვარესი, ფედერიკო ვალვერდე (Player Version), ლუის დიაზი და ზიდანის 2006 წლის ლეგენდარული რეტრო ფორმა.'
              : 'Our library carries curated in-stock kits including Florian Wirtz (Player Version), Kobbie Mainoo, Bruno Fernandes, Julián Álvarez, Federico Valverde (Player Version), Luis Díaz, and Zidane 2006 retro.'}
          </p>
        </div>

        <div className="p-7 rounded-2xl bg-white border border-zinc-200 space-y-3.5">
          <div className="w-10 h-10 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[#007a91]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-extrabold text-zinc-950">
            {lang === 'ka' ? 'ხარისხი და საფეხბურთო არქივი' : 'Quality & Football Archive'}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
            {lang === 'ka'
              ? 'ყოველი მაისური FUT Universe-ის ბიბლიოთეკაში გადის დეტალურ შემოწმებას. სუნთქვადი Dry-Fit ქსოვილი, ორიგინალი პრინტი და ნაქარგი ემბლემები. თბილისში ადგილზე მიწოდება ხორციელდება იმავე დღეს.'
              : 'Every kit in our library undergoes careful quality inspection with authentic heat-pressed nameprints and woven emblems, backed by same-day delivery in Tbilisi.'}
          </p>
        </div>
      </section>

      {/* Highlights & Guarantees */}
      <section className="p-7 rounded-2xl bg-white border border-zinc-200 space-y-5">
        <h3 className="text-base font-bold text-zinc-950">
          {lang === 'ka' ? 'FUT Universe თბილისის გარანტიები' : 'FUT Universe Guarantees'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-semibold text-zinc-800">
          <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#007a91] shrink-0" />
            <span>{lang === 'ka' ? 'ოფიციალური პრინტები' : 'Official Printing'}</span>
          </div>
          <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#007a91] shrink-0" />
            <span>{lang === 'ka' ? 'შეკვეთით 14-15 დღეში' : '14-15d Custom Orders'}</span>
          </div>
          <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#007a91] shrink-0" />
            <span>{lang === 'ka' ? 'თბილისში 2 საათში' : '2hr Tbilisi Express'}</span>
          </div>
          <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#007a91] shrink-0" />
            <span>{lang === 'ka' ? 'ზომის შეცვლის გარანტია' : 'Easy Size Exchange'}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
export default AboutPage;
