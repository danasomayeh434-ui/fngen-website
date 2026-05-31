import { getTranslations } from 'next-intl/server';

function CityIcon() {
  return (
    <svg className="w-8 h-8 text-[#064e3b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
    </svg>
  );
}

function FitIcon() {
  return (
    <svg className="w-8 h-8 text-[#064e3b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.75H6A2.25 2.25 0 003.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0120.25 6v1.5m0 9V18A2.25 2.25 0 0118 20.25h-1.5m-9 0H6A2.25 2.25 0 013.75 18v-1.5M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

export default async function Products() {
  const t = await getTranslations('products');

  return (
    <section id="products" className="py-28 bg-[#ecfdf5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#064e3b] rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {t('headline')}
            </h2>
          </div>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            {t('subtext')}
          </p>
        </div>

        {/* Product cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 max-w-4xl mx-auto">

          {/* Gifhorn Digital */}
          <div className="relative border border-blue-400 rounded-2xl p-8 bg-[#2563eb] overflow-hidden shadow-xl shadow-blue-900/10 flex flex-col">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
            </div>
            <div className="relative z-10 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <CityIcon />
                </div>
                <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {t('city_status')}
                </span>
              </div>
              <span className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-2">
                {t('city_tag')}
              </span>
              <h3 className="text-2xl font-bold text-white mb-3">
                {t('city_title')}
              </h3>
              <p className="text-blue-100 leading-relaxed text-sm flex-1 mb-6">
                {t('city_desc')}
              </p>
              <a
                href="https://gifhorn-digital.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-white text-[#2563eb] font-semibold rounded-xl hover:bg-blue-50 transition-all duration-200 text-sm text-center"
              >
                {t('city_cta')}
              </a>
            </div>
          </div>

          {/* Digital Fit-ID */}
          <div className="relative border border-blue-400 rounded-2xl p-8 bg-[#2563eb] overflow-hidden shadow-xl shadow-blue-900/10 flex flex-col">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white blur-3xl" />
            </div>
            <div className="relative z-10 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <FitIcon />
                </div>
                <span className="bg-white/15 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide border border-white/30">
                  {t('fit_status')}
                </span>
              </div>
              <span className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-2">
                {t('fit_tag')}
              </span>
              <h3 className="text-2xl font-bold text-white mb-3">
                {t('fit_title')}
              </h3>
              <p className="text-blue-100 leading-relaxed text-sm flex-1 mb-6">
                {t('fit_desc')}
              </p>
              <a
                href="#contact"
                className="inline-block px-6 py-3 border border-white/70 text-white font-semibold rounded-xl hover:bg-white hover:text-[#2563eb] transition-all duration-200 text-sm text-center"
              >
                {t('fit_cta')}
              </a>
            </div>
          </div>
        </div>

        {/* Announcement card */}
        <div className="max-w-2xl mx-auto">
          <div className="relative border border-blue-400 rounded-2xl p-12 text-center bg-[#2563eb] overflow-hidden shadow-xl shadow-blue-900/10">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-white blur-3xl" />
            </div>

            <div className="relative z-10">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-[#064e3b]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              <span className="inline-block bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
                {t('tag_coming_soon')}
              </span>

              <h3 className="text-2xl font-bold text-white mb-4">
                {t('announce_title')}
              </h3>

              <p className="text-blue-100 leading-relaxed mb-8 max-w-md mx-auto">
                {t('announce_desc')}
              </p>

              <a
                href="#contact"
                className="inline-block px-6 py-3 border border-white/70 text-white font-medium rounded-xl hover:bg-white hover:text-[#2563eb] transition-all duration-200 text-sm"
              >
                {t('announce_cta')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
