import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

const heroSlides = [
  {
    src: '/mission-01-burned-earth.png',
    alt: 'Burned tree and cracked earth',
  },
  {
    src: '/mission-02-recovery.png',
    alt: 'Tree showing green growth and dry branches',
  },
  {
    src: '/mission-03-living-tree.png',
    alt: 'Healthy green tree in sunlight',
  },
];

export default async function Hero() {
  const t = await getTranslations('hero');

  return (
    <section id="hero" className="hero-section">
      <div className="hero-copy-panel">
        <div className="hero-grid-texture" />
        <div className="hero-copy-inner">
          <div className="inline-block bg-white/10 text-green-100 text-xs font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-white/20">
            GreenTech · SocialTech
          </div>

          <h1 className="font-display text-3xl sm:text-4xl xl:text-5xl font-bold text-white leading-tight mb-5 italic">
            {t('headline')}
          </h1>

          <p className="text-sm md:text-base text-green-100 mb-8 max-w-md leading-relaxed">
            {t('subtext')}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#mission"
              className="px-5 py-3 bg-[#2563eb] text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg shadow-blue-900/30 text-center"
            >
              {t('cta_primary')}
            </a>
            <a
              href="#products"
              className="px-5 py-3 border-2 border-white/60 text-white text-sm font-semibold rounded-lg hover:bg-white hover:text-[#064e3b] transition-all duration-200 backdrop-blur-sm text-center"
            >
              {t('cta_secondary')}
            </a>
          </div>
        </div>
      </div>

      <div className="hero-image-panel">
        {heroSlides.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            priority={index === 0}
            sizes="(min-width: 760px) 50vw, 100vw"
            className={`mission-hero-slide mission-hero-slide-${index + 1} object-cover`}
          />
        ))}
      </div>
    </section>
  );
}
