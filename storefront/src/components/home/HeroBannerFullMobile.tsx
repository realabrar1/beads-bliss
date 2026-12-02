'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface HeroSlide {
  id: number;
  image: string;
  title: string;
  link: string;
}

const desktopSlides: HeroSlide[] = [
  {
    id: 1,
    image: '/images/banners/hero_banner_full.jpg',
    title: 'Adorn yourself with Timeless Beauty — BeadsBliss Handpicked Jewellery',
    link: '/shop',
  },
  {
    id: 2,
    image: '/images/banners/hero_banner_2.jpg',
    title: 'Timeless Elegance in Every Bead — BeadsBliss Handcrafted Collections',
    link: '/collections',
  },
];

export const HeroBannerFullMobile: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % desktopSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = desktopSlides[current];

  return (
    <section className="relative w-full overflow-hidden bg-[#FAF6F0] select-none">
      {/* MOBILE: Full-Screen Portrait Hero Banner */}
      <div className="md:hidden relative w-full h-[calc(100svh-104px)] min-h-[540px]">
        <Link href="/collections" className="block w-full h-full relative cursor-pointer">
          <Image
            src="/images/banners/hero_banner_mobile_full.jpg"
            alt="BeadsBliss — Timeless Elegance in Every Bead"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <h1 className="sr-only">
            BeadsBliss — Timeless Elegance in Every Bead
          </h1>
        </Link>
      </div>

      {/* DESKTOP: Standard Wide Hero Carousel */}
      <div className="hidden md:block relative w-full">
        <div className="relative w-full aspect-[1024/426] min-h-[440px] lg:min-h-[520px] xl:min-h-[580px]">
          <Link href={slide.link} className="block w-full h-full relative cursor-pointer group">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority
              className="object-cover object-center transition-all duration-700 group-hover:scale-[1.01]"
              sizes="100vw"
            />
            <h1 className="sr-only">
              Adorn yourself with Timeless Beauty — BeadsBliss Handpicked Jewellery for every moment
            </h1>
          </Link>
        </div>
      </div>
    </section>
  );
};
