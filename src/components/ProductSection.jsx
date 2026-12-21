import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Package,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BRAND, PRODUCT_IMAGES } from '../data/brand';
import { AmazonButton } from './AmazonButton';

const PRODUCT_POINTS = [
  'Pure mustard oil prepared for everyday Indian cooking',
  'No blending with other edible oils',
  'Sturdy 5 Litre jar with dual carry handles for convenient storage and pouring',
  'Available to order in the 5 Litre pack on Amazon India',
];

export function ProductSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentImage = PRODUCT_IMAGES[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? PRODUCT_IMAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === PRODUCT_IMAGES.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen]);

  return (
    <section
      id="product"
      className="relative overflow-hidden bg-[#F8F3E8] py-24 sm:py-28 lg:py-32"
    >
      {/* Delicate ambient gold watermark glow */}
      <div
        className="pointer-events-none absolute -right-40 top-20 h-[28rem] w-[28rem] rounded-full bg-[#E6B325]/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-36 bottom-12 h-[22rem] w-[22rem] rounded-full bg-[#D4A72C]/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center lg:mb-20"
        >
          <span className="inline-flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.28em] text-[#9E7816] uppercase">
            <span className="h-px w-8 bg-[#D4A72C]" aria-hidden="true" />
            Our Product
            <span className="h-px w-8 bg-[#D4A72C]" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl lg:text-[3.4rem]">
            Gola Gold <span className="italic font-normal text-[#8E6A10]">Pure Mustard Oil</span>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-[#111111]/70 sm:text-base">
            Examine every side of our original 5 Litre packaging — unaltered photographs of
            the front English label, Hindi label, side highlights, and back panel.
          </p>
        </motion.div>

        {/* Main 2-column showcase */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interactive 4-angle product gallery */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Primary image stage */}
            <div className="group relative overflow-hidden rounded-3xl border border-[#D4A72C]/28 bg-white shadow-[0_24px_65px_rgba(17,17,17,0.07)]">
              {/* Subtle top bar label */}
              <div className="flex items-center justify-between border-b border-[#111111]/8 px-5 py-3.5 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#D4A72C]" aria-hidden="true" />
                  <span className="text-[0.7rem] font-semibold tracking-[0.2em] text-[#111111]/75 uppercase">
                    {currentImage.label}
                  </span>
                </div>
                <span className="text-[0.7rem] font-medium tracking-[0.14em] text-[#111111]/50">
                  {selectedIndex + 1} / {PRODUCT_IMAGES.length}
                </span>
              </div>

              {/* Photo frame */}
              <div className="relative flex aspect-[4/4.3] w-full items-center justify-center bg-[radial-gradient(circle_at_center,#FFFFFF_45%,#FAF6ED_100%)] p-6 sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage.id}
                    src={currentImage.src}
                    alt={currentImage.alt}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="max-h-full max-w-full cursor-zoom-in object-contain"
                    onClick={() => setLightboxOpen(true)}
                  />
                </AnimatePresence>

                {/* Prev / Next arrows */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous product view"
                  className="absolute left-3.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#111111]/12 bg-white/90 text-[#111111] shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#D4A72C] hover:bg-[#111111] hover:text-[#E6B325] sm:left-4"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next product view"
                  className="absolute right-3.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#111111]/12 bg-white/90 text-[#111111] shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#D4A72C] hover:bg-[#111111] hover:text-[#E6B325] sm:right-4"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Zoom trigger button */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Inspect ${currentImage.label} full size`}
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-[#111111]/12 bg-[#111111]/85 px-3.5 py-2 text-[0.66rem] font-semibold tracking-[0.16em] text-[#F8F3E8] uppercase backdrop-blur-sm transition-all duration-200 hover:bg-[#D4A72C] hover:text-[#111111]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Inspect Packaging</span>
                </button>
              </div>

              {/* Caption bar */}
              <div className="border-t border-[#111111]/8 bg-[#FBF8F1] px-5 py-3 text-center text-xs tracking-wide text-[#111111]/65 sm:px-6">
                {currentImage.subtitle}
              </div>
            </div>

            {/* 4-view thumbnail selector */}
            <div
              className="mt-5 grid grid-cols-4 gap-3 sm:gap-4"
              role="tablist"
              aria-label="Product packaging angles"
            >
              {PRODUCT_IMAGES.map((img, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={img.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show ${img.label}`}
                    onClick={() => setSelectedIndex(idx)}
                    className={`group flex flex-col items-center overflow-hidden rounded-2xl border bg-white p-2 transition-all duration-300 ${
                      active
                        ? 'border-[#D4A72C] shadow-[0_8px_22px_rgba(212,167,44,0.22)] ring-1 ring-[#D4A72C]'
                        : 'border-[#111111]/10 opacity-78 hover:border-[#D4A72C]/60 hover:opacity-100'
                    }`}
                  >
                    <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-[#FDFBF6] p-1">
                      <img
                        src={img.src}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span
                      className={`mt-2 text-[0.65rem] font-semibold tracking-[0.12em] uppercase ${
                        active ? 'text-[#8E6A10]' : 'text-[#111111]/65'
                      }`}
                    >
                      {img.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Editorial product specification & Amazon purchase panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:col-span-6 lg:sticky lg:top-28"
          >
            <div className="rounded-3xl border border-[#D4A72C]/28 bg-white/88 p-7 shadow-[0_24px_60px_rgba(17,17,17,0.06)] backdrop-blur-sm sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A72C]/45 bg-[#F8F3E8] px-3.5 py-1 text-[0.66rem] font-semibold tracking-[0.2em] text-[#8E6A10] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Pure Mustard Oil
                </span>
                <span className="text-sm font-medium text-[#111111]/60">{BRAND.hindiProduct}</span>
              </div>

              <h3 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#111111] sm:text-4xl lg:text-[2.65rem]">
                {BRAND.fullTitle}
              </h3>

              <p className="mt-2 font-serif text-xl italic text-[#9E7816]">
                “{BRAND.tagline}”
              </p>

              <div className="my-6 h-px w-full bg-gradient-to-r from-[#D4A72C]/45 via-[#D4A72C]/15 to-transparent" />

              <p className="text-[0.95rem] leading-[1.78] text-[#111111]/78 sm:text-base">
                Gola Gold Pure Mustard Oil brings the unmistakable golden richness and warm
                character of mustard oil to your everyday cooking. Packed in a practical
                5 Litre jar designed for Indian households, it stays true to our single
                promise: pure mustard oil with no blending of other oils.
              </p>

              {/* Pack Size — Exclusively 5 Litre */}
              <div className="mt-8">
                <span className="block text-[0.7rem] font-semibold tracking-[0.22em] text-[#111111]/55 uppercase">
                  Available Pack Size
                </span>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-3 rounded-2xl border-2 border-[#D4A72C] bg-[#FAF4E4] px-5 py-3.5">
                    <Package className="h-5 w-5 text-[#9E7816]" aria-hidden="true" />
                    <div>
                      <span className="block font-serif text-2xl font-semibold leading-none text-[#111111]">
                        5 Litre
                      </span>
                      <span className="mt-1 block text-[0.65rem] font-semibold tracking-[0.14em] text-[#8E6A10] uppercase">
                        Available on Amazon
                      </span>
                    </div>
                  </div>
                  <p className="max-w-[230px] text-xs leading-relaxed text-[#111111]/60">
                    Currently available online exclusively in the 5 Litre household pack.
                  </p>
                </div>
              </div>

              {/* Product Highlights */}
              <ul className="mt-8 space-y-3.5 border-t border-[#111111]/10 pt-7">
                {PRODUCT_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[0.92rem] text-[#111111]/82">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#E6B325]">
                      <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Primary Amazon CTA */}
              <div className="mt-9 space-y-3">
                <AmazonButton fullWidth size="lg" variant="dark">
                  Buy on Amazon
                </AmazonButton>
                <p className="text-center text-[0.74rem] leading-relaxed text-[#111111]/55">
                  Opens the official Amazon India listing in a new tab. Current pricing,
                  availability, and delivery details are shown directly on Amazon.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Accessible Full-Size Packaging Inspection Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${currentImage.label} full-size preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#111111]/92 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#D4A72C]/35 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#111111]/10 bg-[#FAF6EC] px-6 py-4">
                <div>
                  <h4 className="font-serif text-xl font-semibold text-[#111111]">
                    {currentImage.label}
                  </h4>
                  <p className="text-xs text-[#111111]/60">{currentImage.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close packaging preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/15 bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#E6B325]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-white p-6 sm:p-10">
                <img
                  src={currentImage.src}
                  alt={currentImage.alt}
                  className="max-h-[68vh] w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous view"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#111111]/15 bg-white/95 text-[#111111] shadow-md hover:bg-[#111111] hover:text-[#E6B325]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next view"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#111111]/15 bg-white/95 text-[#111111] shadow-md hover:bg-[#111111] hover:text-[#E6B325]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
