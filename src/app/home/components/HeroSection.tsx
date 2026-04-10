'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const HeroSection: React.FC = () => {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (imageRef.current) {
        imageRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-screen min-h-[650px] overflow-hidden">
      {/* Background image with parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full"
        style={{ height: '125%', top: '-12%' }}>
        
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Minimalist modern home with natural materials and expansive windows at dusk"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager" />
        
      </div>

      {/* Gradient overlay */}
      <div className="hero-gradient absolute inset-0 z-10" />

      {/* Noise texture */}
      <div className="noise-overlay z-10" />

      {/* Large overlay text */}
      <div className="absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
        <h1
          className="hero-overlay-text select-none"
          style={{
            fontSize: 'clamp(90px, 20vw, 300px)',
            whiteSpace: 'nowrap'
          }}
          aria-label="Forma Spatial Design Studio">
          
          Forma
        </h1>
      </div>

      {/* Top-left: status indicator */}
      <div className="absolute top-24 left-8 md:left-12 z-30 animate-hero-in">
        <div className="flex items-center gap-2.5">
          <span
            className="w-2 h-2 rounded-full bg-sage-green"
            style={{ animation: 'pulse 2.5s ease-in-out infinite' }} />
          
          <span
            className="text-soft-cream/75 font-sans font-normal tracking-wider"
            style={{ fontSize: '0.7rem', letterSpacing: '0.16em' }}>
            
            ACCEPTING PROJECTS FOR 2026
          </span>
        </div>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 z-30 px-8 md:px-12 pb-12">
        <div className="max-w-[1440px] mx-auto flex items-end justify-between">
          {/* Left: tagline */}
          <div className="max-w-sm animate-hero-in-delay">
            <p
              className="text-soft-cream/85 font-sans font-light leading-relaxed"
              style={{ fontSize: '0.85rem', letterSpacing: '0.02em', lineHeight: 1.7 }}>
              
              Thoughtful spaces that honor their environment.
              <br />
              Natural materials. Quiet geometry. Intentional light.
            </p>
          </div>

          {/* Right: location + scroll */}
          <div className="flex flex-col items-end gap-5 animate-hero-in-delay-2">
            <span
              className="text-soft-cream/55 font-sans font-light tracking-wider"
              style={{ fontSize: '0.7rem', letterSpacing: '0.14em' }}>
              
              BASED IN PORTLAND · WORKING GLOBALLY
            </span>
            <button
              onClick={scrollToProjects}
              className="flex flex-col items-center gap-2.5 text-soft-cream/65 hover:text-soft-cream transition-colors duration-300"
              aria-label="Scroll to projects">
              
              <span
                className="font-sans font-normal tracking-widest"
                style={{ fontSize: '0.65rem', letterSpacing: '0.18em' }}>
                
                EXPLORE
              </span>
              <div className="scroll-indicator">
                <Icon name="ChevronDownIcon" size={16} className="text-soft-cream/65" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;