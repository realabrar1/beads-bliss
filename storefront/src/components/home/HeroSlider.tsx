'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { cmsService, PublicHeroBanner } from '@/services/cmsService';

import { useLanguage } from '@/context/LanguageContext';

interface Slide {
  id: number;
  image: string;
  mobileImage?: string;
  tag?: string;
  title?: string;
  description?: string;
  buttonText: string;
  link: string;
}

export const HeroSlider: React.FC = () => {
  const router = useRouter();
  const { t, getLocalizedPath } = useLanguage();
  const [slides, setSlides] = useState<Slide[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;
    cmsService
      .getHeroBanners()
      .then((res) => {
        if (!isMounted) return;
        const rawData = res.data || (Array.isArray(res) ? res : null);
        if (res.success && Array.isArray(rawData) && rawData.length > 0) {
          const formatted = rawData.map((b: any) => ({
            id: b.id,
            image: b.image_url,
            mobileImage: b.mobile_image_url || b.image_url,
            tag: b.subtitle || '',
            title: b.title || '',
            description: '',
            buttonText: b.button_text || t('home.hero_cta') || 'SHOP NOW',
            link: b.button_url || '/shop',
          }));
          setSlides(formatted);
        }
      })
      .catch(console.error)
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [t]);

  useEffect(() => {
    if (isHovered || slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered, slides]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Touch Swipe Gestures for Mobile & Touch Devices
  const minSwipeDistance = 40;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  const slide = slides[currentSlide] || slides[0];

  if (isLoading) {
    return (
      <section className="relative w-full overflow-hidden bg-[#FAF6F0]">
        <div className="w-full h-[320px] sm:h-[450px] lg:h-[340px] bg-neutral-200 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[#B38548] border-t-transparent rounded-full animate-spin" />
        </div>
      </section>
    );
  }

  if (slides.length === 0 || !slide) {
    return null;
  }

  return (
    <section
      className="relative w-full overflow-hidden bg-[#FAF6F0]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 100% Full Width Hero Slider Stage */}
      <div
        className="relative w-full h-[320px] sm:h-[450px] lg:h-[480px] cursor-pointer"
        onClick={() => slide?.link && router.push(getLocalizedPath(slide.link))}
      >
        {slides.map((s, idx) => {
          const isActive = idx === currentSlide;
          const desktopImgUrl = s.image;
          const mobileImgUrl = s.mobileImage || s.image;

          return (
            <div
              key={s.id || idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Desktop Image */}
              <div className="hidden sm:block absolute inset-0">
                <Image
                  src={desktopImgUrl}
                  alt={s.title || 'Hero Banner'}
                  fill
                  priority={idx === 0}
                  unoptimized
                  className="object-cover object-top filter brightness-[0.92]"
                />
              </div>

              {/* Mobile Image */}
              <div className="sm:hidden absolute inset-0">
                <Image
                  src={mobileImgUrl}
                  alt={s.title || 'Hero Banner'}
                  fill
                  priority={idx === 0}
                  unoptimized
                  className="object-cover object-top filter brightness-[0.92]"
                />
              </div>

              {/* Overlay Content */}
              {(s.title || s.tag || s.description) && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 sm:p-16 lg:p-24 text-white">
                  <div className="max-w-7xl mx-auto w-full space-y-4">
                    {s.tag && (
                      <span className="text-xs sm:text-sm font-sans font-bold tracking-[0.25em] text-[#E8C68A] uppercase block">
                        {s.tag}
                      </span>
                    )}

                    {s.title && (
                      <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-tight max-w-2xl">
                        {s.title}
                      </h1>
                    )}

                    {s.description && (
                      <p className="text-sm sm:text-base text-neutral-200 max-w-lg leading-relaxed font-sans">
                        {s.description}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Indicator Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlide(idx);
              }}
              className={`h-2.5 rounded-full transition-all ${
                idx === currentSlide ? 'w-8 bg-[#B38548]' : 'w-2.5 bg-white/60 hover:bg-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

