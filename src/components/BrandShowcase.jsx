import React from 'react';
import { motion } from 'framer-motion';
import { BRAND, EDITORIAL_IMAGES } from '../data/brand';
import { BrandMark } from './BrandMark';

const BRAND_VALUES = [
  { label: 'Purity', detail: 'Honest, unblended mustard oil' },
  { label: 'Trust', detail: 'Built for Indian households' },
  { label: 'Character', detail: 'Golden richness in every drop' },
];

export function BrandShowcase() {
  return (
    <section
      id="brand-showcase"
      aria-labelledby="brand-showcase-heading"
      className="relative overflow-hidden bg-[#111111] py-24 text-[#F8F3E8] sm:py-28 lg:py-36"
    >
      {/* Subtle oversized serif watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 top-10 flex justify-center overflow-hidden select-none"
        aria-hidden="true"
      >
        <span className="whitespace-nowrap font-serif text-[7rem] font-semibold tracking-[0.22em] text-[#D4A72C]/[0.04] uppercase sm:text-[11rem] lg:text-[14rem]">
          GOLA GOLD
        </span>
      </div>

      {/* Warm subtle golden ambient light */}
      <div
        className="pointer-events-none absolute -top-20 right-[10%] h-[26rem] w-[26rem] rounded-full bg-[#E6B325]/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-[6%] h-[24rem] w-[24rem] rounded-full bg-[#D4A72C]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top brand identity emblem & rule */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <div className="mb-8 flex w-full max-w-md items-center gap-4">
            <span className="gold-rule h-px flex-1" aria-hidden="true" />
            <span className="text-[0.68rem] font-semibold tracking-[0.32em] text-[#D4A72C] uppercase">
              Brand Identity
            </span>
            <span className="gold-rule h-px flex-1" aria-hidden="true" />
          </div>

          <BrandMark light showSubtext={false} />

          <h2
            id="brand-showcase-heading"
            className="mt-7 max-w-4xl font-serif text-4xl font-medium leading-[1.08] tracking-[0.01em] text-white sm:text-5xl lg:text-[3.9rem]"
          >
            More Than Mustard Oil.{' '}
            <span className="text-gold-gradient italic font-semibold">
              A Promise of Purity.
            </span>
          </h2>

          <p className="mt-5 font-serif text-2xl italic tracking-wide text-[#D4A72C] sm:text-[1.75rem]">
            “{BRAND.tagline}”
          </p>
        </motion.div>

        {/* Editorial Visual Composition: Mustard Field + Mustard Flowers + Warm Cream Statement Card */}
        <div className="mt-16 grid grid-cols-1 items-stretch gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          {/* Left: Wide Mustard Field Editorial Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2rem] border border-[#D4A72C]/30 bg-[#1A1814] shadow-[0_30px_80px_rgba(0,0,0,0.45)] lg:col-span-7"
          >
            <div className="relative h-full min-h-[320px] w-full overflow-hidden sm:min-h-[410px]">
              <img
                src={EDITORIAL_IMAGES.heroField}
                alt="Golden blooming mustard field at warm sunset representing Gola Gold"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/25 to-transparent"
                aria-hidden="true"
              />

              {/* Subtle gold corner frame accent */}
              <div
                className="pointer-events-none absolute inset-4 rounded-[1.4rem] border border-[#D4A72C]/28"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                <span className="text-[0.65rem] font-semibold tracking-[0.28em] text-[#E6B325] uppercase">
                  Golden Fields · Authentic Character
                </span>
                <p className="mt-2 font-serif text-2xl font-medium tracking-[0.14em] text-white uppercase sm:text-3xl">
                  GOLA GOLD
                </p>
                <p className="mt-1 text-sm text-[#F8F3E8]/75">
                  Rooted in the warmth and timeless tradition of Indian kitchens.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Mustard Flower Still Life + Warm Cream Brand Manifesto Card */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[2rem] border border-[#D4A72C]/28 bg-[#1A1814] shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={EDITORIAL_IMAGES.aboutFlowers}
                  alt="Fresh yellow Indian mustard flowers with brown mustard seeds"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
            </motion.div>

            {/* Warm Cream Editorial Brand Statement Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[2rem] border border-[#D4A72C]/45 bg-[#F8F3E8] p-7 text-[#111111] shadow-[0_26px_65px_rgba(0,0,0,0.38)] sm:p-9"
            >
              <span
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#D4A72C] via-[#E6B325] to-[#D4A72C]"
                aria-hidden="true"
              />

              <div>
                <span className="text-[0.66rem] font-semibold tracking-[0.28em] text-[#9E7816] uppercase">
                  Our Commitment
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold tracking-[0.12em] text-[#111111] uppercase sm:text-[1.75rem]">
                  GOLA GOLD
                </h3>
                <div className="my-4 h-px w-12 bg-[#D4A72C]" aria-hidden="true" />
                <p className="text-[0.95rem] leading-[1.82] text-[#111111]/82">
                  Gola Gold stands for purity, trust and the authentic character of
                  mustard oil. Our commitment is simple: pure mustard oil, without
                  blending with other edible oils.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#111111]/12 pt-5">
                {BRAND_VALUES.map((item) => (
                  <div key={item.label}>
                    <span className="block font-serif text-lg font-semibold text-[#8E6A10] sm:text-xl">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[0.68rem] leading-snug text-[#111111]/62">
                      {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
