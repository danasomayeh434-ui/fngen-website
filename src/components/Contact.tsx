'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function Contact() {
  const t = useTranslations('contact');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-[#ecfdf5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#064e3b] rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#064e3b]">
                {t('headline')}
              </h2>
            </div>
            <p className="text-lg text-emerald-900/70 mb-10 leading-relaxed">
              {t('subtext')}
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-[#2563eb] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a href="mailto:info@fnGen.de" className="text-emerald-950 hover:text-[#2563eb] transition-colors">info@fnGen.de</a>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-[#2563eb] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-emerald-950">{t('location')}</span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-[#2563eb] rounded-2xl p-8 border border-blue-400 shadow-xl shadow-blue-900/10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-white/15 rounded-full flex items-center justify-center mb-5">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-xl font-semibold text-white">{t('success_title')}</p>
                <p className="text-blue-100 mt-2">{t('success_sub')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-white mb-1.5">
                    {t('name')}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t('name_placeholder')}
                    required
                    className="w-full px-4 py-3 bg-blue-50 border border-blue-100 rounded-xl text-gray-900 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-1.5">
                    {t('email')}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t('email_placeholder')}
                    required
                    className="w-full px-4 py-3 bg-blue-50 border border-blue-100 rounded-xl text-gray-900 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-1.5">
                    {t('message')}
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t('message_placeholder')}
                    required
                    className="w-full px-4 py-3 bg-blue-50 border border-blue-100 rounded-xl text-gray-900 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#064e3b] text-white font-semibold rounded-xl hover:bg-[#065f46] transition-colors duration-200 shadow-sm"
                >
                  {t('send')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
