import { getTranslations } from 'next-intl/server';

export default async function Mission() {
  const t = await getTranslations('mission');

  const pillars = [
    { key: 'pillar1', descKey: 'pillar1_desc', color: 'border-[#064e3b] text-[#064e3b]' },
    { key: 'pillar2', descKey: 'pillar2_desc', color: 'border-[#2563eb] text-[#2563eb]' },
    { key: 'pillar3', descKey: 'pillar3_desc', color: 'border-emerald-500 text-emerald-600' },
    { key: 'pillar4', descKey: 'pillar4_desc', color: 'border-blue-400 text-blue-500' },
  ] as const;

  return (
    <section id="mission" className="py-28 bg-[#ecfdf5]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 bg-[#064e3b] rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {t('headline')}
          </h2>
        </div>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-16">
          {t('text')}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {pillars.map(({ key, descKey, color }) => (
            <div key={key} className={`border-t-2 ${color} pt-5 text-left`}>
              <h3 className={`text-base font-bold mb-2 ${color.split(' ')[1]}`}>
                {t(key)}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t(descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
