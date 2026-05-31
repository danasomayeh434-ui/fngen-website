'use client';

import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Image from 'next/image';
import { usePathname, useRouter, Link } from '@/i18n/navigation';

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const switchLocale = (newLocale: 'en' | 'de') => {
    router.replace(pathname, { locale: newLocale });
  };

  const navLinks = [
    {
      href: '#mission',
      label: t('mission'),
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
    },
    {
      href: '#products',
      label: t('products'),
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" />
        </svg>
      ),
    },
    {
      href: '#team',
      label: t('team'),
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      ),
    },
    {
      href: '#contact',
      label: t('contact'),
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      ),
    },
  ];

  const textColor = scrolled ? 'text-gray-700 hover:text-[#064e3b]' : 'text-white/90 hover:text-white';
  const taglineColor = scrolled ? 'text-[#064e3b]' : 'text-green-200';
  const dividerColor = scrolled ? 'text-gray-300' : 'text-white/40';
  const burgerColor = scrolled ? 'bg-gray-900' : 'bg-white';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#ecfdf5]/95 shadow-sm backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-center">
          <div className="overflow-hidden rounded-xl" style={{ width: 140, height: 108 }}>
            <Image
              src="/logo-fn-green.png"
              alt="fnGen logo"
              width={140}
              height={140}
              className="flex-shrink-0 mix-blend-multiply"
            />
          </div>
          <span className={`text-sm font-medium text-center leading-none transition-colors duration-300 ${taglineColor}`}>
            {t('subtitle')}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2 text-base font-semibold transition-colors duration-200 ${textColor}`}
            >
              {link.icon}
              {link.label}
            </a>
          ))}

          {/* Language switcher */}
          <div className="flex items-center gap-1.5 ml-2">
            <button
              onClick={() => switchLocale('en')}
              className={`text-sm font-semibold transition-colors duration-200 ${
                locale === 'en'
                  ? scrolled ? 'text-[#064e3b]' : 'text-white'
                  : scrolled ? 'text-gray-400 hover:text-gray-700' : 'text-white/50 hover:text-white/80'
              }`}
            >
              EN
            </button>
            <span className={`text-xs ${dividerColor}`}>|</span>
            <button
              onClick={() => switchLocale('de')}
              className={`text-sm font-semibold transition-colors duration-200 ${
                locale === 'de'
                  ? scrolled ? 'text-[#064e3b]' : 'text-white'
                  : scrolled ? 'text-gray-400 hover:text-gray-700' : 'text-white/50 hover:text-white/80'
              }`}
            >
              DE
            </button>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 transition-all duration-300 ${burgerColor} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 transition-all duration-300 ${burgerColor} ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 transition-all duration-300 ${burgerColor} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-[#ecfdf5] border-t border-emerald-100`}
      >
        <div className="px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 py-2.5 text-gray-700 hover:text-[#064e3b] font-medium transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.icon}
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-2 pt-3 mt-3 border-t border-emerald-100">
            <button
              onClick={() => { switchLocale('en'); setMenuOpen(false); }}
              className={`text-sm font-semibold ${locale === 'en' ? 'text-[#064e3b]' : 'text-gray-400'}`}
            >
              EN
            </button>
            <span className="text-gray-300 text-xs">|</span>
            <button
              onClick={() => { switchLocale('de'); setMenuOpen(false); }}
              className={`text-sm font-semibold ${locale === 'de' ? 'text-[#064e3b]' : 'text-gray-400'}`}
            >
              DE
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
