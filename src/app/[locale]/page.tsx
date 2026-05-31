import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Mission from '@/components/Mission';
import FocusAreas from '@/components/FocusAreas';
import Products from '@/components/Products';
import ImpactStatement from '@/components/ImpactStatement';
import Team from '@/components/Team';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { setRequestLocale } from 'next-intl/server';

type Props = {
  params: { locale: string };
};

export default function Page({ params: { locale } }: Props) {
  setRequestLocale(locale);

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Mission />
        <FocusAreas />
        <Products />
        <ImpactStatement />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
