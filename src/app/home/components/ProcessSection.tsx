'use client';

import React from 'react';

interface ProcessItem {
  title: string;
  subtitle: string;
  type: string;
  imageUrl: string;
  imageAlt: string;
  span: 'wide' | 'narrow' | 'tall';
}

const processItems: ProcessItem[] = [
{
  title: 'Coastal Study',
  subtitle: 'Research · 2024',
  type: 'Conceptual Drawing',
  imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
  imageAlt: 'Modern coastal home sketch with layered volumes',
  span: 'wide'
},
{
  title: 'Forest Retreat',
  subtitle: 'In Development · 2025',
  type: 'Scale Model',
  imageUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
  imageAlt: 'Architectural model of woodland cabin',
  span: 'narrow'
},
{
  title: 'Urban Courtyard',
  subtitle: 'Proposal · 2024',
  type: 'Site Analysis',
  imageUrl: "https://images.unsplash.com/photo-1600573472591-ee6c563aaec5?w=800&q=80",
  imageAlt: 'Site plan and courtyard design',
  span: 'narrow'
},
{
  title: 'Light Studies',
  subtitle: 'Ongoing Research · 2025',
  type: 'Digital Render',
  imageUrl: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80",
  imageAlt: 'Interior render with natural light study',
  span: 'wide'
}];

const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We begin by understanding your vision, site conditions, and the unique qualities of place.'
  },
  {
    number: '02',
    title: 'Exploration',
    description: 'Through sketches and study models, we explore possibilities and test spatial ideas.'
  },
  {
    number: '03',
    title: 'Refinement',
    description: 'Selected directions are developed with attention to material, light, and detail.'
  }
];


const ProcessSection: React.FC = () => {
  return (
    <section id="approach" className="w-full py-24 bg-soft-cream">
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 reveal-up">
          <div>
            <span className="section-label block mb-4">Approach & Development</span>
            <h2
              className="font-display font-normal text-charcoal"
              style={{
                fontSize: 'clamp(1.6rem, 3.2vw, 2.6rem)',
                letterSpacing: '-0.01em',
                lineHeight: 1.15
              }}>
              
              Every project begins
              <br />
              <em className="italic font-normal text-charcoal/50">
                with listening.
              </em>
            </h2>
          </div>
          <p
            className="font-sans font-light text-charcoal/60 max-w-sm leading-relaxed"
            style={{ fontSize: '0.85rem', letterSpacing: '0.01em', lineHeight: 1.7 }}>
            
            Sketches, models, and material studies — our process explores how spaces
            can respond to both human need and environmental context.
          </p>
        </div>

        {/* Asymmetric process grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {/* Wide item — spans 2 cols */}
          <div className="md:col-span-2 sketch-card reveal-left delay-1">
            <div className="relative overflow-hidden rounded-sm aspect-[16/9]">
              <img
                src={processItems[0].imageUrl}
                alt={processItems[0].imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
                loading="lazy" />
            </div>
            <div className="pt-5 pb-3">
              <div className="flex items-center gap-3 mb-1">
                <span className="section-label">{processItems[0].type}</span>
              </div>
              <h3
                className="font-display font-normal text-charcoal"
                style={{ fontSize: '1.15rem', letterSpacing: '-0.01em' }}>
                
                {processItems[0].title}
              </h3>
              <p className="caption-line mt-1.5">{processItems[0].subtitle}</p>
            </div>
          </div>

          {/* Narrow item */}
          <div className="md:col-span-1 sketch-card reveal-right delay-2">
            <div className="relative overflow-hidden rounded-sm aspect-[3/4]">
              <img
                src={processItems[1].imageUrl}
                alt={processItems[1].imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
                loading="lazy" />
            </div>
            <div className="pt-5 pb-3">
              <span className="section-label block mb-1.5">{processItems[1].type}</span>
              <h3
                className="font-display font-normal text-charcoal"
                style={{ fontSize: '1.15rem', letterSpacing: '-0.01em' }}>
                
                {processItems[1].title}
              </h3>
              <p className="caption-line mt-1.5">{processItems[1].subtitle}</p>
            </div>
          </div>

          {/* Narrow item */}
          <div className="md:col-span-1 sketch-card reveal-left delay-2">
            <div className="relative overflow-hidden rounded-sm aspect-[3/4]">
              <img
                src={processItems[2].imageUrl}
                alt={processItems[2].imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
                loading="lazy" />
            </div>
            <div className="pt-5 pb-3">
              <span className="section-label block mb-1.5">{processItems[2].type}</span>
              <h3
                className="font-display font-normal text-charcoal"
                style={{ fontSize: '1.15rem', letterSpacing: '-0.01em' }}>
                
                {processItems[2].title}
              </h3>
              <p className="caption-line mt-1.5">{processItems[2].subtitle}</p>
            </div>
          </div>

          {/* Wide item — spans 2 cols */}
          <div className="md:col-span-2 sketch-card reveal-right delay-3">
            <div className="relative overflow-hidden rounded-sm aspect-[16/9]">
              <img
                src={processItems[3].imageUrl}
                alt={processItems[3].imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
                loading="lazy" />
            </div>
            <div className="pt-5 pb-3">
              <span className="section-label block mb-1.5">{processItems[3].type}</span>
              <h3
                className="font-display font-normal text-charcoal"
                style={{ fontSize: '1.15rem', letterSpacing: '-0.01em' }}>
                
                {processItems[3].title}
              </h3>
              <p className="caption-line mt-1.5">{processItems[3].subtitle}</p>
            </div>
          </div>
        </div>

        {/* Process Steps - fills the blank area */}
        <div className="mt-20 pt-16 border-t border-light-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {processSteps.map((step, index) => (
              <div key={step.number} className={`reveal-up delay-${index + 1}`}>
                <span 
                  className="font-display font-normal text-sage-green/60 block mb-4"
                  style={{ fontSize: '3rem', lineHeight: 1, letterSpacing: '-0.02em' }}
                >
                  {step.number}
                </span>
                <h3 
                  className="font-display font-normal text-charcoal mb-3"
                  style={{ fontSize: '1.25rem', letterSpacing: '-0.01em' }}
                >
                  {step.title}
                </h3>
                <p 
                  className="font-sans font-light text-charcoal/60 leading-relaxed"
                  style={{ fontSize: '0.9rem', lineHeight: 1.7 }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Quote/Philosophy Section */}
        <div className="mt-20 py-16 px-8 md:px-16 bg-sand-white rounded-sm reveal-up">
          <div className="max-w-3xl mx-auto text-center">
            <p 
              className="font-display font-normal text-charcoal/80 italic mb-6"
              style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', lineHeight: 1.5, letterSpacing: '-0.01em' }}
            >
              "Architecture is not about building. It is about creating spaces that hold the capacity to transform how we live."
            </p>
            <span className="section-label">— Studio Philosophy</span>
          </div>
        </div>
      </div>
    </section>);

};

export default ProcessSection;