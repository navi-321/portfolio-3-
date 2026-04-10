'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const WaitlistSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setLoading(true);
    // Form submission handler
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="connect"
      className="w-full py-32 bg-sand-white">
      
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-asymmetric gap-0">
          {/* 60-column: ambient image */}
          <div className="relative overflow-hidden min-h-[440px] md:min-h-[580px] reveal-left">
            <div
              className="absolute inset-0"
              style={{ filter: 'grayscale(15%)' }}>
              
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80"
                alt="Architectural workspace with material samples and sketches"
                className="w-full h-full object-cover"
                loading="lazy" />
              
            </div>
            {/* Overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to right, transparent 65%, var(--sand-white) 100%)'
              }} />
            
            {/* Large number overlay */}
            <div className="absolute bottom-10 left-10">
              <span
                className="font-display font-normal text-soft-cream/35"
                style={{ fontSize: 'clamp(4.5rem, 11vw, 8rem)', lineHeight: 1, letterSpacing: '-0.01em' }}>
                
                04
              </span>
            </div>
            <div className="absolute bottom-10 right-10">
              <span className="caption-line text-soft-cream/65">
                Selected works shown · Full collection by request
              </span>
            </div>
          </div>

          {/* 40-column: form */}
          <div className="flex flex-col justify-center px-0 md:px-16 py-16 bg-sand-white">
            <div className="reveal-right delay-2 max-w-sm">
              {/* Label */}
              <span className="section-label block mb-8">Start a Conversation</span>

              {/* Headline */}
              <h2
                className="font-display font-normal text-charcoal leading-tight mb-4"
                style={{
                  fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.15
                }}>
                
                Let's discuss your
                <br />
                <em className="italic">next project</em>
              </h2>

              <p
                className="font-sans font-light text-charcoal/60 leading-relaxed mb-10"
                style={{ fontSize: '0.85rem', letterSpacing: '0.01em', lineHeight: 1.7 }}>
                
                Whether you have a clear vision or just the beginnings of an idea,
                we'd love to hear about it. Reach out and we'll respond within two business days.
              </p>

              {/* Form */}
              {!submitted ?
              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                  <div>
                    <label
                    htmlFor="forma-name"
                    className="section-label block mb-2.5">
                    
                      Name
                    </label>
                    <input
                    id="forma-name"
                    type="text"
                    className="forma-input"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    autoComplete="name" />
                  
                  </div>
                  <div>
                    <label
                    htmlFor="forma-email"
                    className="section-label block mb-2.5">
                    
                      Email
                    </label>
                    <input
                    id="forma-email"
                    type="email"
                    className="forma-input"
                    placeholder="hello@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email" />
                  
                  </div>

                  <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary mt-2 flex items-center justify-center gap-3 px-0 py-4 font-sans font-medium text-sm"
                  style={{ letterSpacing: '0.08em' }}>
                  
                    {loading ?
                  <span className="opacity-70">Sending...</span> :

                  <>
                        <span>Send Message</span>
                        <Icon name="ArrowRightIcon" size={16} />
                      </>
                  }
                  </button>
                </form> :

              <div className="py-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon name="CheckCircleIcon" size={20} className="text-sage-green" />
                    <span className="font-sans font-medium text-charcoal text-sm">
                      Message sent
                    </span>
                  </div>
                  <p
                  className="font-sans font-light text-charcoal/60 leading-relaxed"
                  style={{ fontSize: '0.85rem' }}>
                  
                    Thank you for reaching out. We'll be in touch within 48 hours
                    to discuss how we might work together.
                  </p>
                </div>
              }

              {/* Studio inquiry */}
              <div className="mt-10 pt-8 border-t border-light-border">
                <p
                  className="font-sans font-light text-charcoal/50"
                  style={{ fontSize: '0.8rem', letterSpacing: '0.02em' }}>
                  
                  Prefer email?{' '}
                  <a
                    href="mailto:hello@formastudio.co"
                    className="text-charcoal hover:text-sage-green transition-colors duration-300 underline underline-offset-2">
                    
                    hello@formastudio.co
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default WaitlistSection;