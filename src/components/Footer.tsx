import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="studio" className="py-12 px-8 md:px-12 border-t border-light-border">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <span
          className="text-xs text-slate-gray font-sans font-light tracking-wider"
          style={{ letterSpacing: '0.06em' }}
        >
          © 2025 Forma Studio
        </span>

        <div className="flex items-center gap-8">
          {[
            { label: 'Instagram', href: '#' },
            { label: 'LinkedIn', href: '#' },
            { label: 'Houzz', href: '#' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="text-xs text-slate-gray hover:text-sage-green transition-colors duration-300 font-sans font-light tracking-wider"
              style={{ letterSpacing: '0.06em' }}
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-xs text-slate-gray hover:text-charcoal transition-colors duration-300 font-sans font-light tracking-wider"
            style={{ letterSpacing: '0.04em' }}
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;