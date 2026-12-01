'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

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
          </Link>
        </div>
      </div>
    </section>
  );
};
