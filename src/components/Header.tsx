'use client';

import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    const el = document.getElementById('connect');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'glass-nav' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-12 h-[72px] flex items-center justify-between">
        {/* Logo mark */}
        <div className="flex items-center gap-3">
          <AppLogo
            size={32}
            iconName="Squares2X2Icon"
            className={`transition-colors duration-300 ${scrolled ? 'text-deep-navy' : 'text-soft-cream'}`}
          />
          <span
            className={`text-sm tracking-wider uppercase font-sans font-medium transition-colors duration-300 ${
              scrolled ? 'text-deep-navy' : 'text-soft-cream'
            }`}
            style={{ letterSpacing: '0.16em' }}
          >
            Forma
          </span>
        </div>

        {/* Right nav */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-8">
            {['Projects', 'Approach', 'Studio'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  const id = item.toLowerCase();
                  const el = document.getElementById(id);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`text-xs tracking-wider uppercase font-sans font-medium transition-colors duration-300 hover:text-sage-green ${
                  scrolled ? 'text-charcoal/70' : 'text-soft-cream/80'
                }`}
                style={{ letterSpacing: '0.12em' }}
              >
                {item}
              </button>
            ))}
          </nav>
          <button
            onClick={scrollToForm}
            className="btn-primary text-xs tracking-wider uppercase font-sans font-medium px-6 py-2.5"
            style={{ letterSpacing: '0.1em' }}
          >
            Get in Touch
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
