'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Eye,
  Clock,
  ShoppingBag,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Volume2,
  VolumeX,
  Heart,
  Share2,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Play
} from 'lucide-react';
import { wishlistService } from '@/services/wishlistService';
import type { Product } from '@/types';

interface ReelItem {
  id: number;
  title: string;
  views: string;
  duration: string;
  image: string;
  videoUrl: string;
  productName: string;
  price: number;
  productSlug: string;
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
  },
];

function toWishlistProduct(reel: ReelItem): Product {
  return {
    id: 9000 + reel.id,
    category_id: 1,
    name: reel.productName,
    slug: reel.productSlug,
    sku: `REEL-${reel.id}`,
    description: reel.title,
    short_description: reel.title,
    brand: 'BeadsBliss',
    gender: 'WOMEN',
    status: 'ACTIVE',
    price: reel.price,
    is_featured: true,
    is_new: false,
    is_best_seller: false,
    images: [{ id: reel.id, product_id: 9000 + reel.id, image_url: reel.image, is_primary: true, sort_order: 0 }],
  };
}

export const WatchAndShopSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentVisibleIndex, setCurrentVisibleIndex] = useState<number>(0);
  const [isMuted, setIsMuted] = useState(true);
  const [pausedMap, setPausedMap] = useState<Record<number, boolean>>({});
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [wishlistedIds, setWishlistedIds] = useState<number[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2400);
  }, []);

  // Sync wishlist state on mount and updates
  useEffect(() => {
    const syncWishlist = () => {
      const items = wishlistService.getWishlist();
      setWishlistedIds(items.map((p) => p.id));
    };
    syncWishlist();
    window.addEventListener('beadsbliss-wishlist-updated', syncWishlist);
    return () => {
      window.removeEventListener('beadsbliss-wishlist-updated', syncWishlist);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Auto horizontal carousel scroll with user pause detection
  useEffect(() => {
    if (!isAutoScrolling || activeIndex !== null) return;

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
  }, [isAutoScrolling, activeIndex]);

  // Lock body scroll & jump vertical feed to selected reel when modal opens
  useEffect(() => {
    if (activeIndex === null) {
      document.body.style.overflow = '';
      setPausedMap({});
      return;
    }

    document.body.style.overflow = 'hidden';
    setCurrentVisibleIndex(activeIndex);

    requestAnimationFrame(() => {
      if (feedRef.current) {
        const height = feedRef.current.clientHeight;
        feedRef.current.scrollTo({ top: activeIndex * height, behavior: 'instant' as ScrollBehavior });
      }
    });

    return () => {
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  // Play only the currently visible reel in the vertical viewer
  useEffect(() => {
    if (activeIndex === null) return;
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === currentVisibleIndex && !pausedMap[reels[idx].id]) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeIndex, currentVisibleIndex, pausedMap]);

  // Keyboard navigation in viewer
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        scrollToReelIndex(Math.min(reels.length - 1, currentVisibleIndex + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        scrollToReelIndex(Math.max(0, currentVisibleIndex - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, currentVisibleIndex]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -310 : 310;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const scrollToReelIndex = (idx: number) => {
    if (!feedRef.current) return;
    const height = feedRef.current.clientHeight;
    feedRef.current.scrollTo({ top: idx * height, behavior: 'smooth' });
  };

  const handleFeedScroll = () => {
    if (!feedRef.current) return;
    const { scrollTop, clientHeight } = feedRef.current;
    if (clientHeight > 0) {
      const idx = Math.round(scrollTop / clientHeight);
      if (idx !== currentVisibleIndex && idx >= 0 && idx < reels.length) {
        setCurrentVisibleIndex(idx);
      }
    }
  };

  const toggleVideoPlay = (reelId: number, idx: number) => {
    const vid = videoRefs.current[idx];
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPausedMap((prev) => ({ ...prev, [reelId]: false }));
    } else {
      vid.pause();
      setPausedMap((prev) => ({ ...prev, [reelId]: true }));
    }
  };

  const handleWishlist = (e: React.MouseEvent, reel: ReelItem) => {
    e.stopPropagation();
    const { isWishlisted } = wishlistService.toggleWishlist(toWishlistProduct(reel));
    showToast(isWishlisted ? `Saved ${reel.productName} to Wishlist` : `Removed from Wishlist`);
  };

  const handleShare = async (e: React.MouseEvent, reel: ReelItem) => {
    e.stopPropagation();
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/product/${reel.productSlug}`
        : `/product/${reel.productSlug}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${reel.productName} | BeadsBliss`,
          text: reel.title,
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Product link copied to clipboard!');
      }
    } catch {
      // User cancelled share sheet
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
              Watch &amp; Shop
            </h2>
            <span className="w-6 sm:w-10 h-[1px] bg-[#B88E4F]/60"></span>
            <span className="text-sm">⁘</span>
          </div>
          <p className="text-xs sm:text-sm text-[#6D5A47] font-sans">
            Tap any reel to explore full-screen, save to wishlist, share &amp; shop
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

      {/* Reels Slider Track (Autoplay Videos) */}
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
          {reels.map((reel, index) => {
            const isWishlisted = wishlistedIds.includes(9000 + reel.id);

            return (
              <div
                key={reel.id}
                onClick={() => setActiveIndex(index)}
                className="snap-start shrink-0 w-[210px] xs:w-[235px] sm:w-[260px] md:w-[280px] aspect-[9/16] rounded-3xl overflow-hidden relative cursor-pointer group/card shadow-md hover:shadow-xl transition-all duration-300 border border-[#E9DFCF] bg-stone-900"
              >
                <video
                  src={reel.videoUrl}
                  poster={reel.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/25 pointer-events-none" />

                {/* Top Card Quick Actions: Views + Wishlist */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white text-[10px] font-sans font-medium z-10">
                  <div className="flex items-center space-x-1 bg-black/45 backdrop-blur-xs px-2.5 py-1 rounded-full">
                    <Eye className="w-3 h-3" />
                    <span>{reel.views}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <button
                      type="button"
                      onClick={(e) => handleWishlist(e, reel)}
                      aria-label="Save to Wishlist"
                      className="p-1.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-xs transition-colors"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-white'
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleShare(e, reel)}
                      aria-label="Share Reel"
                      className="p-1.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-xs transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>
                </div>

                {/* Bottom Product Preview & Duration */}
                <div className="absolute bottom-3 left-3 right-3 z-10 space-y-2">
                  <div className="flex items-center justify-between text-white/90 text-[10px] font-sans">
                    <span className="truncate font-medium pr-2">{reel.productName}</span>
                    <span className="flex items-center space-x-1 bg-black/45 backdrop-blur-xs px-2 py-0.5 rounded-full shrink-0">
                      <Clock className="w-2.5 h-2.5" />
                      <span>{reel.duration}</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-white/95 backdrop-blur-md rounded-xl px-2.5 py-1.5 text-[#2D241E]">
                    <span className="font-sans font-bold text-xs text-[#A57426]">
                      ₹{reel.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] font-sans font-semibold text-[#2D241E] uppercase tracking-wider">
                      Watch &amp; Buy →
                    </span>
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

      {/* Full-Screen Mobile (with Bottom Nav visible) / Centered Desktop Vertical Scrollable Reels Viewer */}
      {activeIndex !== null && (
        <div
          className="fixed inset-x-0 top-0 bottom-[calc(54px+env(safe-area-inset-bottom))] sm:inset-0 z-30 sm:z-50 bg-black/95 sm:bg-black/85 sm:backdrop-blur-md flex items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Watch and Shop Reels"
        >
          {/* Toast Notification */}
          {toastMessage && (
            <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[60] flex items-center space-x-2 bg-[#2D241E] text-white text-xs font-sans px-4 py-2 rounded-full shadow-xl border border-white/15">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#96b4a3]" />
              <span>{toastMessage}</span>
            </div>
          )}

          {/* Desktop Up/Down Navigation Controls */}
          <div className="hidden sm:flex flex-col gap-3 mr-4 z-20">
            <button
              type="button"
              onClick={() => scrollToReelIndex(Math.max(0, currentVisibleIndex - 1))}
              disabled={currentVisibleIndex === 0}
              aria-label="Previous reel"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 disabled:opacity-30 text-white flex items-center justify-center backdrop-blur-md transition-all"
            >
              <ChevronUp className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToReelIndex(Math.min(reels.length - 1, currentVisibleIndex + 1))}
              disabled={currentVisibleIndex === reels.length - 1}
              aria-label="Next reel"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 disabled:opacity-30 text-white flex items-center justify-center backdrop-blur-md transition-all"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          {/* Vertical Snap-Scroll Feed Container: Full-Screen on Mobile, 9:16 Card on Desktop */}
          <div
            ref={feedRef}
            onScroll={handleFeedScroll}
            className="relative w-full h-full sm:w-[400px] sm:h-[88vh] sm:max-h-[820px] sm:rounded-3xl overflow-y-scroll snap-y snap-mandatory no-scrollbar bg-transparent sm:border sm:border-white/15 shadow-2xl"
          >
            {reels.map((reel, idx) => {
              const isWishlisted = wishlistedIds.includes(9000 + reel.id);
              const isPaused = !!pausedMap[reel.id];

              return (
                <div
                  key={reel.id}
                  className="relative w-full h-full sm:h-[88vh] sm:max-h-[820px] snap-start snap-always shrink-0 overflow-hidden bg-transparent flex flex-col justify-between"
                >
                  {/* Video */}
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={reel.videoUrl}
                    poster={reel.image}
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    onClick={() => toggleVideoPlay(reel.id, idx)}
                    className="absolute inset-0 w-full h-full min-w-full min-h-full object-cover cursor-pointer"
                  />

                  {/* Subtle Top Gradient Only (Transparent Bottom) */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-transparent pointer-events-none" />

                  {/* Paused Indicator */}
                  {isPaused && (
                    <button
                      type="button"
                      onClick={() => toggleVideoPlay(reel.id, idx)}
                      aria-label="Play video"
                      className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/50 backdrop-blur-xs text-white flex items-center justify-center z-10"
                    >
                      <Play className="w-7 h-7 fill-white ml-0.5" />
                    </button>
                  )}

                  {/* Top Bar: Brand + Counter + Mute + Close */}
                  <div className="relative z-20 flex items-center justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))] text-white">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-serif font-medium tracking-wider uppercase bg-black/45 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                        BeadsBliss Reels
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => setIsMuted(!isMuted)}
                        className="p-2 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md transition-colors"
                        aria-label={isMuted ? 'Unmute' : 'Mute'}
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(null)}
                        className="p-2 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md transition-colors"
                        aria-label="Close reels viewer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right Vertical Action Rail: Wishlist, Share, Store Location */}
                  <div className="absolute right-3 bottom-36 z-20 flex flex-col items-center space-y-4">
                    <button
                      type="button"
                      onClick={(e) => handleWishlist(e, reel)}
                      aria-label="Add to Wishlist"
                      className="flex flex-col items-center space-y-1 text-white group"
                    >
                      <span className="w-11 h-11 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center transition-transform active:scale-95">
                        <Heart
                          className={`w-5 h-5 ${
                            isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-white'
                          }`}
                        />
                      </span>
                      <span className="text-[10px] font-sans font-medium drop-shadow">
                        {isWishlisted ? 'Saved' : 'Wishlist'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleShare(e, reel)}
                      aria-label="Share"
                      className="flex flex-col items-center space-y-1 text-white group"
                    >
                      <span className="w-11 h-11 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center transition-transform active:scale-95">
                        <Share2 className="w-5 h-5 text-white" />
                      </span>
                      <span className="text-[10px] font-sans font-medium drop-shadow">Share</span>
                    </button>

                    <Link
                      href="/contact"
                      onClick={() => setActiveIndex(null)}
                      aria-label="Visit Store Location"
                      className="flex flex-col items-center space-y-1 text-white group"
                    >
                      <span className="w-11 h-11 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center transition-transform active:scale-95">
                        <MapPin className="w-5 h-5 text-[#E8C58E]" />
                      </span>
                      <span className="text-[10px] font-sans font-medium drop-shadow">Store</span>
                    </Link>
                  </div>

                  {/* Bottom Row: Video Title / Description + Instagram-Colored Buy Now Button */}
                  <div className="relative z-20 px-4 pt-5 pb-12 sm:pb-10 bg-transparent">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <p className="text-white text-sm sm:text-base font-sans font-medium line-clamp-2 drop-shadow">
                          {reel.title}
                        </p>
                        <p className="text-[11px] text-white/75 font-sans sm:hidden">
                          Swipe up or down to explore more reels
                        </p>
                      </div>

                      <Link
                        href={`/product/${reel.productSlug}`}
                        onClick={() => setActiveIndex(null)}
                        className="shrink-0 bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-95 text-white text-xs sm:text-sm font-sans px-5 py-3 rounded-full font-semibold transition-all shadow-lg flex items-center space-x-1.5"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Buy Now</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
