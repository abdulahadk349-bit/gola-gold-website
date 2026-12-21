import React from 'react';

export function BrandMark({ light = true, showSubtext = true, compact = false }) {
  const textColor = light ? 'text-white' : 'text-[#111111]';
  const subColor = light ? 'text-[#D4A72C]' : 'text-[#9E7816]';
  const iconSize = compact ? 'h-9 w-9' : 'h-10 w-10';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`${iconSize} relative flex shrink-0 items-center justify-center rounded-full border border-[#D4A72C]/55 bg-[#111111] shadow-[0_0_24px_rgba(212,167,44,0.16)]`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
          <path
            d="M20 6C20 6 10.5 17 10.5 24.2C10.5 29.45 14.75 33.7 20 33.7C25.25 33.7 29.5 29.45 29.5 24.2C29.5 17 20 6 20 6Z"
            fill="url(#brandDropGrad)"
          />
          <path
            d="M16.6 25C16.6 22 18.4 18.1 20 15.3C18.6 20.5 18.4 23.6 19.6 28.2C17.8 27.6 16.6 26.4 16.6 25Z"
            fill="#FFF7D9"
            fillOpacity="0.6"
          />
          <defs>
            <linearGradient id="brandDropGrad" x1="12" y1="7" x2="28" y2="33" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F7DB7C" />
              <stop offset="0.55" stopColor="#E6B325" />
              <stop offset="1" stopColor="#B88612" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.16em] uppercase ${
            compact ? 'text-lg' : 'text-[1.22rem]'
          } ${textColor}`}
        >
          Gola Gold
        </span>
        {showSubtext && (
          <span
            className={`mt-1 text-[0.58rem] font-medium tracking-[0.26em] uppercase ${subColor}`}
          >
            Pure Mustard Oil
          </span>
        )}
      </span>
    </span>
  );
}
