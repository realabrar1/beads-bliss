'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

interface SpiritualCollection {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  image: string;
}

const spiritualCollections: SpiritualCollection[] = [
  {
    id: 'wealth-prosperity',
    name: 'Wealth & Prosperity',
    slug: 'wealth-prosperity',
    subtitle: 'Jade, Emerald & Aventurine for continuous abundance',
    image: '/images/collections/wealth_prosperity.jpg',
  },
  {
    id: 'love-peace',
    name: 'Love & Peace',
    slug: 'love-peace',
    subtitle: 'Rose Quartz & Pearls for emotional harmony',
    image: '/images/collections/love_peace.jpg',
  },
  {
    id: 'success-protection',
    name: 'Success & Protection',
    slug: 'success-protection',
    subtitle: 'Golden Ganesha & Tiger Eye for divine triumph',
    image: '/images/collections/success_protection.jpg',
  },
  {
    id: 'stress-relieving',
    name: 'Stress Relieving',
    slug: 'stress-relieving',
    subtitle: 'Amethyst Geodes & Aquamarine for inner serenity',
    image: '/images/collections/stress_relieving.jpg',
  },
];

export const SpiritualCollectionsSection: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-2 sm:pb-3">
      {/* Section Header */}
      <div className="text-center space-y-1.5 mb-6 sm:mb-8">
        <div className="flex items-center justify-center space-x-3 text-[#B88E4F]">
          <span className="text-sm">⁘</span>
          <span className="w-8 sm:w-16 h-[1px] bg-[#B88E4F]/60"></span>
          <h2 className="cardo-regular text-2xl sm:text-3xl text-[#2B231D] tracking-tight font-normal">
            Our Collections
          </h2>
          <span className="w-8 sm:w-16 h-[1px] bg-[#B88E4F]/60"></span>
          <span className="text-sm">⁘</span>
        </div>
        <p className="text-xs sm:text-sm text-[#6D5A47] font-sans max-w-md mx-auto">
          Sacred crystals and divine gemstone jewellery consecrated for your aura and intentions
        </p>
      </div>

      {/* 4 Cards Grid - Single Row on Mobile & Desktop */}
      <div className="grid grid-cols-4 gap-1.5 xs:gap-2.5 sm:gap-5 lg:gap-6">
        {spiritualCollections.map((col) => (
          <Link
            key={col.id}
            href={`/collections/${col.slug}`}
            className="group block relative bg-[#FAF7F0] border border-[#EBE1D3] rounded-xl sm:rounded-3xl p-1.5 xs:p-2 sm:p-3.5 hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300"
          >
            {/* Card Image Box */}
            <div className="relative aspect-square sm:aspect-[4/5] rounded-lg sm:rounded-2xl overflow-hidden bg-white mb-1.5 sm:mb-3 shadow-2xs">
              <Image
                src={col.image}
                alt={col.name}
                fill
                sizes="(max-width: 640px) 25vw, (max-width: 1024px) 25vw, 300px"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                priority
              />
              {/* Subtle top glare reflection */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            {/* Card Info Content */}
            <div className="text-center space-y-0.5 sm:space-y-1 px-0.5 pb-0.5 sm:pb-1">
              <h3 className="font-serif text-[10.5px] xs:text-xs sm:text-base font-medium text-[#2B231D] group-hover:text-[#A57426] transition-colors leading-tight line-clamp-2">
                {col.name}
              </h3>
              <div className="inline-flex items-center space-x-0.5 sm:space-x-1 text-[9px] xs:text-[10px] sm:text-xs text-[#8C6B37] font-sans font-medium group-hover:text-[#2B231D] transition-colors pt-0.5">
                <span>Shop Now</span>
                <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
