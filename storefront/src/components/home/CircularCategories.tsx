'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CategoryItem {
  name: string;
  image: string;
  href: string;
  isAll?: boolean;
}

const categories: CategoryItem[] = [
  { name: 'Necklaces', image: '/images/categories/cat_necklaces.jpg', href: '/category/necklaces' },
  { name: 'Earrings', image: '/images/categories/cat_earrings.jpg', href: '/category/earrings' },
  { name: 'Bangles', image: '/images/categories/cat_bangles.jpg', href: '/category/bangles' },
  { name: 'Beaded Jewellery', image: '/images/categories/cat_beaded.jpg', href: '/category/bracelets' },
  { name: 'Temple Jewellery', image: '/images/categories/cat_temple.jpg', href: '/category/kundan-festive' },
  { name: 'Custom Pieces', image: '/images/categories/cat_custom.jpg', href: '/shop?filter=custom' },
  { name: 'Collections', image: '/images/categories/cat_collections.jpg', href: '/collections' },
  { name: 'All Products', image: '', href: '/shop', isAll: true },
];

export const CircularCategories: React.FC = () => {
  return (
    <section className="w-full bg-[#FAF6F0] pt-4 pb-2 sm:pt-6 sm:pb-3 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Category Section Title with Flourishes */}
        <div className="text-center space-y-1.5 mb-5 sm:mb-7">
          <div className="flex items-center justify-center space-x-3 text-[#B88E4F]">
            <span className="text-sm">⁘</span>
            <span className="w-8 sm:w-12 h-[1px] bg-[#B88E4F]/60"></span>
            <h2 className="cardo-regular text-2xl sm:text-3xl text-[#2B231D] tracking-tight font-normal">
              Shop by Category
            </h2>
            <span className="w-8 sm:w-12 h-[1px] bg-[#B88E4F]/60"></span>
            <span className="text-sm">⁘</span>
          </div>
          <p className="text-xs sm:text-sm text-[#6D5A47] font-sans">
            Explore handcrafted jewellery curated for every occasion
          </p>
        </div>

        <div className="flex items-center justify-between gap-3.5 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth py-1">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={cat.href}
              className="group flex flex-col items-center text-center shrink-0 w-[72px] sm:w-[96px] transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Circular Avatar Container with delicate gold ring */}
              <div className="relative w-15 h-15 sm:w-20 sm:h-20 rounded-full p-[2px] bg-gradient-to-tr from-[#C59B58] via-[#E2C9A1] to-[#A37D3E] shadow-2xs group-hover:shadow-md transition-all">
                <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center relative">
                  {cat.isAll ? (
                    <div className="w-full h-full bg-[#F4EEE5] flex items-center justify-center text-[#2D241E] group-hover:bg-[#A57426] group-hover:text-white transition-colors">
                      <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  ) : (
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                </div>
              </div>

              {/* Title with Cardo font */}
              <span className="mt-2.5 text-xs sm:text-[13px] cardo-regular tracking-wide text-[#2D241E] group-hover:text-[#A57426] transition-colors line-clamp-1">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
