'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, ShoppingBag, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cartService } from '@/services/cartService';
import { wishlistService } from '@/services/wishlistService';

interface NewArrivalProduct {
  id: number;
  name: string;
  slug: string;
  price: number;
  mrp: number;
  image: string;
}

const products: NewArrivalProduct[] = [
  {
    id: 1,
    name: 'Green Stone Necklace',
    slug: 'green-stone-necklace',
    price: 5499,
    mrp: 6999,
    image: '/images/ui-assets/na_green_stone.jpg',
  },
  {
    id: 2,
    name: 'Kundan Choker Set',
    slug: 'kundan-choker-set',
    price: 7999,
    mrp: 10999,
    image: '/images/ui-assets/na_kundan_choker.jpg',
  },
  {
    id: 3,
    name: 'Traditional Temple Necklaces',
    slug: 'traditional-haram',
    price: 6499,
    mrp: 8999,
    image: '/images/ui-assets/na_traditional_haram.jpg',
  },
  {
    id: 4,
    name: 'Pearl Layered Necklace',
    slug: 'pearl-layered-necklace',
    price: 5499,
    mrp: 6999,
    image: '/images/ui-assets/na_pearl_layered.jpg',
  },
  {
    id: 5,
    name: 'Elegant Earrings',
    slug: 'elegant-earrings',
    price: 1899,
    mrp: 2499,
    image: '/images/ui-assets/na_elegant_earrings.jpg',
  },
];

export const NewArrivalsSection: React.FC = () => {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [wishlistItems, setWishlistItems] = useState<Set<number>>(new Set());

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const offset = direction === 'left' ? -280 : 280;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const handleBuyNow = async (e: React.MouseEvent, item: NewArrivalProduct) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await cartService.addItem(item.id, 1);
    } catch {
      // Continue to checkout
    }
    window.dispatchEvent(new Event('beadsbliss-cart-updated'));
    router.push('/checkout');
  };

  const handleAddToCart = async (e: React.MouseEvent, item: NewArrivalProduct) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await cartService.addItem(item.id, 1);
    } catch {
      // Continue
    }
    window.dispatchEvent(new Event('beadsbliss-cart-updated'));
    setToastMessage(`Added ${item.name} to bag! 🛍️`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleWishlist = (e: React.MouseEvent, item: NewArrivalProduct) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlistItems((prev) => {
      const next = new Set(prev);
      if (next.has(item.id)) {
        next.delete(item.id);
        setToastMessage(`Removed ${item.name} from wishlist`);
      } else {
        next.add(item.id);
        setToastMessage(`Added ${item.name} to wishlist! ❤️`);
      }
      return next;
    });
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-2 sm:pt-3 pb-8 sm:pb-10 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-8 right-4 sm:right-8 z-50 bg-[#1E2721] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-2.5 text-xs font-medium border border-[#D4AF37]/50 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Title */}
      <div className="text-center space-y-1.5 mb-5 sm:mb-7">
        <div className="flex items-center justify-center space-x-3 text-[#B88E4F]">
          <span className="text-sm">⁘</span>
          <span className="w-8 sm:w-12 h-[1px] bg-[#B88E4F]/60"></span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2B231D] tracking-tight font-normal">
            New Arrivals
          </h2>
          <span className="w-8 sm:w-12 h-[1px] bg-[#B88E4F]/60"></span>
          <span className="text-sm">⁘</span>
        </div>
        <p className="text-xs sm:text-sm text-[#6D5A47] font-sans">
          Fresh styles, just for you
        </p>
      </div>

      {/* Product Cards Carousel Full Width */}
      <div className="relative group w-full">
        {/* Navigation Arrows */}
        <button
          onClick={() => scroll('left')}
          aria-label="Previous products"
          className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-[#E9DFCF] items-center justify-center text-[#2D241E] hover:bg-[#FAF6F0] z-20 transition-all hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5 text-[#5C4D3F]" />
        </button>
        <button
          onClick={() => scroll('right')}
          aria-label="Next products"
          className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md border border-[#E9DFCF] items-center justify-center text-[#2D241E] hover:bg-[#FAF6F0] z-20 transition-all hover:scale-105"
        >
          <ChevronRight className="w-5 h-5 text-[#5C4D3F]" />
        </button>

        {/* Cards Track */}
        <div
          ref={scrollRef}
          className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-3"
        >
          {products.map((item) => {
            const discountPercent =
              item.mrp > item.price
                ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
                : 0;
            const isWishlisted = wishlistItems.has(item.id);

            return (
              <div
                key={item.id}
                className="snap-start shrink-0 w-[215px] xs:w-[230px] sm:w-[245px] md:w-[260px] bg-[#FAF7F0] border border-[#EBE1D3] rounded-2xl p-3 sm:p-3.5 flex flex-col justify-between hover:shadow-lg hover:border-[#D8C7B0] transition-all duration-300 group/card relative"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-white mb-2.5">
                    <Link href={`/product/${item.slug}`} className="block w-full h-full relative">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover/card:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    {/* Wishlist Heart Button (Top-Left) */}
                    <button
                      onClick={(e) => handleToggleWishlist(e, item)}
                      aria-label="Add to wishlist"
                      className="absolute top-2.5 left-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white text-[#2D241E] flex items-center justify-center shadow-xs transition-transform hover:scale-110 z-10"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'text-[#5C4D3F]'
                          }`}
                      />
                    </button>

                    {/* Discount Badge (Top-Right) */}
                    {discountPercent > 0 && (
                      <div className="absolute top-2.5 right-2.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-[#F4E6D2] border border-[#E7D3BA] text-[#5C3A16] text-[10px] sm:text-[11px] font-sans font-bold tracking-wider z-10 shadow-2xs">
                        {discountPercent}% OFF
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <Link href={`/product/${item.slug}`}>
                    <h3 className="font-serif text-sm sm:text-base text-[#2B231D] font-medium line-clamp-1 hover:text-[#A57426] transition-colors mt-1 mb-1">
                      {item.name}
                    </h3>
                  </Link>
                </div>

                {/* Divider Line & Price + Actions Row */}
                <div className="pt-2.5 border-t border-[#EFE7DC] mt-2 flex items-center justify-between gap-1.5">
                  {/* Prices */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:space-x-1.5 leading-tight">
                    <span className="font-sans font-bold text-xs sm:text-sm md:text-base text-[#1C201D]">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                    <span className="font-sans text-[10px] sm:text-xs text-[#8C7A6B] line-through">
                      ₹{item.mrp.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Action Buttons: BUY NOW + Cart Button */}
                  <div className="flex items-center space-x-1.5 shrink-0">
                    <button
                      onClick={(e) => handleBuyNow(e, item)}
                      className="px-2.5 sm:px-3 py-1.5 bg-[#7F0423] hover:bg-[#68031C] text-white text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider rounded-lg shadow-2xs hover:shadow-xs transition-all active:scale-95 whitespace-nowrap"
                    >
                      BUY NOW
                    </button>

                    <button
                      onClick={(e) => handleAddToCart(e, item)}
                      aria-label="Add to cart"
                      title="Add to Cart"
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F3ECE2] hover:bg-[#A57426] text-[#2B231D] hover:text-white flex items-center justify-center transition-colors border border-[#E5D7C3] shrink-0 active:scale-95 shadow-2xs"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
