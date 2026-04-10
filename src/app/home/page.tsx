import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import BuiltWorkSection from './components/BuiltWorkSection';
import ProcessSection from './components/ProcessSection';
import WaitlistSection from './components/WaitlistSection';
import CursorDot from './components/CursorDot';
import ScrollInit from './components/ScrollInit';

export default function HomePage() {
  return (
    <main className="bg-sand-white min-h-screen overflow-x-hidden">
      <CursorDot />
      <ScrollInit />
      <Header />
      <HeroSection />
      <BuiltWorkSection />
      <ProcessSection />
      <WaitlistSection />
      <Footer />
    </main>
  );
}