import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AMAZON_URL, BRAND } from '../data/brand';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#product' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D4A72C]/28 bg-[#111111] text-[#F8F3E8]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="Gola Gold Home" className="inline-block">
              <BrandMark light />
            </a>
            <p className="mt-5 font-serif text-xl italic text-[#D4A72C]">
              “{BRAND.tagline}”
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F8F3E8]/62">
              Pure mustard oil prepared for Indian households with no blending of other
              oils. Guided by purity, trust, and authentic character.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="text-[0.7rem] font-semibold tracking-[0.26em] text-[#D4A72C] uppercase">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F8F3E8]/75 transition-colors duration-200 hover:text-[#E6B325]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop Online Column */}
          <div className="md:col-span-4">
            <h4 className="text-[0.7rem] font-semibold tracking-[0.26em] text-[#D4A72C] uppercase">
              Shop Online
            </h4>
            <p className="mt-5 text-sm leading-relaxed text-[#F8F3E8]/72">
              {BRAND.fullTitle}
            </p>
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy Gola Gold Pure Mustard Oil 5 Litre on Amazon India (opens in a new tab)"
              className="group mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4A72C]/65 bg-transparent px-6 py-3 text-[0.72rem] font-semibold tracking-[0.18em] text-[#E6B325] uppercase transition-all duration-300 hover:bg-[#E6B325] hover:text-[#111111]"
            >
              <span>Shop on Amazon</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#D4A72C]/15 pt-8 text-xs text-[#F8F3E8]/50 sm:flex-row">
          <p>© {year} {BRAND.name}. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase">
            {BRAND.name} · {BRAND.product}
          </p>
        </div>
      </div>
    </footer>
  );
}
