import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AMAZON_URL } from '../data/brand';

export function AmazonButton({
  children = 'Buy on Amazon',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ariaLabel = 'Buy Gola Gold Pure Mustard Oil 5 Litre on Amazon (opens in a new tab)',
}) {
  const sizes = {
    sm: 'px-4 py-2 text-[0.72rem] tracking-[0.16em]',
    md: 'px-6 py-3.5 text-[0.76rem] tracking-[0.18em]',
    lg: 'px-8 py-4 text-[0.8rem] tracking-[0.18em]',
  };

  const variants = {
    primary:
      'bg-[#E6B325] text-[#111111] border border-[#E6B325] hover:bg-[#f0c23a] hover:border-[#f0c23a] shadow-[0_12px_30px_rgba(230,179,37,0.22)] hover:shadow-[0_16px_38px_rgba(230,179,37,0.34)]',
    dark:
      'bg-[#111111] text-[#F8F3E8] border border-[#111111] hover:bg-[#1f1c16] hover:border-[#D4A72C] shadow-[0_12px_28px_rgba(17,17,17,0.18)]',
    outlineGold:
      'bg-transparent text-[#F8F3E8] border border-[#D4A72C]/75 hover:bg-[#D4A72C] hover:text-[#111111]',
  };

  return (
    <a
      href={AMAZON_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold uppercase transition-all duration-300 ease-out active:scale-[0.98] ${
        sizes[size]
      } ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
