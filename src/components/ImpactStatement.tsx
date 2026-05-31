import { getTranslations } from 'next-intl/server';

export default async function ImpactStatement() {
  const t = await getTranslations('impact');

  return (
    <section className="relative py-28 bg-[#064e3b] overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#2563eb] blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-emerald-500 blur-3xl" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
          {t('text')}
        </p>
      </div>
    </section>
  );
}
