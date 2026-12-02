import React from 'react';
import type { Metadata } from 'next';
import { ZodiacGemstoneSection } from '@/components/home/ZodiacGemstoneSection';

export const metadata: Metadata = {
  title: 'Zodiac Gemstone Collection | BeadsBliss',
  description:
    'Explore the interactive Zodiac Wheel to discover your cosmic birthstone, Vedic astrology insights, and handcrafted gemstone jewellery.',
};

export default function ZodiacPage() {
  return (
    <div className="w-full min-h-screen bg-[#F4F3EA]">
      <ZodiacGemstoneSection fullPage />
    </div>
  );
}
