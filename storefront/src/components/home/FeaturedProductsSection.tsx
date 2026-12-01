'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, CheckCircle2 } from 'lucide-react';
import { productService } from '@/services/productService';
import { cartService } from '@/services/cartService';
import { wishlistService } from '@/services/wishlistService';
import { Product } from '@/types';

interface FeaturedItem {
  id: number;
  name: string;
  slug: string;
  price: number;
  mrp?: number;
  image: string;
  isFirstDecorated?: boolean;
}

const fallbackFeaturedItems: FeaturedItem[] = [
  {
    id: 6,
    name: 'Rose Quartz Bracelet',
    slug: 'rose-quartz-bracelet',
    price: 1499,
    mrp: 1999,
    image: '/images/featured/rose_quartz_bracelet.jpg',
    isFirstDecorated: true,
  },
  {
    id: 7,
    name: 'Gemstone Tree',
    slug: 'gemstone-tree',
    price: 2999,
    mrp: 3999,
    image: '/images/featured/gemstone_tree.jpg',
  },
  {
    id: 8,
    name: 'Amethyst Cluster',
    slug: 'amethyst-cluster',
    price: 3499,
    mrp: 4499,
    image: '/images/featured/amethyst_cluster.jpg',
  },
  {
    id: 9,
    name: 'Jade Buddha Statue',
    slug: 'jade-buddha-statue',
    price: 4499,
    mrp: 5999,
    image: '/images/featured/jade_buddha.jpg',
  },
];

