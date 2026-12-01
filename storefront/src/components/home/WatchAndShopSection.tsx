'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Eye,
  Clock,
  ShoppingBag,
  X,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Heart,
  ExternalLink
} from 'lucide-react';
import { cartService } from '@/services/cartService';

interface ReelItem {
  id: number;
  title: string;
  views: string;
  duration: string;
  image: string;
  videoUrl?: string;
  productName: string;
  price: number;
  productSlug: string;
  tagPosition: { top: string; left: string };
}

const reels: ReelItem[] = [
  {
    id: 1,
    title: 'Emerald Green Kundan Heritage Necklace Showcase',
    views: '125K',
    duration: '0:15',
    image: '/images/instagram/reel_1_green_necklace.jpg',
    videoUrl: '/videos/reel_1.mp4',
    productName: 'Green Stone Royal Necklace',
    price: 5499,
    productSlug: 'green-stone-necklace',
    tagPosition: { top: '55%', left: '50%' }
  },
  {
    id: 2,
    title: 'Kundan Jhumka Earrings Handcrafted Elegance',
    views: '98K',
    duration: '0:12',
    image: '/images/instagram/reel_2_earrings_hand.jpg',
    videoUrl: '/videos/reel_2.mp4',
    productName: 'Handcrafted Kundan Jhumkas',
    price: 2499,
    productSlug: 'handcrafted-kundan-jhumkas',
    tagPosition: { top: '45%', left: '48%' }
  },
  {
    id: 3,
    title: 'Traditional Temple Lakshmi Bridal Jewellery Set',
    views: '210K',
    duration: '0:14',
    image: '/images/instagram/reel_3_temple_haram.jpg',
    videoUrl: '/videos/reel_3.mp4',
    productName: 'Traditional Temple Haram',
    price: 6999,
    productSlug: 'traditional-haram',
    tagPosition: { top: '60%', left: '50%' }
  },
  {
    id: 4,
    title: 'Double Strand Pearl & Stone Bracelet on Wrist',
    views: '176K',
    duration: '0:13',
    image: '/images/instagram/reel_4_pearl_bracelet.jpg',
    videoUrl: '/videos/reel_4.mp4',
    productName: 'Beaded Charm Bracelet',
    price: 1499,
    productSlug: 'beaded-charm-collection',
    tagPosition: { top: '50%', left: '52%' }
  },
  {
    id: 5,
    title: 'Royal Multi-Layered Pearl Statement Choker',
    views: '93K',
    duration: '0:15',
    image: '/images/instagram/reel_5_layered_pearl.jpg',
    videoUrl: '/videos/reel_5.mp4',
    productName: 'Pearl Layered Necklace',
    price: 5499,
    productSlug: 'pearl-layered-necklace',
    tagPosition: { top: '52%', left: '50%' }
  },
  {
    id: 6,
    title: 'Pink Meenakari Temple Dangles with Pearls',
    views: '140K',
    duration: '0:12',
    image: '/images/instagram/reel_6_pink_earrings.jpg',
    videoUrl: '/videos/reel_6.mp4',
    productName: 'Pink Meenakari Earrings',
    price: 1899,
    productSlug: 'elegant-earrings',
    tagPosition: { top: '48%', left: '50%' }
  },
];

