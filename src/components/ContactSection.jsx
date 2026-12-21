import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/brand';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=1%2F1236%2C+Golaghat%2C+Ramnagar%2C+Varanasi%2C+Uttar+Pradesh%2C+India';

const CONTACT_CARDS = [
  {
    icon: Phone,
    heading: 'Business Phone',
    value: '8423294620',
    href: 'tel:8423294620',
    external: false,
    actionLabel: 'Call Directly',
    ariaLabel: 'Call Gola Gold at 8423294620',
  },
  {
    icon: Mail,
    heading: 'Email Address',
    value: 'golagoldenterprises@gmail.com',
    href: 'mailto:golagoldenterprises@gmail.com',
    external: false,
    actionLabel: 'Send an Email',
    ariaLabel: 'Email Gola Gold at golagoldenterprises@gmail.com',
    valueClass: 'text-[1.18rem] sm:text-[1.22rem] lg:text-[1.15rem] xl:text-[1.24rem] break-all font-sans font-semibold tracking-tight',
  },
  {
    icon: MapPin,
    heading: 'Business Address',
    value: '1/1236, Golaghat, Ramnagar, Varanasi, Uttar Pradesh, India',
    href: GOOGLE_MAPS_URL,
    external: true,
    actionLabel: 'Open in Google Maps',
    ariaLabel: 'Open Gola Gold address in Google Maps (opens in a new tab)',
    valueClass: 'font-serif text-[1.42rem] leading-snug font-semibold',
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#D4A72C]/22 bg-[#F8F3E8] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle warm ambient glow */}
      <div
        className="pointer-events-none absolute -right-32 top-16 h-[24rem] w-[24rem] rounded-full bg-[#E6B325]/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-10 h-[22rem] w-[22rem] rounded-full bg-[#D4A72C]/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.28em] text-[#9E7816] uppercase">
            <span className="h-px w-8 bg-[#D4A72C]" aria-hidden="true" />
            Contact Us
            <span className="h-px w-8 bg-[#D4A72C]" aria-hidden="true" />
          </span>

          <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] text-[#111111] sm:text-5xl lg:text-[3.4rem]">
            Connect With{' '}
            <span className="italic font-normal text-[#8E6A10]">{BRAND.name}.</span>
          </h2>

          <p className="mt-4 text-[0.95rem] leading-relaxed text-[#111111]/72 sm:text-base">
            Reach out to Gola Gold directly by phone, email, or visit our business
            address in Varanasi.
          </p>
        </motion.div>

        {/* Three Balanced Functional Contact Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8">
          {CONTACT_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={card.heading}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                aria-label={card.ariaLabel}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#D4A72C]/35 bg-white p-8 shadow-[0_18px_50px_rgba(17,17,17,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D4A72C] hover:shadow-[0_26px_60px_rgba(17,17,17,0.11)] sm:p-9"
              >
                {/* Animated top gold line */}
                <span
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#D4A72C] to-[#E6B325] transition-transform duration-500 ease-out group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111111] text-[#E6B325] shadow-[0_10px_24px_rgba(17,17,17,0.18)] transition-colors duration-300 group-hover:bg-[#E6B325] group-hover:text-[#111111]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <span className="mt-7 block text-[0.7rem] font-semibold tracking-[0.24em] text-[#9E7816] uppercase">
                    {card.heading}
                  </span>

                  <p
                    className={`mt-3 text-[#111111] transition-colors duration-200 group-hover:text-[#8E6A10] ${
                      card.valueClass || 'font-serif text-[1.95rem] font-semibold leading-tight tracking-wide'
                    }`}
                  >
                    {card.value}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#111111]/10 pt-5 text-[0.72rem] font-semibold tracking-[0.18em] text-[#111111]/72 uppercase transition-colors group-hover:text-[#111111]">
                  <span>{card.actionLabel}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4A72C]/45 bg-[#FAF4E4] text-[#9E7816] transition-all duration-300 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#E6B325]">
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
