import React from 'react';

const ITEMS = [
  'Pure Mustard Oil',
  'A Promise of Purity to Nation',
  'No Blending With Other Oils',
  'Authentic Character',
  'शुद्ध सरसों तेल',
];

export function BrandRibbon() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative overflow-hidden border-y border-[#D4A72C]/28 bg-[#111111] py-4"
      aria-label="Brand highlights"
    >
      <div className="animate-ribbon flex w-max items-center">
        {repeated.map((item, idx) => (
          <span key={idx} className="inline-flex items-center">
            <span className="px-7 text-[0.7rem] font-medium tracking-[0.28em] text-[#F8F3E8]/88 uppercase sm:px-10">
              {item}
            </span>
            <span className="text-[0.55rem] text-[#D4A72C]" aria-hidden="true">
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