export const WatchAndShopSection: React.FC = () => {
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [isPlaying, setIsPlaying] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [hoveredTag, setHoveredTag] = useState<number | null>(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  const scrollRef = useRef<HTMLDivElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  // Auto carousel scroll with user pause detection
  useEffect(() => {
    if (!isAutoScrolling) return;

    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: 310, behavior: 'smooth' });
        }
      }
    }, 4200);

    return () => clearInterval(interval);
  }, [isAutoScrolling]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -310 : 310;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const toggleModalPlay = () => {
    if (modalVideoRef.current) {
      if (modalVideoRef.current.paused) {
        modalVideoRef.current.play();
      } else {
        modalVideoRef.current.pause();
      }
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
      {/* Header with Title and Instagram Link */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 sm:mb-8">
        <div className="text-center sm:text-left space-y-1">
          <div className="flex items-center justify-center sm:justify-start space-x-2 text-[#B88E4F]">
            <span className="text-sm">⁘</span>
            <span className="w-6 sm:w-10 h-[1px] bg-[#B88E4F]/60"></span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2B231D] tracking-tight font-normal">
              Shop by Watching
            </h2>
            <span className="w-6 sm:w-10 h-[1px] bg-[#B88E4F]/60"></span>
            <span className="text-sm">⁘</span>
          </div>
          <p className="text-xs sm:text-sm text-[#6D5A47] font-sans">
            Discover our jewellery in action
          </p>
        </div>

        {/* Follow us on Instagram Button */}
        <a
          href="https://www.instagram.com/beadsblissofficial/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 bg-white hover:bg-[#FAF6F0] text-[#2B231D] border border-[#E9DFCF] px-4 py-2 rounded-full text-xs font-sans font-medium transition-all shadow-xs hover:shadow-sm"
        >
          <svg className="w-4 h-4 text-[#E1306C] fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
          <span>Follow us on Instagram</span>
        </a>
      </div>

      {/* Reels Slider Track */}
      <div
        className="relative group"
        onMouseEnter={() => setIsAutoScrolling(false)}
        onMouseLeave={() => setIsAutoScrolling(true)}
      >
        <button
          onClick={() => scroll('left')}
          aria-label="Previous reels"
          className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-[#E9DFCF] items-center justify-center text-[#2D241E] hover:bg-[#FAF6F0] z-20 transition-all hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5 text-[#5C4D3F]" />
        </button>
        <button
          onClick={() => scroll('right')}
          aria-label="Next reels"
          className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-[#E9DFCF] items-center justify-center text-[#2D241E] hover:bg-[#FAF6F0] z-20 transition-all hover:scale-105"
        >
          <ChevronRight className="w-5 h-5 text-[#5C4D3F]" />
        </button>

        <div
          ref={scrollRef}
          className="flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-4"
        >
          {reels.map((reel) => {
            const isCardPlaying = isPlaying === reel.id;

            return (
              <div
                key={reel.id}
                onClick={() => setActiveReel(reel)}
                className="snap-start shrink-0 w-[210px] xs:w-[235px] sm:w-[260px] md:w-[280px] aspect-[9/16] rounded-3xl overflow-hidden relative cursor-pointer group/card shadow-md hover:shadow-xl transition-all duration-300 border border-[#E9DFCF] bg-stone-900"
              >
                {/* Media: Video or Poster Image */}
                {reel.videoUrl ? (
                  <video
                    src={reel.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <Image
                    src={reel.image}
                    alt={reel.title}
                    fill
                    className="object-cover group-hover/card:scale-105 transition-transform duration-500"
                  />
                )}

                {/* Dark Gradient Overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"
                ></div>

                {/* Bottom Badges: Views & Duration */}
                <div
                  className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[10px] font-sans font-medium z-10"
                >
                  <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-full">
                    <Eye className="w-3 h-3" />
                    <span>{reel.views}</span>
                  </div>
                  <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-full">
                    <Clock className="w-3 h-3" />
                    <span>{reel.duration}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Center Shop Now Button */}
      <div className="text-center pt-6">
        <Link
          href="/shop"
          className="inline-flex items-center space-x-2 bg-[#96b4a3] hover:bg-[#82a391] text-white border border-[#82a391] hover:border-[#749683] px-6 py-2.5 rounded-full text-xs sm:text-sm font-sans font-medium tracking-wide transition-all duration-300 shadow-xs hover:shadow-md"
        >
          <ShoppingBag className="w-4 h-4 text-white" />
          <span>Shop Now →</span>
        </Link>
      </div>

      {/* Interactive Reel Viewer Modal with Playback Controls */}
      {activeReel && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm aspect-[9/16] max-h-[85vh] rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/10 flex flex-col justify-between">
            {/* Reel Video with Fallback Poster */}
            {activeReel.videoUrl ? (
              <video
                ref={modalVideoRef}
                src={activeReel.videoUrl}
                poster={activeReel.image}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                onClick={toggleModalPlay}
                className="absolute inset-0 w-full h-full object-cover cursor-pointer"
              />
            ) : (
              <Image
                src={activeReel.image}
                alt={activeReel.title}
                fill
                className="object-cover"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45 pointer-events-none"></div>

            {/* Top Bar inside modal */}
            <div className="relative z-10 p-4 flex items-center justify-between text-white">
              <span className="font-serif text-sm tracking-wide">BeadsBliss Reel</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-1.5 rounded-full bg-black/40 hover:bg-black/60 transition-colors"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setActiveReel(null)}
                  className="p-1.5 rounded-full bg-black/40 hover:bg-black/60 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Actions & Product Drawer inside modal */}
            <div className="relative z-10 p-4 space-y-3">
              <p className="text-white text-xs font-sans line-clamp-2">{activeReel.title}</p>

              <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 flex items-center justify-between text-[#2D241E] shadow-lg">
                <div className="space-y-0.5">
                  <h4 className="font-serif text-xs font-semibold">{activeReel.productName}</h4>
                  <p className="font-sans font-bold text-sm text-[#A57426]">
                    ₹{activeReel.price.toLocaleString('en-IN')}
                  </p>
                </div>
                <Link
                  href={`/product/${activeReel.productSlug}`}
                  onClick={() => setActiveReel(null)}
                  className="bg-[#A57426] hover:bg-[#8F621D] text-white text-xs font-sans px-4 py-2 rounded-full font-medium transition-colors shadow-xs flex items-center space-x-1"
                >
                  <span>Shop This Look</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