export const FeaturedProductsSection: React.FC = () => {
  const router = useRouter();
  const [items, setItems] = useState<FeaturedItem[]>(fallbackFeaturedItems);
  const [wishlistIds, setWishlistIds] = useState<Set<number>>(new Set());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    productService
      .getProducts({ is_featured: true })
      .then((res) => {
        if (res.success && res.data && res.data.length > 0) {
          const mapped: FeaturedItem[] = res.data.slice(0, 4).map((p: Product, idx: number) => {
            const firstVariant = p.variants && p.variants.length > 0 ? p.variants[0] : null;
            const price = firstVariant?.price ? Number(firstVariant.price) : 1499;
            const mrp = firstVariant?.mrp ? Number(firstVariant.mrp) : price + 500;
            const primaryImg = p.images?.find((img) => img.is_primary)?.image_url || p.images?.[0]?.image_url;

            // Reliable local high-res image matching
            const matchedFallback = fallbackFeaturedItems.find((fb) =>
              p.name.toLowerCase().includes(fb.name.toLowerCase().split(' ')[0]) ||
              fb.name.toLowerCase().includes(p.name.toLowerCase().split(' ')[0])
            );
            let imgUrl = matchedFallback?.image || primaryImg || fallbackFeaturedItems[idx % fallbackFeaturedItems.length].image;
            if (imgUrl.includes('_ref.png') && matchedFallback) {
              imgUrl = matchedFallback.image;
            }

            return {
              id: p.id,
              name: p.name,
              slug: p.slug,
              price,
              mrp,
              image: imgUrl,
              isFirstDecorated: idx === 0,
            };
          });

          // If we got fewer than 4 from API, pad with fallbacks
          if (mapped.length < 4) {
            const remaining = fallbackFeaturedItems.slice(mapped.length);
            setItems([...mapped, ...remaining]);
          } else {
            setItems(mapped);
          }
        }
      })
      .catch(() => {
        // Keep fallback on error
      });
  }, []);

  const handleBuyNow = async (e: React.MouseEvent, item: FeaturedItem) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await cartService.addItem(item.id, 1);
    } catch {
      // Continue
    }
    window.dispatchEvent(new Event('beadsbliss-cart-updated'));
    router.push('/checkout');
  };

  const handleToggleWishlist = (e: React.MouseEvent, item: FeaturedItem) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const mockProduct = {
        id: item.id,
        name: item.name,
        slug: item.slug,
        price: item.price,
        compare_price: item.mrp,
        featured_image: item.image,
      } as any;
      const { isWishlisted } = wishlistService.toggleWishlist(mockProduct);
      setWishlistIds((prev) => {
        const next = new Set(prev);
        if (isWishlisted) next.add(item.id);
        else next.delete(item.id);
        return next;
      });
      setToastMessage(isWishlisted ? `Added ${item.name} to wishlist! ❤️` : `Removed ${item.name} from wishlist`);
    } catch {
      // ignore
    }
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pb-6 sm:pb-8 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-8 right-4 sm:right-8 z-50 bg-[#1E2721] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-2.5 text-xs font-medium border border-[#D4AF37]/50 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header: Centered "Featured Products" with lateral divider lines & View All link */}
      <div className="relative flex items-center justify-center mb-5 sm:mb-7">
        <div className="flex items-center space-x-3 sm:space-x-5 text-[#B88E4F]">
          <span className="w-10 sm:w-20 md:w-28 h-[1px] bg-[#B88E4F]/50"></span>
          <h2 className="cardo-regular text-2xl sm:text-3xl text-[#2B231D] tracking-tight font-normal text-center">
            Featured Products
          </h2>
          <span className="w-10 sm:w-20 md:w-28 h-[1px] bg-[#B88E4F]/50"></span>
        </div>

        {/* View All Top-Right Link */}
        <Link
          href="/shop"
          className="absolute right-0 top-1/2 -translate-y-1/2 inline-flex items-center space-x-1 text-xs sm:text-sm font-sans text-[#8C6B37] hover:text-[#521721] transition-colors"
        >
          <span>View All</span>
          <span>→</span>
        </Link>
      </div>

      {/* 4 Cards Grid Matching Reference Design Exactly */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
        {items.map((item) => {
          const isWishlisted = wishlistIds.has(item.id);

          return (
            <Link
              key={item.id}
              href={`/products/${item.slug}`}
              className="group block bg-[#FAF7F1] border border-[#EBE1D3] rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 relative"
            >
              {/* Product Image Frame */}
              <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F5EDE1] mb-2.5 sm:mb-3 shadow-2xs">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 320px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                {/* Top-Right Floating Heart Wishlist Button */}
                <button
                  type="button"
                  onClick={(e) => handleToggleWishlist(e, item)}
                  aria-label="Save to wishlist"
                  className="absolute top-2 right-2 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-white backdrop-blur-xs flex items-center justify-center text-[#4A3B32] hover:text-[#7F0423] transition-all shadow-xs"
                >
                  <Heart
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${isWishlisted ? 'fill-[#7F0423] text-[#7F0423]' : 'text-[#4A3B32]'
                      }`}
                  />
                </button>
              </div>

              {/* Title & Price Info */}
              <div className="text-center space-y-1 px-1">
                <h3 className="cardo-regular text-sm sm:text-base font-normal text-[#2B231D] group-hover:text-[#A57426] transition-colors leading-tight line-clamp-1">
                  {item.name}
                </h3>

                {/* Price Display */}
                <div className="flex items-center justify-center space-x-1.5 text-[#2B231D] text-xs sm:text-sm font-semibold pb-1.5 pt-0.5">
                  {item.isFirstDecorated && (
                    <span className="text-[#B88E4F] text-xs font-normal select-none">౨</span>
                  )}
                  <span>₹{item.price.toLocaleString('en-IN')}</span>
                  {item.isFirstDecorated && (
                    <span className="text-[#B88E4F] text-xs font-normal select-none">୧</span>
                  )}
                </div>

                {/* Maroon "Buy Now →" Capsule Pill Button */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={(e) => handleBuyNow(e, item)}
                    className="w-full inline-flex items-center justify-center space-x-1.5 py-1.5 sm:py-2 px-4 sm:px-6 rounded-full bg-[#521721] hover:bg-[#681E2A] text-white text-xs sm:text-[13px] font-medium shadow-xs hover:shadow-md transition-all active:scale-95"
                  >
                    <span>Buy Now</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
