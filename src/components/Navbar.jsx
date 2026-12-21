import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/brand';
import { AmazonButton } from './AmazonButton';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const sectionIds = ['contact', 'why', 'about', 'product', 'home'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveId(`#${id}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'border-b border-[#D4A72C]/22 bg-[#111111]/95 py-3.5 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
            : 'bg-gradient-to-b from-[#111111]/85 via-[#111111]/40 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <a
            href="#home"
            className="inline-flex items-center gap-3 rounded-md focus-visible:outline-[#D4A72C]"
            aria-label="Gola Gold Home"
          >
            <img
              src="/Images/gola-gold-logo.png"
              alt="Gola Original Gold Official Logo"
              width={512}
              height={504}
              className={`w-auto shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] transition-all duration-200 ${
                scrolled ? 'h-10' : 'h-11 sm:h-12'
              }`}
            />
            <span className="flex flex-col leading-none select-none">
              <span
                className={`font-serif font-semibold tracking-[0.16em] text-white uppercase transition-all duration-200 ${
                  scrolled ? 'text-lg' : 'text-[1.22rem]'
                }`}
              >
                Gola Gold
              </span>
              <span className="mt-1 text-[0.58rem] font-medium tracking-[0.26em] text-[#D4A72C] uppercase">
                Pure Mustard Oil
              </span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-[0.72rem] font-medium tracking-[0.2em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-[#E6B325]' : 'text-[#F8F3E8]/85 hover:text-[#E6B325]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#D4A72C]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center md:flex">
            <AmazonButton size="sm" variant="primary">
              Buy on Amazon
            </AmazonButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A72C]/40 bg-[#111111]/70 text-[#F8F3E8] transition-colors hover:border-[#E6B325] hover:text-[#E6B325] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#111111]/98 px-6 pb-10 pt-28 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col divide-y divide-[#D4A72C]/15">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="flex items-center justify-between py-5 font-serif text-3xl font-medium tracking-wide text-[#F8F3E8] transition-colors hover:text-[#E6B325]"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-[#D4A72C]/70">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.35 }}
              className="space-y-5 border-t border-[#D4A72C]/20 pt-7"
            >
              <p className="text-center font-serif text-lg italic text-[#D4A72C]">
                “A Promise of Purity to Nation.”
              </p>
              <AmazonButton fullWidth size="lg">
                Buy on Amazon
              </AmazonButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
