'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, ExternalLink } from 'lucide-react';

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?q=Beadsbliss&oq=bead&gs_lcrp=EgZjaHJvbWUqCAgBEEUYJxg7MgYIABBFGDwyCAgBEEUYJxg7MgYIAhBFGDkyBggDEEUYOzIICAQQRRgnGDsyBggFEEUYPTIGCAYQRRg8MgYIBxBFGDzSAQgyMTQ0ajBqN6gCALACAA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3bae156bfd3a5c35:0x6a802a66a0649d5c,1,,,,';

interface ReviewItem {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  quote: string;
  verified: boolean;
  productBought: {
    name: string;
    image: string;
    slug: string;
  };
}

const reviews: ReviewItem[] = [
  {
    id: 1,
    name: 'Priya S.',
    avatar: '/images/avatars/avatar_priya.jpg',
    rating: 5,
    quote: 'Absolutely in love with the quality and design. Elegant, lightweight, and timeless!',
    verified: true,
    productBought: {
      name: 'Elegant Pearl Sets',
      image: '/images/products/col_pearl_set.jpg',
      slug: 'elegant-pearl-set'
    }
  },
  {
    id: 2,
    name: 'Anusha R.',
    avatar: '/images/avatars/avatar_anusha.jpg',
    rating: 5,
    quote: 'A beautiful collection and superb customer service. Highly recommended for weddings!',
    verified: true,
    productBought: {
      name: 'Traditional Haaram',
      image: '/images/products/na_traditional_haram.jpg',
      slug: 'traditional-haram'
    }
  },
  {
    id: 3,
    name: 'Meghana K.',
    avatar: '/images/avatars/avatar_meghana.jpg',
    rating: 5,
    quote: 'Truly lives up to the name – BeadsBliss! The gold polish and pearls are flawless. 💛',
    verified: true,
    productBought: {
      name: 'Temple Necklaces',
      image: '/images/products/col_temple_necklace.jpg',
      slug: 'traditional-temple-necklaces'
    }
  },
  {
    id: 4,
    name: 'Riya M.',
    avatar: '/images/avatars/avatar_riya.jpg',
    rating: 5,
    quote: 'The jewellery is stunning and the velvet gift packaging is so royal and premium!',
    verified: true,
    productBought: {
      name: 'Kundan Choker Set',
      image: '/images/products/na_kundan_choker.jpg',
      slug: 'kundan-choker-set'
    }
  },
  {
    id: 5,
    name: 'Sneha T.',
    avatar: '/images/avatars/avatar_sneha.jpg',
    rating: 5,
    quote: 'My go-to boutique in Jayanagar for authentic traditional jewellery. Super quick delivery!',
    verified: true,
    productBought: {
      name: 'Classic Earrings',
      image: '/images/products/col_classic_earrings.jpg',
      slug: 'classic-earrings'
    }
  },
];

