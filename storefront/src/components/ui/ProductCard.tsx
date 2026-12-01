'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, Star } from 'lucide-react';
import { Product } from '@/types';
import { wishlistService } from '@/services/wishlistService';
import { cartService } from '@/services/cartService';
import { analytics } from '@/lib/analytics';
import { AddToCartButton } from '@/components/ui/AddToCartButton';
import { useLanguage } from '@/context/LanguageContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product: rawProduct }) => {
  const router = useRouter();
  const { tProduct, tCategory, getLocalizedPath } = useLanguage();
  const product = tProduct(rawProduct);

  const [isWishlisted, setIsWishlisted] = useState(() =>
    wishlistService.isInWishlist(product.id)
  );

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const result = wishlistService.toggleWishlist(product);
    setIsWishlisted(result.isWishlisted);
    if (result.isWishlisted) {
      analytics.track('WISHLIST_ADD', { product_id: product.id, product_name: product.name });
    }
  };

  // Find lowest price & highest mrp among variants
  const variants = product.variants || [];
  const firstVariant = variants[0];
  const primaryPrice = product.price || (variants.length > 0 ? Math.min(...variants.map((v) => v.price)) : 1499);
  const primaryMrp = product.mrp || (variants.length > 0 ? Math.max(...variants.map((v) => v.mrp)) : 1999);
  const discountPercent = primaryMrp > primaryPrice ? Math.round(((primaryMrp - primaryPrice) / primaryMrp) * 100) : 0;

  const handleBuyNow = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await cartService.addItem(firstVariant?.id || product.id, 1);
    } catch {
      // Continue
    }
    window.dispatchEvent(new Event('beadsbliss-cart-updated'));
    router.push(getLocalizedPath('/checkout'));
  };

  return (
    <div className="group relative bg-[#FAF7F0] border border-[#EBE1D3] rounded-2xl overflow-hidden hover:shadow-lg hover:border-[#D8C7B0] transition-all duration-300 flex flex-col justify-between p-3 sm:p-3.5">
      {/* Product Image Box */}
      <Link href={getLocalizedPath(`/product/${product.slug}`)} className="block relative aspect-3/4 rounded-xl overflow-hidden bg-white mb-2.5">
        <div className="w-full h-full flex items-center justify-center bg-white text-neutral-400 font-bold text-xs relative overflow-hidden">
          {product.images && product.images.length > 0 ? (
            <>
              <img
                src={product.images[0].image_url}
                alt={`${product.name} - ${product.category?.name || 'Jewellery'} by ${product.brand || 'BEADSBLISS'}`}
                className={`w-full h-full object-cover transition-all duration-700 ${product.images.length > 1 ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
                  }`}
              />
              {product.images.length > 1 && (
                <img
                  src={product.images[1].image_url}
                  alt={`${product.name} - Alternate View`}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
              )}
            </>
          ) : (
            <span className="uppercase tracking-widest text-[11px] text-neutral-400 font-mono">{product.brand || 'BEADSBLISS'}</span>
          )}
        </div>

        {/* Badges */}
        <div className="absolute top-2.5 right-2.5 flex flex-col space-y-1 z-10">
          {discountPercent > 0 && (
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-[#F4E6D2] border border-[#E7D3BA] text-[#5C3A16] text-[10px] sm:text-[11px] font-sans font-bold tracking-wider shadow-2xs">
              {discountPercent}% OFF
            </span>
          )}
          {product.is_new && !discountPercent && (
            <span className="px-2 py-0.5 bg-black text-white text-[10px] font-black uppercase tracking-wider rounded-md">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Heart Button (Top-Left matching reference) */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-2.5 left-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white text-[#2D241E] flex items-center justify-center shadow-xs transition-transform hover:scale-110 z-10"
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'text-[#5C4D3F]'}`} />
        </button>
      </Link>

      {/* Product Details Content */}
      <div className="flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-0.5">
          <span className="text-[10px] font-bold text-[#A57426] uppercase tracking-widest block">
            {tCategory(product.category?.name || product.brand || 'JEWELLERY', product.category?.slug)}
          </span>
          <Link href={getLocalizedPath(`/product/${product.slug}`)}>
            <h3 className="font-serif text-sm sm:text-base font-medium text-[#2B231D] line-clamp-1 group-hover:text-[#A57426] transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Actions Row */}
        <div className="flex items-center justify-between pt-2.5 border-t border-[#EFE7DC] gap-1.5 mt-auto">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:space-x-1.5 leading-tight">
            <span className="text-xs sm:text-sm md:text-base font-bold text-[#1C201D]">
              ₹{Number(primaryPrice || 0).toLocaleString('en-IN')}
            </span>
            {primaryMrp > primaryPrice && (
              <span className="text-[10px] sm:text-[11px] text-[#8C7A6B] line-through">
                ₹{Number(primaryMrp || 0).toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-1.5 shrink-0">
            <button
              onClick={handleBuyNow}
              className="px-2.5 sm:px-3 py-1.5 bg-[#7F0423] hover:bg-[#68031C] text-white text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider rounded-lg shadow-2xs hover:shadow-xs transition-all active:scale-95 whitespace-nowrap"
            >
              BUY NOW
            </button>
            <AddToCartButton variantId={firstVariant?.id || product.id} compact />
          </div>
        </div>
      </div>
    </div>
  );
};
