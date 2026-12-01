'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  id: number;
  image: string;
  title: string;
  link: string;
  hotspot?: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
}

const slides: HeroSlide[] = [
  {
    id: 1,
    image: '/images/banners/hero_banner_full.jpg',
    title: 'Adorn yourself with Timeless Beauty — BeadsBliss Handpicked Jewellery',
    link: '/shop',
    hotspot: { left: '20%', top: '60%', width: '18%', height: '12%' },
  },
  {
    id: 2,
    image: '/images/banners/hero_banner_2.jpg',
    title: 'Timeless Elegance in Every Bead — BeadsBliss Handcrafted Collections',
    link: '/collections',
    hotspot: { left: '44%', top: '71%', width: '18%', height: '11%' },
  },
];

export const HeroBanner: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden bg-[#FAF6F0] select-none">
      <div className="relative w-full">
        {/* Full Hero Banner Graphic - 100% Edge-to-Edge Width */}
        <div className="relative w-full aspect-[1024/426] min-h-[220px] xs:min-h-[260px] sm:min-h-[360px] md:min-h-[440px] lg:min-h-[520px] xl:min-h-[580px]">
          <Link href={slide.link} className="block w-full h-full relative cursor-pointer group">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority
              className="object-cover object-center transition-all duration-700 group-hover:scale-[1.01]"
              sizes="100vw"
            />

            {/* Accessible Hidden SEO Header */}
            <h1 className="sr-only">Adorn yourself with Timeless Beauty — BeadsBliss Handpicked Jewellery for every moment</h1>

            {/* Clickable Hotspot with Hover Glow directly over CTA button */}
            {slide.hotspot && (
              <span
                className="absolute hidden sm:block rounded-full hover:ring-4 hover:ring-amber-400/40 transition-all pointer-events-auto"
                style={{
                  left: slide.hotspot.left,
                  top: slide.hotspot.top,
                  width: slide.hotspot.width,
                  height: slide.hotspot.height,
                }}
                aria-hidden="true"
              />
            )}
          </Link>

          {/* Floating Left Carousel Navigation Arrow */}
          <button
            onClick={(e) => {
              e.preventDefault();
              prevSlide();
            }}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-6 md:left-8 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-white/85 hover:bg-white text-[#2B231D] shadow-md border border-[#E9DFCF] flex items-center justify-center transition-all duration-200 hover:scale-105 z-20 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#5C4D3F]" />
          </button>

          {/* Floating Right Carousel Navigation Arrow */}
          <button
            onClick={(e) => {
              e.preventDefault();
              nextSlide();
            }}
            aria-label="Next slide"
            className="absolute right-3 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-white/85 hover:bg-white text-[#2B231D] shadow-md border border-[#E9DFCF] flex items-center justify-center transition-all duration-200 hover:scale-105 z-20 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#5C4D3F]" />
          </button>

          {/* Carousel Pagination Dots */}
          <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-2 z-20 bg-white/60 backdrop-blur-xs px-3 py-1 rounded-full border border-white/40 shadow-xs">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrent(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${idx === current ? 'w-6 bg-[#A57426]' : 'w-2 bg-[#D5C2A5] hover:bg-[#B88E4F]'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
