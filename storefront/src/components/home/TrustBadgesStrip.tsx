'use client';

import React from 'react';
import { Gem, ShieldCheck, Truck, Gift, Headphones } from 'lucide-react';

const badges = [
  {
    icon: Gem,
    title: 'Premium Quality',
    subtitle: 'Craftsmanship',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Easy',
    subtitle: 'Checkout',
  },
  {
    icon: Truck,
    title: 'Fast & Reliable',
    subtitle: 'Delivery',
  },
  {
    icon: Gift,
    title: 'Beautiful Gift',
    subtitle: 'Packaging',
  },
  {
    icon: Headphones,
    title: 'Dedicated',
    subtitle: 'Support',
  },
];

export const TrustBadgesStrip: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-6">
      <div className="bg-[#FAF6F0] border border-[#E9DFCF] rounded-3xl p-4 sm:p-6 shadow-xs">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-[#EBE1D3]">
          {badges.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center text-center p-2 sm:px-3 ${
                  idx > 0 ? 'pt-3 sm:pt-2' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-white border border-[#EAE0D1] flex items-center justify-center text-[#8C6D42] mb-2 shadow-xs">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.75} />
                </div>
                <h4 className="font-sans font-semibold text-xs text-[#2B231D] leading-tight">
                  {item.title}
                </h4>
                <p className="font-sans text-[11px] text-[#6D5A47]">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
