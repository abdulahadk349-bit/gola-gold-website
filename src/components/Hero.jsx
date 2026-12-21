import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { BRAND, EDITORIAL_IMAGES, PRODUCT_IMAGES } from '../data/brand';
import { AmazonButton } from './AmazonButton';

export function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bottleY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#111111] pb-16 pt-28 lg:pb-20 lg:pt-24"
    >
      {/* Full-bleed golden-hour mustard field background */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -top-6 h-[112%] w-full"
        aria-hidden="true"
      >
        <img
          src={EDITORIAL_IMAGES.heroField}
          alt=""
          className="h-full w-full object-cover object-center opacity-85"
        />
      </motion.div>

      {/* Editorial cinematic vignettes for crisp legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/72 to-[#111111]/45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/60"
        aria-hidden="true"
      />
      {/* Warm golden halo behind product stage */}
      <div
        className="pointer-events-none absolute right-[8%] top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[#E6B325]/18 blur-[120px] lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Editorial Typography */}
        <div className="order-2 flex flex-col items-start text-left lg:order-1 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-8 shrink-0 bg-[#D4A72C] sm:w-10" aria-hidden="true" />
            <span className="whitespace-nowrap text-[0.64rem] font-semibold tracking-[0.2em] text-[#D4A72C] uppercase sm:text-[0.72rem] sm:tracking-[0.28em]">
              {BRAND.name} · {BRAND.product}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.95rem] font-medium leading-[1.03] tracking-[0.02em] text-white sm:text-6xl lg:text-[4.65rem] xl:text-[5.25rem]"
          >
            THE GOLDEN
            <br />
            ESSENCE OF
            <br />
            <span className="text-gold-gradient italic font-semibold">PURITY.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif text-2xl italic tracking-wide text-[#F8F3E8]/92 sm:text-[1.75rem]"
          >
            {BRAND.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-[#F8F3E8]/72 sm:text-base"
          >
            Pure, unblended mustard oil crafted for everyday Indian households — guided by
            honesty, warmth, and respect for every kitchen.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center"
          >
            <AmazonButton size="lg" variant="primary">
              Buy on Amazon
            </AmazonButton>

            <a
              href="#product"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F8F3E8]/35 bg-[#111111]/45 px-7 py-4 text-[0.78rem] font-semibold tracking-[0.18em] text-[#F8F3E8] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#D4A72C] hover:bg-[#D4A72C]/10 hover:text-[#E6B325]"
            >
              <span>Explore Our Product</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Restrained factual spec row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#D4A72C]/22 pt-6 text-[0.72rem] tracking-[0.2em] text-[#F8F3E8]/68 uppercase"
          >
            <span className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E6B325]" aria-hidden="true" />
              Pure Mustard Oil
            </span>
            <span className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E6B325]" aria-hidden="true" />
              No Blending
            </span>
            <span className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E6B325]" aria-hidden="true" />
              Available on Amazon
            </span>
          </motion.div>
        </div>

        {/* Right Centerpiece: Authentic 5L Bottle on Sculpted Ivory-Gold Arch Pedestal */}
        <motion.div
          style={{ y: bottleY }}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[430px]">
            {/* Outer delicate gold arch ring */}
            <div
              className="pointer-events-none absolute -inset-3 rounded-b-[2rem] rounded-t-[13rem] border border-[#D4A72C]/38 sm:-inset-4"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -inset-1.5 rounded-b-[1.65rem] rounded-t-[12.5rem] border border-[#D4A72C]/18"
              aria-hidden="true"
            />

            {/* Sculpted sunlit cream studio arch card */}
            <div className="relative overflow-hidden rounded-b-[1.5rem] rounded-t-[12rem] bg-gradient-to-b from-[#FFFDF7] via-[#FAF3E3] to-[#EDE0C3] px-5 pb-7 pt-10 shadow-[0_32px_90px_rgba(0,0,0,0.62)] sm:px-7 sm:pb-8 sm:pt-12">
              {/* Soft overhead studio glow */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.95),rgba(255,255,255,0))]"
                aria-hidden="true"
              />

              {/* Subtle pedestal arch shadow inside card */}
              <div
                className="pointer-events-none absolute bottom-6 left-1/2 h-5 w-3/4 -translate-x-1/2 rounded-full bg-[#4A320C]/20 blur-xl"
                aria-hidden="true"
              />

              {/* Unaltered, authentic Gola Gold 5L front bottle photograph */}
              <motion.img
                src={PRODUCT_IMAGES[0].src}
                alt={PRODUCT_IMAGES[0].alt}
                className="product-blend relative z-10 mx-auto max-h-[370px] w-auto object-contain transition-transform duration-700 ease-out hover:scale-[1.025] sm:max-h-[430px] lg:max-h-[470px]"
                loading="eager"
              />

              {/* Subtle bottom pedestal label */}
              <div className="relative z-10 mt-4 flex items-center justify-between border-t border-[#111111]/10 pt-3.5 text-[0.68rem] font-semibold tracking-[0.22em] text-[#111111]/75 uppercase">
                <span>Original 5L Jar</span>
                <span className="text-[#9E7816]">Pure Mustard Oil</span>
              </div>
            </div>

            {/* Minimal floating pack-size medallion */}
            <div className="absolute -left-3 bottom-14 z-20 flex h-16 w-16 flex-col items-center justify-center rounded-full border border-[#D4A72C]/70 bg-[#111111] text-center shadow-[0_14px_30px_rgba(0,0,0,0.45)] sm:-left-6 sm:h-[4.5rem] sm:w-[4.5rem]">
              <span className="font-serif text-xl font-semibold leading-none text-[#E6B325] sm:text-2xl">
                5L
              </span>
              <span className="mt-0.5 text-[0.52rem] font-semibold tracking-[0.18em] text-[#F8F3E8]/80 uppercase">
                Pack
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.a
        href="#product"
        aria-label="Scroll to product section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#D4A72C]/75 transition-colors hover:text-[#E6B325] lg:flex"
      >
        <span className="text-[0.6rem] tracking-[0.3em] uppercase">Scroll</span>
        <span className="block h-6 w-px bg-gradient-to-b from-[#D4A72C] to-transparent" />
      </motion.a>
    </section>
  );
}
