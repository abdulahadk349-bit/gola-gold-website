import React from 'react';
import { motion } from 'framer-motion';
import { BRAND, EDITORIAL_IMAGES } from '../data/brand';

const PILLARS = [
  { label: 'Focus', value: 'Pure Mustard Oil' },
  { label: 'Heritage', value: 'Indian Kitchens' },
  { label: 'Standard', value: 'Zero Blending' },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#111111] py-24 text-[#F8F3E8] sm:py-28 lg:py-32"
    >
      {/* Subtle warm radial glow behind visual */}
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#D4A72C]/12 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: Editorial mustard flower photograph */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          {/* Decorative offset gold hairline border */}
          <div
            className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-[2rem] border border-[#D4A72C]/35 sm:block"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[2rem] border border-[#D4A72C]/25 bg-[#1A1814] shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
            <div className="aspect-[3/4] w-full overflow-hidden">
              <img
                src={EDITORIAL_IMAGES.aboutFlowers}
                alt="Fresh yellow Indian mustard flowers alongside dark mustard seeds on textured stone"
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                loading="lazy"
              />
            </div>

            {/* Subtle caption overlay at bottom */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111111]/92 via-[#111111]/55 to-transparent px-6 pb-6 pt-16">
              <p className="text-[0.65rem] font-semibold tracking-[0.26em] text-[#D4A72C] uppercase">
                Sarson · सरसों
              </p>
              <p className="mt-1 font-serif text-xl italic text-[#F8F3E8]">
                Golden blossoms, honest oil.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Brand Story */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 lg:pl-6"
        >
          <div className="flex items-center gap-3.5">
            <span className="h-px w-10 bg-[#D4A72C]" aria-hidden="true" />
            <span className="text-[0.72rem] font-semibold tracking-[0.28em] text-[#D4A72C] uppercase">
              About {BRAND.name}
            </span>
          </div>

          <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] text-white sm:text-5xl lg:text-[3.75rem]">
            Purity Is Our <span className="text-gold-gradient italic font-semibold">Promise.</span>
          </h2>

          <div className="mt-8 space-y-5 text-[0.98rem] leading-[1.82] text-[#F8F3E8]/78 sm:text-[1.02rem]">
            <p>
              In Indian homes, mustard oil is far more than a cooking staple — it is the
              warm aroma of the first morning tadka, the richness of family curries, and
              a familiar presence shared across generations at the dining table.
            </p>
            <p>
              Gola Gold stands for one simple, unwavering belief: mustard oil should stay
              pure mustard oil. Guided by our commitment to honesty and everyday household
              trust, we stay dedicated to pure mustard oil without blending with other
              edible oils.
            </p>
            <p>
              Every detail of Gola Gold — from its distinct golden hue to its familiar
              packaging — reflects a deep respect for the kitchens and families we serve
              across India.
            </p>
          </div>

          {/* Editorial pull-quote */}
          <blockquote className="mt-10 border-l-2 border-[#D4A72C] pl-6">
            <p className="font-serif text-2xl italic leading-snug text-[#F8F3E8] sm:text-[1.85rem]">
              “{BRAND.tagline}”
            </p>
            <footer className="mt-2 text-[0.7rem] font-semibold tracking-[0.24em] text-[#D4A72C] uppercase">
              — {BRAND.name}
            </footer>
          </blockquote>

          {/* Restrained 3-column summary */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#D4A72C]/20 pt-8 sm:grid-cols-3">
            {PILLARS.map((item) => (
              <div key={item.label}>
                <span className="block text-[0.66rem] font-semibold tracking-[0.24em] text-[#D4A72C]/80 uppercase">
                  {item.label}
                </span>
                <span className="mt-1.5 block font-serif text-2xl font-medium text-white">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
