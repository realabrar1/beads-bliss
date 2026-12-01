'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export const HealingBannerSection: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#FAF6F0] select-none mt-1 sm:mt-2 mb-1 sm:mb-2">
      {/* 100% Full-Width Exact Panoramic Banner with Native Aspect Ratio */}
      <Link
        href="/collections"
        className="block relative w-full aspect-[1024/205] min-h-[85px] xs:min-h-[105px] sm:min-h-[140px] md:min-h-[180px] lg:min-h-[220px] cursor-pointer"
      >
        {/* Exact High-Resolution Master Graphic (2x Super-Resolution Enhanced) */}
        <Image
          src="/images/banners/healing_banner_exact_2x.jpg"
          alt="Nature's Healing in Your Hands — Discover the power of natural stones and spiritual products"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Accessible SEO Header */}
        <h2 className="sr-only">
          Nature’s Healing in Your Hands — Discover the power of natural stones and spiritual products
        </h2>
      </Link>
    </section>
  );
};
