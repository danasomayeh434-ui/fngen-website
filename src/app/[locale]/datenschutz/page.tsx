import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function DatenschutzPage() {
  const t = await getTranslations('datenschutz');

  return (
    <div className="min-h-screen bg-[#ecfdf5] flex flex-col">
      <div className="max-w-3xl mx-auto px-6 py-24 flex-1">
        <Link
          href="/"
          className="text-sm text-[#064e3b] hover:underline mb-8 inline-block"
        >
          {t('back')}
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-6">{t('title')}</h1>
        <p className="text-gray-600 text-lg">{t('content')}</p>
      </div>
    </div>
  );
}
