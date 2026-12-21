import React from 'react';
import { motion } from 'framer-motion';
import { Award, Droplets, HeartHandshake, ShieldCheck } from 'lucide-react';
import { BRAND, EDITORIAL_IMAGES } from '../data/brand';
import { AmazonButton } from './AmazonButton';

const REASONS = [
  {
    number: '01',
    icon: Droplets,
    title: 'Pure Mustard Oil',
    description:
      'Dedicated solely to mustard oil, preserving its unmistakable golden color, familiar character, and place in everyday Indian cooking.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'No Blending With Other Oils',
    description:
      'No mixing or dilution with other edible oils. What goes into your kitchen stays true to pure mustard oil.',
  },
  {
    number: '03',
    icon: HeartHandshake,
    title: 'Commitment to Purity',
    description:
      'Guided by a promise made to Indian households — straightforward standards, honest presentation, and respect for every meal.',
  },
  {
    number: '04',
    icon: Award,
    title: 'Thoughtful Quality',
    description:
      'Guided by care in every detail — from the golden purity of the oil to sturdy, convenient packaging crafted for everyday Indian kitchens.',
  },
];

export function WhySection() {
  return (
    <section id="why" className="relative bg-[#F8F3E8] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.28em] text-[#9E7816] uppercase">
              <span className="h-px w-8 bg-[#D4A72C]" aria-hidden="true" />
              Why {BRAND.name}
            </span>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] text-[#111111] sm:text-5xl lg:text-[3.4rem]">
              Built on Simple,{' '}
              <span className="italic font-normal text-[#8E6A10]">Honest Standards.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[0.94rem] leading-relaxed text-[#111111]/68">
            Four core principles that define {BRAND.name} {BRAND.product}.
          </p>
        </motion.div>

        {/* 4 Refined Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#111111]/10 bg-white p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-[#D4A72C]/65 hover:shadow-[0_22px_50px_rgba(17,17,17,0.08)] sm:p-8"
              >
                {/* Animated gold top bar on hover */}
                <span
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#D4A72C] to-[#E6B325] transition-transform duration-500 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4A72C]/35 bg-[#FAF4E4] text-[#9E7816] transition-colors duration-300 group-hover:bg-[#111111] group-hover:text-[#E6B325]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-serif text-3xl font-medium text-[#111111]/18 transition-colors duration-300 group-hover:text-[#D4A72C]/70">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-8 font-serif text-[1.7rem] font-semibold leading-snug text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.72] text-[#111111]/70">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Wide Editorial Banner CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 overflow-hidden rounded-[2rem] border border-[#D4A72C]/30 bg-[#111111] shadow-[0_28px_70px_rgba(17,17,17,0.16)] lg:mt-20"
        >
          <img
            src={EDITORIAL_IMAGES.heroField}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/78 to-[#111111]/55"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-7 py-12 sm:px-12 sm:py-14 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="text-[0.68rem] font-semibold tracking-[0.26em] text-[#D4A72C] uppercase">
                Gola Gold
              </span>
              <h3 className="mt-3 font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
                Discover the Purity of{' '}
                <span className="italic text-[#E6B325]">Gola Gold.</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F3E8]/78 sm:text-[0.98rem]">
                Experience the golden richness of pure mustard oil.
              </p>
            </div>
            <div className="shrink-0">
              <AmazonButton
                size="lg"
                variant="primary"
                ariaLabel="Explore Gola Gold on Amazon (opens in a new tab)"
              >
                Explore on Amazon
              </AmazonButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
