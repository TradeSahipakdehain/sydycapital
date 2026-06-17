'use client';

import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import Services from '@/components/Services';
import Calculators from '@/components/Calculators';
import Products from '@/components/Products';
import Stats from '@/components/Stats';
import About from '@/components/About';
import AlgoSection from '@/components/AlgoSection';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <Calculators />
      <Products />
      <Stats />
      <About />
      <AlgoSection />
    </>
  );
}