'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUp, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';

export const Footer: React.FC = () => {
  const [storeAddress, setStoreAddress] = useState(
    '156, 30th cross road, 6th Main Rd, 4th Block, Jayanagar, Bengaluru, Karnataka 560011'
  );

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#FAF6F0] text-[#2B231D] font-sans">
      {/* Main 5-Column Luxury Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-3 sm:pt-12 md:pt-16 pb-10 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* Col 1: Brand & Store Identity (3 cols on lg) */}
          <div className="lg:col-span-3 flex flex-col items-start space-y-2">
            <BrandLogo variant="footer" className="!items-start !text-left" />
            <div className="pt-2 text-xs leading-relaxed space-y-1">
              <p className="font-serif italic text-sm text-[#2D241E] font-medium">
                Custom Jewellery in Bangalore ✨
              </p>
              <p className="text-[11.5px] text-[#6D5A47] font-sans">
                Beaded • Natural Stone • Handmade Jewellery
              </p>
              <p className="text-[11.5px] text-[#6D5A47] font-sans">
                Ready-made &amp; Customized Necklaces
              </p>
            </div>
          </div>

          {/* Col 2 & 3: Quick Links & Customer Care (Single row on mobile & tablet, 4 cols total on lg) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-4 grid grid-cols-2 gap-6 sm:gap-8">
            {/* Quick Links */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-sm text-[#2B231D] tracking-wide">
                Quick Links
              </h4>
              <ul className="space-y-2 text-xs text-[#5C4D3F]">
                <li>
                  <Link href="/" className="hover:text-[#A57426] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-[#A57426] transition-colors">
                    Shop
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#A57426] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#A57426] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Care */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-sm text-[#2B231D] tracking-wide">
                Customer Care
              </h4>
              <ul className="space-y-2 text-xs text-[#5C4D3F]">
                <li>
                  <Link href="/shipping" className="hover:text-[#A57426] transition-colors">
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link href="/returns" className="hover:text-[#A57426] transition-colors">
                    Return &amp; Refund
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-[#A57426] transition-colors">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/account/orders" className="hover:text-[#A57426] transition-colors">
                    Track Order
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 4: Visit Us (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3 border-l-0 lg:border-l border-[#EBE1D3] lg:pl-6">
            <h4 className="font-serif font-bold text-sm text-[#2B231D] tracking-wide">
              Visit Us
            </h4>
            <div className="space-y-3 text-xs text-[#5C4D3F]">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#A57426] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  156, 30th cross road, 6th Main Rd, 4th Block, Jayanagar, Bengaluru Karnataka – 560011
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#A57426] shrink-0" />
                <span>Mon – Sat: 10 AM – 9 PM</span>
              </div>
            </div>
          </div>

          {/* Col 5: Calligraphic Signature Accent (2 cols on lg) */}
          <div className="lg:col-span-2 flex flex-col items-center lg:items-end justify-center relative">
            <div className="text-center lg:text-right space-y-1 relative pr-2">
              <span className="font-serif italic text-lg sm:text-xl text-[#7A6146] tracking-wide block">
                BeadsBliss
              </span>
              <span className="font-serif text-xs text-[#3E3228] font-medium tracking-wider block">
                Where Jewellery Meets Joy ✨
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Sub-Footer Bar */}
      <div className="bg-[#355E3B] text-[#FAF6F0] text-xs pt-4 pb-20 sm:pb-4 px-4 sm:px-8 border-t border-[#575945]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-sans">
          <p className="text-center sm:text-left text-[#EDE7DE]">
            &copy; 2026 BeadsBliss. All Rights Reserved.
          </p>

          <div className="flex items-center space-x-4 text-xs">
            {/* Privacy Policy & Terms Links - Hidden on mobile devices */}
            <div className="hidden sm:flex items-center space-x-4">
              <Link href="/privacy" className="text-[#EDE7DE] hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span className="text-[#FAF6F0]/40">|</span>
              <Link href="/terms" className="text-[#EDE7DE] hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-[#A57426] text-white flex items-center justify-center transition-all sm:ml-2 cursor-pointer shadow-xs"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
