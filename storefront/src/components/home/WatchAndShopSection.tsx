'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { cmsService, PublicReel } from '@/services/cmsService';
import { Play, Sparkles, ChevronLeft, ChevronRight, ShoppingBag, ArrowRight, X, Volume2, VolumeX, Maximize2 } from 'lucide-react';

const defaultFallbackReels: PublicReel[] = [
  {
    id: 101,
    title: 'Festive Silk Lehenga Collection',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-in-a-pink-outfit-41221-large.mp4',
    product_url: '/collections/diwali',
    button_text: 'View Product',
    sort_order: 1,
  },
  {
    id: 102,
    title: 'Royal Ethnic Anarkali Suit Set',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-model-posing-in-a-fashion-photoshoot-41224-large.mp4',
    product_url: '/collections/diwali',
    button_text: 'View Product',
    sort_order: 2,
  },
  {
    id: 103,
    title: 'Modern Western Couture Edit',
    video_url: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-for-a-camera-41222-large.mp4',
    product_url: '/collections/earrings',
    button_text: 'View Product',
    sort_order: 3,
  },
];

import { useLanguage } from '@/context/LanguageContext';

export const WatchAndShopSection: React.FC = () => {
  const { t, getLocalizedPath } = useLanguage();
  const [reels, setReels] = useState<PublicReel[]>(defaultFallbackReels);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Active Selected Reel Modal State
  const [activeModalReel, setActiveModalReel] = useState<PublicReel | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    cmsService.getWatchAndShopReels().then((res) => {
      if (res.success && res.data && res.data.length > 0) {
        setReels(res.data);
      }
    });
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const openReelModal = (reel: PublicReel) => {
    setActiveModalReel(reel);
    setIsMuted(false);
  };

  const closeReelModal = () => {
    setActiveModalReel(null);
  };

  if (reels.length === 0) return null;

  return (
    <section className="py-8 sm:py-16 bg-[#FAF6F0] border-t border-b border-[#EFE6D8] text-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">

        {/* Section Header Matching User's Design Image */}
        <div className="flex flex-col items-center justify-center text-center">
          <span className="text-[11px] sm:text-xs font-sans font-semibold tracking-[0.25em] text-[#B38548] uppercase block">
            {t('home.fashion_in_motion')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#B38548] font-normal tracking-wide mt-1.5 uppercase">
            {t('home.watch_and_shop')}
          </h2>
          <div className="flex items-center justify-center space-x-3 mt-3.5 w-full max-w-xs sm:max-w-sm mx-auto">
            <span className="h-px bg-[#B38548]/50 flex-1"></span>
            <svg className="w-16 h-5 text-[#B38548] shrink-0" viewBox="0 0 100 24" fill="currentColor">
              <path d="M50 2 C51.5 5.5, 53.5 8, 56.5 9.5 C59.5 11, 63 10.5 65.5 9 C67.5 7.8, 68 5.5, 66.5 4 C65 2.5, 62.5 3.5, 63.5 5.5 C64.2 7, 62.8 8.2 61 7.5 C58 6.5 55.5 4, 50 2 Z" />
              <path d="M50 2 C48.5 5.5, 46.5 8, 43.5 9.5 C40.5 11, 37 10.5 34.5 9 C32.5 7.8, 32 5.5, 33.5 4 C35 2.5, 37.5 3.5, 36.5 5.5 C35.8 7, 37.2 8.2 39 7.5 C42 6.5 44.5 4, 50 2 Z" />
              <path d="M50 1 C51.2 3, 52 5, 52 7 C52 9, 50 11, 50 11 C50 11, 48 9, 48 7 C48 5, 48.8 3, 50 1 Z" />
              <path d="M50 22 C52.5 18.5, 55.5 16.5, 59.5 16 C63.5 15.5, 67 17.5, 69.5 19 C71.5 20.2, 72.5 18.5, 71 17 C69.5 15.5, 66.5 14.5, 64.5 15.2 C60.5 16.5, 56.5 19, 50 22 Z" />
              <path d="M50 22 C47.5 18.5, 44.5 16.5, 40.5 16 C36.5 15.5, 33 17.5, 30.5 19 C28.5 20.2, 27.5 18.5, 29 17 C30.5 15.5, 33.5 14.5, 35.5 15.2 C49.5 16.5, 43.5 19, 50 22 Z" />
            </svg>
            <span className="h-px bg-[#B38548]/50 flex-1"></span>
          </div>
        </div>

        {/* 9:16 Vertical Video Reels Carousel */}
        <div
          ref={scrollRef}
          className="flex space-x-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory focus:outline-none scrollbar-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {reels.map((reel) => (
            <div
              key={reel.id}
              className="snap-start shrink-0 w-[230px] sm:w-[260px] group relative rounded-2xl overflow-hidden bg-white border border-[#EFE6D8] shadow-md hover:shadow-xl hover:border-[#B38548]/60 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* 9:16 Aspect Ratio Container */}
              <div
                className="relative aspect-[9/16] w-full bg-neutral-900 cursor-pointer overflow-hidden"
                onClick={() => openReelModal(reel)}
              >
                <video
                  src={reel.video_url}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                {/* Top Reel Badge */}
                <div className="absolute top-3 left-3 z-10 flex items-center space-x-1.5 bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-full border border-white/20 text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                  <Play className="w-2.5 h-2.5 fill-amber-300" />
                  <span>{t('home.tap_to_play')}</span>
                </div>

                {/* Expand Fullscreen Icon */}
                <div className="absolute top-3 right-3 z-10 p-1.5 bg-black/50 backdrop-blur-xs text-white rounded-full opacity-80 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Reel Title & Liquid Glass View Product CTA Overlay inside video */}
                <div className="absolute bottom-4 inset-x-0 px-3 z-10 space-y-2.5">
                  <h3 className="text-xs font-bold text-white leading-snug drop-shadow-md line-clamp-2">
                    {reel.title}
                  </h3>

                  <Link
                    href={getLocalizedPath(reel.product_url)}
                    onClick={(e) => e.stopPropagation()}
                    className="Btn-Container mt-2"
                  >
                    <span className="text">{reel.button_text || t('home.view_product')}</span>
                    <span className="icon-Container">
                      <svg
                        width="14"
                        height="17"
                        viewBox="0 0 16 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="1.61321" cy="1.61321" r="1.5" fill="black"></circle>
                        <circle cx="5.73583" cy="1.61321" r="1.5" fill="black"></circle>
                        <circle cx="5.73583" cy="5.5566" r="1.5" fill="black"></circle>
                        <circle cx="9.85851" cy="5.5566" r="1.5" fill="black"></circle>
                        <circle cx="9.85851" cy="9.5" r="1.5" fill="black"></circle>
                        <circle cx="13.9811" cy="9.5" r="1.5" fill="black"></circle>
                        <circle cx="5.73583" cy="13.4434" r="1.5" fill="black"></circle>
                        <circle cx="9.85851" cy="13.4434" r="1.5" fill="black"></circle>
                        <circle cx="1.61321" cy="17.3868" r="1.5" fill="black"></circle>
                        <circle cx="5.73583" cy="17.3868" r="1.5" fill="black"></circle>
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Interactive Video Reel Modal */}
      {activeModalReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-sm sm:max-w-md bg-black rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 aspect-[9/16] max-h-[85vh] flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* High Def Video Player */}
            <video
              src={activeModalReel.video_url}
              autoPlay
              loop
              playsInline
              muted={isMuted}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 pointer-events-none" />

            {/* Top Modal Bar */}
            <div className="relative z-20 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-xs font-bold text-amber-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>ARILHA Reel</span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 bg-black/60 backdrop-blur-md text-white rounded-full border border-white/20 hover:bg-black transition-colors"
                  aria-label="Toggle Sound"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>
                <button
                  onClick={closeReelModal}
                  className="p-2 bg-black/60 backdrop-blur-md text-white rounded-full border border-white/20 hover:bg-black transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Modal CTA Content */}
            <div className="relative z-20 p-5 space-y-4 text-white">
              <div className="space-y-1">
                <span className="text-[10px] font-bold tracking-widest text-amber-300 uppercase bg-amber-400/20 px-2 py-0.5 rounded">
                  Featured Apparel Outfit
                </span>
                <h3 className="text-base font-black text-white leading-snug drop-shadow-md">
                  {activeModalReel.title}
                </h3>
              </div>

              {/* Direct View Product Link */}
              <Link
                href={activeModalReel.product_url}
                onClick={closeReelModal}
                className="Btn-Container w-full max-w-[220px] mx-auto"
              >
                <span className="text">{activeModalReel.button_text || 'View Product'}</span>
                <span className="icon-Container">
                  <svg
                    width="14"
                    height="17"
                    viewBox="0 0 16 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="1.61321" cy="1.61321" r="1.5" fill="black"></circle>
                    <circle cx="5.73583" cy="1.61321" r="1.5" fill="black"></circle>
                    <circle cx="5.73583" cy="5.5566" r="1.5" fill="black"></circle>
                    <circle cx="9.85851" cy="5.5566" r="1.5" fill="black"></circle>
                    <circle cx="9.85851" cy="9.5" r="1.5" fill="black"></circle>
                    <circle cx="13.9811" cy="9.5" r="1.5" fill="black"></circle>
                    <circle cx="5.73583" cy="13.4434" r="1.5" fill="black"></circle>
                    <circle cx="9.85851" cy="13.4434" r="1.5" fill="black"></circle>
                    <circle cx="1.61321" cy="17.3868" r="1.5" fill="black"></circle>
                    <circle cx="5.73583" cy="17.3868" r="1.5" fill="black"></circle>
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
