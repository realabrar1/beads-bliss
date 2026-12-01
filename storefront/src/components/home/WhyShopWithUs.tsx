'use client';

import React from 'react';
import Image from 'next/image';
import { Gem, ShieldCheck, Truck, Heart } from 'lucide-react';

const pillars = [
  {
    icon: Gem,
    title: 'Premium Quality',
    mobileTitle: 'Premium\nQuality',
    subtitle: 'Craftsmanship',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Easy',
    mobileTitle: 'Secure &\nEasy',
    subtitle: 'Checkout',
  },
  {
    icon: Truck,
    title: 'Fast & Reliable',
    mobileTitle: 'Fast &\nReliable',
    subtitle: 'Delivery',
  },
  {
    icon: Heart,
    title: 'A World of Elegance',
    mobileTitle: 'World of\nElegance',
    subtitle: 'Just for You',
  },
];

export const WhyShopWithUs: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-2 sm:px-8 pt-3 pb-2 sm:pt-6 sm:pb-3 select-none">
      {/* Outer Rounded Container with Custom #96b4a3 Background & Soft Border */}
      <div className="relative overflow-hidden bg-[#f5ebd7] border border-[#82a391] rounded-2xl sm:rounded-3xl shadow-xs">

        {/* Exact Single-Row Layout across Mobile, Tablet, and Desktop - Fully Visible Without Overflow */}
        <div className="relative z-10 w-full grid grid-cols-12 items-center min-h-[68px] sm:min-h-[105px] py-1.5 sm:py-5 px-1.5 sm:px-8">

          {/* Subtle Peacock Feather Flourish Graphic on the Right Side */}
          <div className="absolute right-0 top-0 bottom-0 w-[70px] sm:w-[280px] md:w-[380px] h-full pointer-events-none z-0">
            <Image
              src="/images/decorations/peacock_feather_flourish.png"
              alt="Peacock feather flourish"
              fill
              priority
              className="object-cover object-right mix-blend-multiply opacity-25 sm:opacity-90"
              sizes="(max-width: 768px) 70px, 380px"
            />
          </div>

          {/* 1. Left Title: "Why Shop With Us?" in Cardo Serif with Floral Motif (Col 1-3) */}
          <div className="col-span-3 min-w-0 flex flex-col items-start justify-center text-left pr-1 sm:pr-4 lg:pr-6 border-r border-[#2D241E]/15 z-10">
            <h2 className="cardo-regular text-[8.5px] min-[360px]:text-[9.5px] min-[390px]:text-[10.5px] sm:text-2xl lg:text-[30px] text-[#2D241E] font-normal leading-[1.12] tracking-tight">
              Why Shop
              <br />
              <span>With Us?</span>
            </h2>
            {/* Delicate little floral motif below title */}
            <div className="mt-0.5 sm:mt-1 flex items-center justify-start space-x-0.5 sm:space-x-1 text-[#66502E]">
              <span className="text-[6px] sm:text-[10px]">❖</span>
              <span className="w-2.5 sm:w-5 h-[1px] bg-[#66502E]/60"></span>
              <span className="text-[6px] sm:text-[10px]">❖</span>
            </div>
          </div>

          {/* 2. Four Feature Columns: Single-Row on ALL Screen Sizes (Col 4-12) */}
          <div className="col-span-9 min-w-0 grid grid-cols-4 items-center z-10 w-full">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              const isLast = idx === pillars.length - 1;

              return (
                <div
                  key={idx}
                  className={`min-w-0 flex flex-col items-center justify-center text-center px-0.5 sm:px-2 py-0.5 sm:py-1 relative ${!isLast ? 'border-r border-[#2D241E]/15' : ''
                    }`}
                >
                  {/* Clean Vector Icon in Antique Dark Bronze */}
                  <div className="mb-0.5 sm:mb-2 text-[#2D241E] flex items-center justify-center transition-transform hover:scale-110 duration-200">
                    <Icon className="w-3 h-3 min-[360px]:w-3.5 min-[360px]:h-3.5 sm:w-6 sm:h-6 stroke-[1.5]" />
                  </div>

                  {/* Title */}
                  <h3 className="cardo-regular text-[7px] min-[360px]:text-[7.5px] min-[390px]:text-[8.5px] sm:text-xs lg:text-[13px] text-[#2D241E] leading-[1.12] font-normal text-center w-full min-w-0">
                    <span className="hidden sm:inline">{item.title}</span>
                    <span className="sm:hidden whitespace-pre-line">{item.mobileTitle}</span>
                  </h3>
                  {/* Subtitle */}
                  <p className="font-sans text-[6px] min-[360px]:text-[6.5px] min-[390px]:text-[7.5px] sm:text-[10px] lg:text-xs text-[#4F4135] mt-0.5 font-light leading-tight text-center w-full min-w-0 truncate sm:overflow-visible sm:whitespace-normal">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
