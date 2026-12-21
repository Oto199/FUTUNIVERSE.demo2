import React, { useState } from 'react';
import { MessageCircle, Instagram, Facebook, Truck, Send, Check, Clock, ArrowUpRight, AlertCircle } from 'lucide-react';
import { TikTokIcon } from '../components/TikTokIcon';

interface ContactPageProps {
  lang: 'ka' | 'en';
  navigate?: (path: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
  submit?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang, navigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      next.name = lang === 'ka'
        ? 'გთხოვთ მიუთითოთ თქვენი სახელი (მინ. 2 სიმბოლო).'
        : 'Please enter your name (at least 2 characters).';
    }
    if (trimmedPhone.length < 3) {
      next.phone = lang === 'ka'
        ? 'გთხოვთ მიუთითოთ Instagram/Facebook პროფილი ან ტელეფონის ნომერი.'
        : 'Please enter a valid social handle, email, or phone number.';
    }
    if (trimmedMessage.length < 6) {
      next.message = lang === 'ka'
        ? 'გთხოვთ დაწეროთ რომელი მაისური ან ზომა გაინტერესებთ.'
        : 'Please describe which jersey, size, or question you have.';
    }
    return next;
  };

  const handleFieldChange = (field: 'name' | 'phone' | 'message', value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.submit) {
      setErrors((prev) => ({ ...prev, [field]: undefined, submit: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    const msgObj = {
      id: `msg-${Date.now()}`,
      name: formData.name.trim(),
      contact: formData.phone.trim(),
      message: formData.message.trim(),
      date: new Date().toLocaleString('ka-GE')
    };

    let delivered = false;

    try {
      const { dbAddContactMessage } = await import('../lib/firebase');
      await dbAddContactMessage(msgObj);
      delivered = true;
    } catch (err) {
      console.warn('Firestore contact submit warning:', err);
    }

    try {
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(msgObj)
      });
      if (apiRes.ok) delivered = true;
    } catch {
      // Static deployments have no Express backend; Firestore handles persistence
    }

    setIsSubmitting(false);

    if (!delivered) {
      setErrors({
        submit: lang === 'ka'
          ? 'შეტყობინების გაგზავნა ვერ მოხერხდა. გთხოვთ სცადოთ თავიდან ან მოგვწეროთ პირდაპირ Instagram-ზე.'
          : 'Could not send your message right now. Please try again or reach out directly on Instagram.'
      });
      return;
    }

    setFormData({ name: '', phone: '', message: '' });
    if (navigate) {
      navigate('/thank-you');
    } else {
      setSubmitted(true);
    }
  };

  const inputBase =
    'w-full bg-zinc-50 border rounded-xl px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 focus:outline-none focus:bg-white transition';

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
                  {lang === 'ka' ? 'ონლაინ მაღაზია · თბილისი, საქართველო' : 'Online Store · Tbilisi, Georgia'}
                </p>
                <p className="text-zinc-600 text-[11px]">
                  {lang === 'ka' ? 'სწრაფი მიწოდება თბილისში იმავე დღეს და მთელ საქართველოში' : 'Same-day delivery in Tbilisi and nationwide across Georgia'}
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
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
              {errors.submit && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-start gap-2.5 text-xs leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{errors.submit}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider block">
                  {lang === 'ka' ? 'სახელი' : 'Name'}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-err' : undefined}
                  placeholder={lang === 'ka' ? 'თქვენი სახელი...' : 'Your name...'}
                  value={formData.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  className={`${inputBase} ${errors.name ? 'border-red-500 focus:border-red-600' : 'border-zinc-300 focus:border-zinc-950'}`}
                />
                {errors.name && (
                  <p id="contact-name-err" role="alert" className="text-[11px] font-medium text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-phone" className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider block">
                  {lang === 'ka' ? 'Instagram / Facebook ან საკონტაქტო' : 'Social Handle or Contact'}
                </label>
                <input
                  id="contact-phone"
                  type="text"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-err' : undefined}
                  placeholder={lang === 'ka' ? '@username ან ნომერი' : '@username or phone'}
                  value={formData.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  className={`${inputBase} ${errors.phone ? 'border-red-500 focus:border-red-600' : 'border-zinc-300 focus:border-zinc-950'}`}
                />
                {errors.phone && (
                  <p id="contact-phone-err" role="alert" className="text-[11px] font-medium text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider block">
                  {lang === 'ka' ? 'შეტყობინება / სასურველი მაისური' : 'Message'}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-err' : undefined}
                  placeholder={lang === 'ka' ? 'რომელი მოთამაშის ან ნაკრების მაისური გსურთ?' : 'Which jersey are you looking for?'}
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  className={`${inputBase} ${errors.message ? 'border-red-500 focus:border-red-600' : 'border-zinc-300 focus:border-zinc-950'}`}
                />
                {errors.message && (
                  <p id="contact-message-err" role="alert" className="text-[11px] font-medium text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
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
