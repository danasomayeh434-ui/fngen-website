import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';

export default async function Footer() {
  const t = await getTranslations('footer');

  return (
    <footer className="bg-[#1d4ed8] text-blue-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex flex-col items-start mb-1">
              <div className="overflow-hidden rounded-xl" style={{ width: 140, height: 108 }}>
                <Image
                  src="/logo-fn-green.png"
                  alt="fnGen logo"
                  width={140}
                  height={140}
                  className="flex-shrink-0"
                />
              </div>
              <p className="text-xs text-blue-100 -mt-1">
                {t('subtitle')}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-blue-100/85">
              {t('mission')}
            </p>
          </div>

          {/* Links + Copyright */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex gap-6">
              <Link
                href="/impressum"
                className="text-sm text-white bg-white/12 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors duration-150"
              >
                {t('impressum')}
              </Link>
              <Link
                href="/datenschutz"
                className="text-sm text-white bg-white/12 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors duration-150"
              >
                {t('datenschutz')}
              </Link>
            </div>
            <p className="text-xs text-blue-100/70">{t('copyright')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
