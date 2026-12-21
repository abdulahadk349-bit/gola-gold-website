import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandRibbon } from './components/BrandRibbon';
import { ProductSection } from './components/ProductSection';
import { AboutSection } from './components/AboutSection';
import { WhySection } from './components/WhySection';
import { BrandShowcase } from './components/BrandShowcase';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#111111]">
        <a
          href="#product"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#E6B325] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#111111] focus:uppercase"
        >
          Skip to product showcase
        </a>
        <Navbar />
        <main>
          <Hero />
          <BrandRibbon />
          <ProductSection />
          <AboutSection />
          <WhySection />
          <BrandShowcase />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
