import React, { useState } from 'react';
import { MessageCircle, Instagram, Facebook, Truck, Send, Check, Clock, ArrowUpRight } from 'lucide-react';
import { TikTokIcon } from '../components/TikTokIcon';
import { dbAddContactMessage } from '../lib/firebase';

interface ContactPageProps {
  lang: 'ka' | 'en';
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang }) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const msgObj = {
        id: `msg-${Date.now()}`,
        name: formData.name,
        contact: formData.phone || 'არ არის მითითებული',
        message: formData.message,
        date: new Date().toLocaleString('ka-GE')
      };

      await dbAddContactMessage(msgObj);

      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(msgObj)
      }).catch(() => {});

      setSubmitted(true);
      setFormData({ name: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      console.error('Contact submission error:', err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <header className="pb-6 border-b border-zinc-200 space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007a91]">
          {lang === 'ka' ? 'კონტაქტი' : 'Get In Touch'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
          {lang === 'ka' ? 'დაგვიკავშირდით FUT Universe-ს' : 'Contact FUT Universe'}
        </h1>
        <p className="text-sm text-zinc-600 max-w-2xl">
          {lang === 'ka'
            ? 'შეკვეთები, 14-15 დღეში ინდივიდუალური ჩამოტანა, ზომების დაზუსტება და ოფიციალური პრინტები.'
            : 'Orders, 14-15 day custom kit imports, size verification, and official prints in Tbilisi.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Direct Social Channels */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200 space-y-5">
          <h2 className="text-base font-bold text-zinc-950 pb-3 border-b border-zinc-100">
            {lang === 'ka' ? 'პირდაპირი სოციალური არხები' : 'Direct Social Channels'}
          </h2>

          <div className="space-y-2.5">
            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center gap-3 text-xs">
              <div className="w-9 h-9 rounded-lg bg-white border border-zinc-200 text-[#007a91] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-zinc-950">
                  {lang === 'ka' ? 'მაისურების ჩამოტანა · 14-15 დღეში' : 'Custom Kits · 14-15 Days'}
                </p>
                <p className="text-zinc-600 text-[11px]">
                  {lang === 'ka' ? 'ჩამოგვაქვს ნებისმიერი კლუბის, ნაკრების თუ რეტრო მაისური' : 'Import any club, national team, or retro classic kit'}
                </p>
              </div>
            </div>

            <a
              href="https://www.instagram.com/futt_universe/"
              target="_blank"
              rel="noreferrer"
              className="group p-4 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-400 flex items-center justify-between transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-zinc-950 text-white flex items-center justify-center shrink-0">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-950">Instagram Direct</p>
                  <p className="text-xs text-zinc-500">@futt_universe</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 transition" />
            </a>

            <a
              href="https://m.me/61590795092247"
              target="_blank"
              rel="noreferrer"
              className="group p-4 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-400 flex items-center justify-between transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white border border-zinc-200 text-[#007a91] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-950">Facebook Messenger</p>
                  <p className="text-xs text-zinc-500">Fut Universe Messenger</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 transition" />
            </a>

            <a
              href="https://www.tiktok.com/@fut.universe8"
              target="_blank"
              rel="noreferrer"
              className="group p-4 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-400 flex items-center justify-between transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white border border-zinc-200 text-zinc-900 flex items-center justify-center shrink-0">
                  <TikTokIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-950">TikTok</p>
                  <p className="text-xs text-zinc-500">@fut.universe8</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 transition" />
            </a>

            <a
              href="https://www.facebook.com/p/Fut-Universe-61590795092247/"
              target="_blank"
              rel="noreferrer"
              className="group p-4 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-400 flex items-center justify-between transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white border border-zinc-200 text-zinc-900 flex items-center justify-center shrink-0">
                  <Facebook className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-950">Facebook Page</p>
                  <p className="text-xs text-zinc-500">Fut-Universe</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 transition" />
            </a>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center gap-3 text-xs">
              <div className="w-9 h-9 rounded-lg bg-white border border-zinc-200 text-[#007a91] flex items-center justify-center shrink-0">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-zinc-950">
                  {lang === 'ka' ? 'ონლაინ მაღაზია და მიწოდება' : 'Online Store & Delivery'}
                </p>
                <p className="text-zinc-600 text-[11px]">
                  {lang === 'ka' ? 'სწრაფი მიწოდება თბილისსა და მთელ საქართველოში' : 'Fast delivery across Tbilisi and all Georgia'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200 space-y-5">
          <h2 className="text-base font-bold text-zinc-950 pb-3 border-b border-zinc-100">
            {lang === 'ka' ? 'შეტყობინების გაგზავნა' : 'Send a Message'}
          </h2>

          {submitted ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <Check className="w-9 h-9 text-emerald-700 mx-auto" />
              <p className="text-sm font-bold text-emerald-950">
                {lang === 'ka' ? 'შეტყობინება წარმატებით გაიგზავნა' : 'Message Sent Successfully'}
              </p>
              <p className="text-xs text-emerald-800 leading-relaxed">
                {lang === 'ka'
                  ? 'ჩვენი გუნდი დაგიკავშირდებათ უახლოეს დროში. სწრაფი პასუხისთვის მოგვწერეთ Instagram-ზე ან Messenger-ში.'
                  : 'Our team will get back to you shortly. For the fastest response, reach us on Instagram or Messenger.'}
              </p>
              <div className="flex justify-center gap-2 pt-2">
                <a
                  href="https://www.instagram.com/futt_universe/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs inline-flex items-center gap-1.5"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://m.me/61590795092247"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 font-semibold text-xs inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#007a91]" />
                  <span>Messenger</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider block">
                  {lang === 'ka' ? 'სახელი' : 'Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={lang === 'ka' ? 'თქვენი სახელი...' : 'Your name...'}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 focus:bg-white transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider block">
                  {lang === 'ka' ? 'Instagram / Facebook ან საკონტაქტო' : 'Social Handle or Contact'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={lang === 'ka' ? '@username ან ნომერი' : '@username or phone'}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 focus:bg-white transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider block">
                  {lang === 'ka' ? 'შეტყობინება / სასურველი მაისური' : 'Message'}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={lang === 'ka' ? 'რომელი მოთამაშის ან ნაკრების მაისური გსურთ?' : 'Which jersey are you looking for?'}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:border-zinc-950 focus:bg-white transition"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? (lang === 'ka' ? 'იგზავნება...' : 'Sending...')
                    : (lang === 'ka' ? 'შეტყობინების გაგზავნა' : 'Send Message')}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