export const CustomerReviewsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  // Filter out any negative reviews; show only top positive reviews (rating >= 4)
  const positiveReviews = reviews.filter((r) => r.rating >= 4);
  // Duplicate reviews to create seamless infinite auto-scrolling
  const displayReviews = [...positiveReviews, ...positiveReviews];

  // Continuous Auto-Scroll Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        // If near end, loop back smoothly
        if (scrollLeft + clientWidth >= scrollWidth - 15) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          setActiveDot(0);
        } else {
          // Scroll forward by one card (290px + 16px gap = 306px)
          scrollRef.current.scrollBy({ left: 306, behavior: 'smooth' });
          setActiveDot((prev) => (prev + 1) % positiveReviews.length);
        }
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [positiveReviews.length]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -306 : 306;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
      setActiveDot((prev) => (direction === 'left' ? (prev === 0 ? positiveReviews.length - 1 : prev - 1) : (prev + 1) % positiveReviews.length));
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
      {/* Header with Title and Google Review Badge */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 sm:mb-8">
        <div className="text-center sm:text-left space-y-1">
          <div className="flex items-center justify-center sm:justify-start space-x-2 text-[#B88E4F]">
            <span className="text-sm">⁘</span>
            <span className="w-6 sm:w-10 h-[1px] bg-[#B88E4F]/60"></span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2B231D] tracking-tight font-normal">
              What Our Customers Say
            </h2>
            <span className="w-6 sm:w-10 h-[1px] bg-[#B88E4F]/60"></span>
            <span className="text-sm">⁘</span>
          </div>
          <p className="text-xs sm:text-sm text-[#6D5A47] font-sans">
            Real stories. Real happiness.
          </p>
        </div>

        {/* Google Reviews Badge - Direct Official Google Place Reviews Link */}
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="View official BeadsBliss Google Reviews"
          className="group bg-white hover:bg-[#FAF6F0] border border-[#E9DFCF] hover:border-[#A57426]/70 rounded-2xl px-4 py-2.5 flex items-center space-x-3 shadow-xs hover:shadow-md transition-all cursor-pointer"
        >
          {/* Google G logo */}
          <div className="w-7 h-7 flex items-center justify-center rounded-full bg-[#FAF6F0] group-hover:scale-105 transition-transform">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-serif font-bold text-base text-[#2D241E]">4.8/5</span>
              <div className="flex items-center text-[#F59E0B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-[10px] text-stone-500 font-sans group-hover:text-[#A57426] transition-colors flex items-center space-x-1">
              <span>from 3,500+ verified reviews</span>
              <ExternalLink className="w-2.5 h-2.5 ml-0.5 text-[#A57426] inline" />
            </p>
          </div>
        </a>
      </div>

      {/* Review Cards Slider Track with Continuous Auto-Scroll */}
      <div className="relative group">
        <button
          onClick={() => scroll('left')}
          aria-label="Previous reviews"
          className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-[#E9DFCF] items-center justify-center text-[#2D241E] hover:bg-[#FAF6F0] z-20 transition-all hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5 text-[#5C4D3F]" />
        </button>
        <button
          onClick={() => scroll('right')}
          aria-label="Next reviews"
          className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-[#E9DFCF] items-center justify-center text-[#2D241E] hover:bg-[#FAF6F0] z-20 transition-all hover:scale-105"
        >
          <ChevronRight className="w-5 h-5 text-[#5C4D3F]" />
        </button>

        <div
          ref={scrollRef}
          className="flex items-stretch gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-4"
        >
          {displayReviews.map((r, idx) => (
            <div
              key={`${r.id}-${idx}`}
              className="snap-start shrink-0 w-[260px] sm:w-[290px] bg-white rounded-2xl p-5 border border-[#E8DFD3] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Author row with Avatar, Google mini icon & verified badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#D9C4A6] shadow-2xs shrink-0 bg-[#FAF6F0]">
                      <Image
                        src={r.avatar}
                        alt={r.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h4 className="font-serif text-sm font-semibold text-[#2D241E] leading-tight">
                          {r.name}
                        </h4>
                        {/* Google G mini emblem */}
                        <div className="w-3.5 h-3.5 rounded-full bg-[#FAF6F0] flex items-center justify-center shrink-0">
                          <svg className="w-2.5 h-2.5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                          </svg>
                        </div>
                      </div>
                      {r.verified && (
                        <div className="flex items-center space-x-1 text-[9px] text-[#2A362B] font-sans font-medium mt-0.5">
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                          <span>Verified Buyer</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center text-[#F59E0B]">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-xs text-[#5C4D3F] leading-relaxed font-sans line-clamp-3">
                  "{r.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center space-x-1.5 pt-4">
          {[0, 1, 2, 3].map((dot) => (
            <button
              key={dot}
              onClick={() => {
                setActiveDot(dot);
                if (scrollRef.current) {
                  scrollRef.current.scrollTo({ left: dot * 280, behavior: 'smooth' });
                }
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeDot === dot ? 'w-6 bg-[#A57426]' : 'w-1.5 bg-[#D9C4A6]/60'
              }`}
              aria-label={`Go to slide ${dot + 1}`}
            />
          ))}
        </div>

        {/* Direct Link to Google Reviews */}
        <div className="flex items-center justify-center pt-3">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 text-xs text-[#6D5A47] hover:text-[#A57426] font-medium transition-colors group"
          >
            <span>Read all 3,500+ verified customer reviews on Google</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#A57426] group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};
