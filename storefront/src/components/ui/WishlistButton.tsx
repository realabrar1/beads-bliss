'use client';

import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { wishlistService } from '@/services/wishlistService';
import { analytics } from '@/lib/analytics';
import { Product } from '@/types';

interface WishlistButtonProps {
  product: any;
  className?: string;
}

export const WishlistButton: React.FC<WishlistButtonProps> = ({ product, className }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    if (product && product.id) {
      setIsWishlisted(wishlistService.isInWishlist(product.id));
    }
  }, [product?.id]);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product || !product.id) return;

    const result = wishlistService.toggleWishlist(product as Product);
    setIsWishlisted(result.isWishlisted);
    if (result.isWishlisted) {
      analytics.track('WISHLIST_ADD', { product_id: product.id, product_name: product.name });
    }
  };

  const defaultClasses = "absolute top-2 right-2 p-1.5 bg-white/90 hover:bg-white text-neutral-700 hover:text-rose-600 rounded-full shadow-xs transition-colors z-10 cursor-pointer";

  return (
    <button
      onClick={handleWishlistToggle}
      type="button"
      className={className || defaultClasses}
      aria-label="Toggle Wishlist"
    >
      <Heart className={`w-3.5 h-3.5 transition-colors ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
    </button>
  );
};
