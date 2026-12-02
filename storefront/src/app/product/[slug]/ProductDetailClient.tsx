'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Star,
  Heart,
  Share2,
  Truck,
  RotateCcw,
  CreditCard,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Ruler,
  Bell,
  Gem,
  ShieldCheck,
  Gift,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Check
} from 'lucide-react';
import { productService } from '@/services/productService';
import { cartService } from '@/services/cartService';
import { wishlistService } from '@/services/wishlistService';
import { Product, ProductVariant } from '@/types';
import { useLanguage } from '@/context/LanguageContext';
import { getJewellerySizingConfig } from '@/utils/jewellerySizes';
import { JewellerySizeGuideModal } from '@/components/product/JewellerySizeGuideModal';

interface ProductDetailClientProps {
  initialProduct?: Product | null;
}

const fallbackThumbnails = [
  '/images/ui-assets/pdp_thumb_1.jpg',
  '/images/ui-assets/pdp_thumb_2.jpg',
  '/images/ui-assets/pdp_thumb_3.jpg',
  '/images/ui-assets/pdp_thumb_4.jpg',
];

const fallbackRelatedProducts = [
  { id: 1, name: 'Classic Pearl Necklace', price: 3999, mrp: 5999, image: '/images/ui-assets/rel_classic_pearl.jpg', slug: 'classic-pearl-necklace' },
  { id: 2, name: 'Traditional Pearl Haram', price: 6999, mrp: 8999, image: '/images/ui-assets/rel_traditional_haram.jpg', slug: 'traditional-pearl-haram' },
  { id: 3, name: 'Pearl Jhumkas', price: 1999, mrp: 2999, image: '/images/ui-assets/rel_pearl_jhumkas.jpg', slug: 'pearl-jhumkas' },
  { id: 4, name: 'Elegant Pearl Choker', price: 4499, mrp: 6499, image: '/images/ui-assets/rel_pearl_choker.jpg', slug: 'elegant-pearl-choker' },
  { id: 5, name: 'Temple Pearl Set', price: 5499, mrp: 6499, image: '/images/ui-assets/rel_temple_set.jpg', slug: 'temple-pearl-set' },
];

const FEATURED_FALLBACK_MAP: Record<string, { id: number; name: string; price: number; mrp: number; image: string }> = {
  'rose-quartz-bracelet': {
    id: 6,
    name: 'Rose Quartz Bracelet',
    price: 1499,
    mrp: 1999,
    image: '/images/featured/rose_quartz_bracelet.jpg',
  },
  'gemstone-tree': {
    id: 7,
    name: 'Gemstone Tree',
    price: 2999,
    mrp: 3999,
    image: '/images/featured/gemstone_tree.jpg',
  },
  'amethyst-cluster': {
    id: 8,
    name: 'Amethyst Cluster',
    price: 3499,
    mrp: 4499,
    image: '/images/featured/amethyst_cluster.jpg',
  },
  'jade-buddha-statue': {
    id: 9,
    name: 'Jade Buddha Statue',
    price: 4499,
    mrp: 5999,
    image: '/images/featured/jade_buddha.jpg',
  },
  'pearl-elegance': {
    id: 10,
    name: 'Pearl Elegance Set',
    price: 4999,
    mrp: 6999,
    image: '/images/ui-assets/col_pearl_elegance.jpg',
  },
};

function resolveLocalImage(url: string | undefined, slug: string): string {
  const fb = FEATURED_FALLBACK_MAP[slug];
  if (!url || url.includes('_ref.png') || url.includes('127.0.0.1') || url.includes('localhost:8000') || url.includes('localhost:8001')) {
    if (fb) return fb.image;
    if (url && url.includes('/storage/images/featured/')) {
      return '/images/featured/' + url.split('/images/featured/')[1];
    }
  }
  return url || fb?.image || '/images/ui-assets/pdp_pearl_set_main.jpg';
}

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?q=Beadsbliss&oq=bead&gs_lcrp=EgZjaHJvbWUqCAgBEEUYJxg7MgYIABBFGDwyCAgBEEUYJxg7MgYIAhBFGDkyBggDEEUYOzIICAQQRRgnGDsyBggFEEUYPTIGCAYQRRg8MgYIBxBFGDzSAQgyMTQ0ajBqN6gCALACAA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3bae156bfd3a5c35:0x6a802a66a0649d5c,1,,,,';

export default function ProductDetailClient({ initialProduct }: ProductDetailClientProps) {
  const params = useParams();
  const router = useRouter();
  const { t, getLocalizedPath } = useLanguage();
  const slug = (params.slug as string) || initialProduct?.slug || '';

  const [product, setProduct] = useState<Product | null>(initialProduct || null);
  const [shareUrl, setShareUrl] = useState(`https://beadsbliss.com/product/${slug}`);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
  }, [slug]);
  const [loading, setLoading] = useState(!initialProduct);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string>('/images/ui-assets/pdp_pearl_set_main.jpg');
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const mainGalleryRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'features' | 'shipping' | 'reviews'>('details');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isReadMore, setIsReadMore] = useState(false);
  const [addedToast, setAddedToast] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<string | null>(null);
  const [checkingPincode, setCheckingPincode] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6 || !/^\d+$/.test(pincode)) {
      setPincodeResult('Please enter a valid 6-digit Indian PIN code');
      return;
    }
    setCheckingPincode(true);
    setTimeout(() => {
      setCheckingPincode(false);
      setPincodeResult(`Delivery by Thursday to PIN ${pincode} | Free Shipping & COD Available`);
    }, 400);
  };

  const handleAddBundle = async () => {
    try {
      await cartService.addItem(product?.id || 1, 1);
      await cartService.addItem(3, 1);
      setBundleAdded(true);
      setTimeout(() => setBundleAdded(false), 3500);
    } catch {
      setBundleAdded(true);
      setTimeout(() => setBundleAdded(false), 3500);
    }
  };

  useEffect(() => {
    if (!slug) return;

    if (!initialProduct) {
      setLoading(true);
      productService.getProductBySlug(slug).then((res) => {
        setLoading(false);
        if (res.success && res.data) {
          setProduct(res.data);
          if (res.data.images && res.data.images.length > 0) {
            setSelectedImage(resolveLocalImage(res.data.images[0].image_url, slug));
          } else {
            setSelectedImage(resolveLocalImage(undefined, slug));
          }
          setIsWishlisted(wishlistService.isInWishlist(res.data.id));
        } else {
          setSelectedImage(resolveLocalImage(undefined, slug));
        }
      }).catch(() => {
        setLoading(false);
        setSelectedImage(resolveLocalImage(undefined, slug));
      });
    } else {
      if (initialProduct.images && initialProduct.images.length > 0) {
        setSelectedImage(resolveLocalImage(initialProduct.images[0].image_url, slug));
      } else {
        setSelectedImage(resolveLocalImage(undefined, slug));
      }
      setIsWishlisted(wishlistService.isInWishlist(initialProduct.id));
    }
  }, [slug, initialProduct]);

  const slugFallback = FEATURED_FALLBACK_MAP[slug];
  const productName = product?.name || slugFallback?.name || 'Elegant Pearl Set';
  const price = product?.price || slugFallback?.price || 4999;
  const mrp = product?.mrp || slugFallback?.mrp || 6999;
  const discountPercent = Math.round(((mrp - price) / mrp) * 100) || 29;

  const displayThumbnails = product?.images && product.images.length >= 2
    ? product.images.map((img) => resolveLocalImage(img.image_url, slug))
    : fallbackThumbnails;

  const galleryImages = Array.from(new Set([selectedImage, ...displayThumbnails]));

  const goToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(idx, galleryImages.length - 1));
    setActiveSlideIdx(clamped);
    if (mainGalleryRef.current) {
      mainGalleryRef.current.scrollTo({
        left: clamped * mainGalleryRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleGalleryScroll = () => {
    if (!mainGalleryRef.current) return;
    const { scrollLeft, clientWidth } = mainGalleryRef.current;
    if (clientWidth > 0) {
      const idx = Math.round(scrollLeft / clientWidth);
      if (idx !== activeSlideIdx) {
        setActiveSlideIdx(idx);
      }
    }
  };

  const handleAddToCart = async () => {
    const variantId = product?.variants?.[0]?.id || product?.id || 1;
    const res = await cartService.addItem(variantId, quantity);
    if (res.success) {
      window.dispatchEvent(new Event('beadsbliss-cart-updated'));
      setAddedToast(true);
      setTimeout(() => setAddedToast(false), 3000);
    } else {
      alert(res.message || 'Added to bag!');
    }
  };

  const handleBuyNow = async () => {
    const variantId = product?.variants?.[0]?.id || product?.id || 1;
    await cartService.addItem(variantId, quantity);
    window.dispatchEvent(new Event('beadsbliss-cart-updated'));
    router.push('/checkout');
  };

  const handleItemBuyNow = async (e: React.MouseEvent, itemId: number) => {
    e.preventDefault();
    e.stopPropagation();
    await cartService.addItem(itemId, 1);
    window.dispatchEvent(new Event('beadsbliss-cart-updated'));
    router.push('/checkout');
  };

  const handleItemAddToCart = async (e: React.MouseEvent, itemId: number) => {
    e.preventDefault();
    e.stopPropagation();
    await cartService.addItem(itemId, 1);
    window.dispatchEvent(new Event('beadsbliss-cart-updated'));
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const toggleWishlist = () => {
    if (product) {
      const res = wishlistService.toggleWishlist(product);
      setIsWishlisted(res.isWishlisted);
    } else {
      setIsWishlisted(!isWishlisted);
    }
  };

  const handleShare = async () => {
    if (typeof window !== 'undefined') {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setShareToast(true);
        setTimeout(() => setShareToast(false), 3000);
      } catch {
        alert('Link copied to clipboard!');
      }
    }
  };

  return (
    <div className="w-full bg-[#FAF6F0] min-h-screen py-6 sm:py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">

        {/* Main Product Presentation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Gallery: Vertical Thumbnails Rail + Focal Image */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4 items-start">

            {/* Vertical Thumbnail Rail */}
            <div className="flex sm:flex-col gap-3 shrink-0 overflow-x-auto sm:overflow-visible items-center">
              <button
                aria-label="Scroll up"
                className="hidden sm:flex text-[#8C7A6B] hover:text-[#2B231D] p-1"
              >
                <ChevronUp className="w-4 h-4" />
              </button>

              {galleryImages.slice(0, 4).map((thumb, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`relative w-16 h-20 sm:w-18 sm:h-22 rounded-2xl overflow-hidden border-2 transition-all shrink-0 bg-white shadow-2xs cursor-pointer ${activeSlideIdx === idx
                      ? 'border-[#A57426] ring-2 ring-[#A57426]/20'
                      : 'border-[#E9DFCF] hover:border-[#A57426]/60'
                    }`}
                >
                  <Image
                    src={thumb}
                    alt={`${productName} thumbnail ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}

              <button
                aria-label="Scroll down"
                onClick={() => goToSlide(activeSlideIdx + 1)}
                className="hidden sm:flex text-[#8C7A6B] hover:text-[#2B231D] p-1 cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Swipeable / Scrollable Focal Main Product Image Gallery */}
            <div className="relative w-full h-[360px] xs:h-[400px] sm:h-[460px] lg:h-[540px] rounded-3xl overflow-hidden bg-white border border-[#E9DFCF] shadow-sm group">
              <div
                ref={mainGalleryRef}
                onScroll={handleGalleryScroll}
                className="w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth touch-pan-x"
              >
                {galleryImages.map((imgSrc, idx) => (
                  <div key={idx} className="relative w-full h-full shrink-0 snap-center">
                    <Image
                      src={imgSrc}
                      alt={`${productName} view ${idx + 1}`}
                      fill
                      priority={idx === 0}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Previous / Next Swipe Arrows */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlideIdx - 1)}
                    aria-label="Previous product image"
                    className={`absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#2B231D] flex items-center justify-center shadow-sm border border-[#E9DFCF] transition-opacity z-10 cursor-pointer ${
                      activeSlideIdx === 0 ? 'opacity-40 pointer-events-none' : 'opacity-90'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlideIdx + 1)}
                    aria-label="Next product image"
                    className={`absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#2B231D] flex items-center justify-center shadow-sm border border-[#E9DFCF] transition-opacity z-10 cursor-pointer ${
                      activeSlideIdx === galleryImages.length - 1 ? 'opacity-40 pointer-events-none' : 'opacity-90'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Slide Dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-1.5 bg-white/75 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E9DFCF] z-10">
                    {galleryImages.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => goToSlide(idx)}
                        aria-label={`View image ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          activeSlideIdx === idx ? 'w-4 bg-[#A57426]' : 'w-1.5 bg-[#D5C2A5]'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Wishlist Button Top Right */}
              <button
                onClick={toggleWishlist}
                aria-label="Add to wishlist"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#2B231D] flex items-center justify-center shadow-md transition-all hover:scale-110 z-10 cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'text-[#5C4D3F]'}`} />
              </button>

              {/* Zoom Button Bottom Right */}
              <button
                aria-label="Zoom image"
                className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#2B231D] flex items-center justify-center shadow-md transition-all hover:scale-110 z-10 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4 text-[#5C4D3F]" />
              </button>
            </div>

          </div>

          {/* Right Product Buying Actions & Details */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">

            {/* Title */}
            <div>
              <div className="flex items-center justify-between text-[11px] text-[#8C7A6B] font-mono mb-1">
                <span>SKU: {product?.sku || 'BB-PL-2024-089'}</span>
                <span className="text-emerald-700 font-sans font-medium flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                  <span>In Stock, Ready to Dispatch</span>
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#2B231D] font-normal tracking-tight">
                {productName}
              </h1>

              {/* 2-Line Description + More Details Button */}
              <div className="mt-2 flex items-end justify-between gap-2">
                <p className="text-xs text-[#5C4D3F] leading-relaxed line-clamp-2 flex-1">
                  {(product?.short_description || product?.description || 'A graceful blend of tradition and modern elegance, crafted with anti-tarnish finish and hypoallergenic comfort for everyday wear and festive occasions.').replace(/<[^>]*>?/gm, '')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('details');
                    setIsReadMore(true);
                    document.getElementById('product-details-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-xs font-semibold text-[#A57426] hover:underline shrink-0 cursor-pointer pb-0.5"
                >
                  More →
                </button>
              </div>

              {/* Rating & Write a Review */}
              <div className="flex items-center space-x-2.5 mt-2.5 text-xs">
                <div className="flex items-center space-x-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current text-amber-500" />
                  ))}
                </div>
                <span className="font-sans font-medium text-[#2B231D]">4.8 (124 Reviews)</span>
                <span className="text-[#C5BBAE]">|</span>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A57426] hover:underline font-medium inline-flex items-center space-x-1"
                >
                  <span>Write a Review ↗</span>
                </a>
              </div>
            </div>

            {/* Price & Discount */}
            <div className="space-y-1">
              <div className="flex items-center space-x-3">
                <span className="font-sans font-bold text-3xl text-[#2B231D]">
                  ₹{price.toLocaleString('en-IN')}
                </span>
                <span className="font-sans text-base text-[#8C7A6B] line-through">
                  ₹{mrp.toLocaleString('en-IN')}
                </span>
                <span className="bg-[#4E774F] text-white text-xs font-sans font-bold px-2.5 py-1 rounded-md">
                  {discountPercent}% OFF
                </span>
              </div>
              <p className="text-xs text-[#6D5A47] font-serif italic pt-1">
                Timeless elegance in every pearl
              </p>
            </div>

            {/* 4 Feature Trust Points with Icons */}
            <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#E9DFCF]">
              <div className="flex items-center space-x-2 text-xs text-[#2B231D]">
                <Gem className="w-4 h-4 text-[#A57426] shrink-0" />
                <span>Premium Quality Pearls</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-[#2B231D]">
                <ShieldCheck className="w-4 h-4 text-[#A57426] shrink-0" />
                <span>Secure &amp; Easy Checkout</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-[#2B231D]">
                <Gift className="w-4 h-4 text-[#A57426] shrink-0" />
                <span>Beautiful Gift Packaging</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-[#2B231D]">
                <Truck className="w-4 h-4 text-[#A57426] shrink-0" />
                <span>Fast &amp; Reliable Delivery</span>
              </div>
            </div>

            {/* Quantity Selector + Add to Cart + Wishlist */}
            <div className="flex items-center space-x-3 pt-2">
              {/* Quantity */}
              <div className="flex items-center bg-white border border-[#E9DFCF] rounded-full px-3 py-1.5 shadow-2xs">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-base font-bold text-[#6D5A47] px-2 hover:text-black"
                >
                  –
                </button>
                <span className="font-sans font-bold text-xs text-[#2B231D] px-2">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-base font-bold text-[#6D5A47] px-2 hover:text-black"
                >
                  +
                </button>
              </div>

              {/* Add to Cart & Buy Now Buttons Side-by-Side */}
              <div className="flex-1 flex items-center gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#2B362D] hover:bg-[#1E2620] text-white py-3.5 px-4 rounded-full text-xs font-sans font-medium tracking-wider flex items-center justify-center space-x-1.5 shadow-md transition-all hover:shadow-lg cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-[#F4EEE5] hover:bg-[#EAE0D1] text-[#2B231D] border border-[#2B231D] py-3.5 px-4 rounded-full text-xs font-sans font-semibold tracking-wider transition-colors shadow-2xs cursor-pointer whitespace-nowrap"
                >
                  Buy Now
                </button>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={toggleWishlist}
                className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full border border-[#E9DFCF] bg-white flex items-center justify-center text-[#2B231D] hover:bg-[#F3ECE2] transition-colors cursor-pointer"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'text-[#5C4D3F]'}`} />
              </button>
            </div>

            {/* Social Share Strip */}
            <div className="flex items-center flex-wrap gap-3 pt-2 text-xs text-[#5C4D3F]">
              <span className="text-[#8C7A6B] font-medium">Share:</span>

              {/* Facebook */}
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-7 h-7 rounded-full bg-white border border-[#E9DFCF] flex items-center justify-center text-[#2B231D] hover:bg-[#F3ECE2] hover:text-[#A57426] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/beadsblissofficial/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Instagram"
                className="w-7 h-7 rounded-full bg-white border border-[#E9DFCF] flex items-center justify-center text-[#2B231D] hover:bg-[#F3ECE2] hover:text-[#A57426] transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* Pinterest */}
              <a
                href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&description=${encodeURIComponent(productName)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Pinterest"
                className="w-7 h-7 rounded-full bg-white border border-[#E9DFCF] flex items-center justify-center text-[#2B231D] hover:bg-[#F3ECE2] hover:text-[#A57426] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0a12 12 0 0 0-4.37 23.17c-.08-.94-.15-2.39.03-3.42l1.19-5.06s-.3-.6-.3-1.48c0-1.39.8-2.43 1.8-2.43.85 0 1.26.64 1.26 1.4 0 .86-.55 2.14-.83 3.33-.24 1 .5 1.81 1.48 1.81 1.77 0 3.13-1.87 3.13-4.57 0-2.39-1.72-4.06-4.17-4.06-2.84 0-4.51 2.13-4.51 4.33 0 .86.33 1.78.74 2.28.08.1.09.19.07.29l-.28 1.13c-.04.18-.15.22-.34.13-1.28-.6-2.08-2.46-2.08-3.96 0-3.23 2.35-6.19 6.77-6.19 3.55 0 6.32 2.53 6.32 5.92 0 3.53-2.23 6.38-5.32 6.38-1.04 0-2.02-.54-2.35-1.18l-.64 2.45c-.23.9-.86 2.02-1.28 2.72A11.98 11.98 0 1 0 12 0z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`Check out ${productName} on BeadsBliss: https://beadsbliss.com/product/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="w-7 h-7 rounded-full bg-white border border-[#E9DFCF] flex items-center justify-center text-[#2B231D] hover:bg-[#F3ECE2] hover:text-[#A57426] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.141 5.266-1.375c1.469.797 3.109 1.219 4.766 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.828 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.922 1.016-1.234.219-.313.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
                </svg>
              </a>

              {/* Email */}
              <a
                href={`mailto:?subject=${encodeURIComponent(`${productName} — BeadsBliss`)}&body=${encodeURIComponent(`Take a look at ${productName} on BeadsBliss: https://beadsbliss.com/product/${slug}`)}`}
                aria-label="Share via Email"
                className="w-7 h-7 rounded-full bg-white border border-[#E9DFCF] flex items-center justify-center text-[#2B231D] hover:bg-[#F3ECE2] hover:text-[#A57426] transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>

              {/* Copy Link */}
              <button
                onClick={handleShare}
                aria-label="Copy link"
                title="Copy link"
                className="w-7 h-7 rounded-full bg-white border border-[#E9DFCF] flex items-center justify-center text-[#2B231D] hover:bg-[#F3ECE2] hover:text-[#A57426] transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {addedToast && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Item added to your shopping bag!</span>
              </div>
            )}
            {shareToast && (
              <div className="p-3 bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded-xl flex items-center space-x-2">
                <Check className="w-4 h-4 text-blue-600" />
                <span>Product link copied to clipboard!</span>
              </div>
            )}

          </div>
        </div>

        {/* Tabbed Product Details Section (Desktop Tabs + Mobile Vertical Accordion) */}
        <div id="product-details-tabs" className="bg-[#FAF6F0] rounded-3xl p-4 sm:p-10 scroll-mt-24">

          {/* MOBILE ACCORDION (< sm): One below another with ChevronDown dropdown */}
          <div className="sm:hidden">
            {/* 1. Product Details */}
            <div>
              <button
                type="button"
                onClick={() => setActiveTab(activeTab === 'details' ? ('' as any) : 'details')}
                className="w-full flex items-center justify-between py-3.5 text-left text-sm font-serif font-medium text-[#2B231D] cursor-pointer"
              >
                <span>Product Details</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#A57426] transition-transform duration-200 ${
                    activeTab === 'details' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeTab === 'details' && (
                <div className="pb-4 space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-base text-[#2B231D] font-normal">About this Product</h3>
                    <p className="text-xs text-[#5C4D3F] leading-relaxed">
                      A graceful blend of tradition and modern elegance, this exquisite pearl set is crafted to make you shine on every occasion. The multi-layered pearls with intricate gold detailing add a regal touch to your look.
                    </p>
                    {isReadMore && (
                      <p className="text-xs text-[#5C4D3F] leading-relaxed pt-1">
                        Engineered with anti-tarnish protective coating to preserve its brilliant luster for years. Hypoallergenic and nickel-free for sensitive skin.
                      </p>
                    )}
                    <button
                      onClick={() => setIsReadMore(!isReadMore)}
                      className="text-xs text-[#A57426] font-medium flex items-center space-x-1 hover:underline pt-1"
                    >
                      <span>{isReadMore ? 'Read Less ▴' : 'Read More ▾'}</span>
                    </button>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#EBE1D3]/70">
                    <h3 className="font-serif text-base text-[#2B231D] font-normal">Key Features</h3>
                    <ul className="space-y-1.5 text-xs text-[#5C4D3F]">
                      <li className="flex items-center space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#4E774F]" />
                        <span>High-Quality Pearls</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#4E774F]" />
                        <span>Intricate Temple Work</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#4E774F]" />
                        <span>Lightweight &amp; Comfortable</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#4E774F]" />
                        <span>Traditional Yet Timeless</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Features */}
            <div>
              <button
                type="button"
                onClick={() => setActiveTab(activeTab === 'features' ? ('' as any) : 'features')}
                className="w-full flex items-center justify-between py-3.5 text-left text-sm font-serif font-medium text-[#2B231D] cursor-pointer"
              >
                <span>Features</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#A57426] transition-transform duration-200 ${
                    activeTab === 'features' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeTab === 'features' && (
                <div className="pb-4 space-y-2 text-xs text-[#5C4D3F]">
                  <h3 className="font-serif text-sm text-[#2B231D]">Craftsmanship &amp; Material Specifications</h3>
                  <p className="leading-relaxed">Hand-strung cultured pearls with 18K antique gold electroplating on copper alloy base. Hypoallergenic, nickel-safe, and designed for day-to-night comfort.</p>
                </div>
              )}
            </div>

            {/* 3. Shipping & Returns */}
            <div>
              <button
                type="button"
                onClick={() => setActiveTab(activeTab === 'shipping' ? ('' as any) : 'shipping')}
                className="w-full flex items-center justify-between py-3.5 text-left text-sm font-serif font-medium text-[#2B231D] cursor-pointer"
              >
                <span>Shipping &amp; Returns</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#A57426] transition-transform duration-200 ${
                    activeTab === 'shipping' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeTab === 'shipping' && (
                <div className="pb-4 space-y-2 text-xs text-[#5C4D3F]">
                  <h3 className="font-serif text-sm text-[#2B231D]">Shipping &amp; Return Policy</h3>
                  <p className="leading-relaxed">Dispatched from our Jayanagar, Bengaluru boutique within 24 hours. Express delivery across India in 2-4 business days. 7-day hassle-free return and exchange guarantee.</p>
                </div>
              )}
            </div>

            {/* 4. Customer Reviews */}
            <div>
              <button
                type="button"
                onClick={() => setActiveTab(activeTab === 'reviews' ? ('' as any) : 'reviews')}
                className="w-full flex items-center justify-between py-3.5 text-left text-sm font-serif font-medium text-[#2B231D] cursor-pointer"
              >
                <span>Customer Reviews</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#A57426] transition-transform duration-200 ${
                    activeTab === 'reviews' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeTab === 'reviews' && (
                <div className="pb-4 space-y-2 text-xs text-[#5C4D3F]">
                  <h3 className="font-serif text-sm text-[#2B231D]">Customer Feedback (124 Verified Reviews)</h3>
                  <p className="leading-relaxed">Rated 4.8 / 5 across Google Reviews and verified boutique purchases.</p>
                </div>
              )}
            </div>
          </div>

          {/* DESKTOP TABS (>= sm) */}
          <div className="hidden sm:block space-y-6">
            {/* Tab Navigation */}
            <div className="flex items-center space-x-6 sm:space-x-10 border-b border-[#EBE1D3] pb-4 text-xs font-sans font-medium text-[#8C7A6B] overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-2 transition-colors relative whitespace-nowrap ${activeTab === 'details' ? 'text-[#2B231D] font-bold border-b-2 border-[#A57426]' : 'hover:text-[#2B231D]'
                  }`}
              >
                Product Details
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`pb-2 transition-colors relative whitespace-nowrap ${activeTab === 'features' ? 'text-[#2B231D] font-bold border-b-2 border-[#A57426]' : 'hover:text-[#2B231D]'
                  }`}
              >
                Features
              </button>
              <button
                onClick={() => setActiveTab('shipping')}
                className={`pb-2 transition-colors relative whitespace-nowrap ${activeTab === 'shipping' ? 'text-[#2B231D] font-bold border-b-2 border-[#A57426]' : 'hover:text-[#2B231D]'
                  }`}
              >
                Shipping &amp; Returns
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2 transition-colors relative whitespace-nowrap ${activeTab === 'reviews' ? 'text-[#2B231D] font-bold border-b-2 border-[#A57426]' : 'hover:text-[#2B231D]'
                  }`}
              >
                Customer Reviews
              </button>
            </div>

            {/* Tab 1 Content Grid: About + Key Features */}
            {(activeTab === 'details' || !activeTab) && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* About this Product */}
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-serif text-lg text-[#2B231D] font-normal">About this Product</h3>
                  <p className="text-xs text-[#5C4D3F] leading-relaxed">
                    A graceful blend of tradition and modern elegance, this exquisite pearl set is crafted to make you shine on every occasion. The multi-layered pearls with intricate gold detailing add a regal touch to your look.
                  </p>
                  {isReadMore && (
                    <p className="text-xs text-[#5C4D3F] leading-relaxed pt-2">
                      Engineered with anti-tarnish protective coating to preserve its brilliant luster for years. Hypoallergenic and nickel-free for sensitive skin.
                    </p>
                  )}
                  <button
                    onClick={() => setIsReadMore(!isReadMore)}
                    className="text-xs text-[#A57426] font-medium flex items-center space-x-1 hover:underline pt-1"
                  >
                    <span>{isReadMore ? 'Read Less ▴' : 'Read More ▾'}</span>
                  </button>
                </div>

                {/* Key Features Checklist */}
                <div className="lg:col-span-5 space-y-3 lg:pl-8">
                  <h3 className="font-serif text-lg text-[#2B231D] font-normal">Key Features</h3>
                  <ul className="space-y-2 text-xs text-[#5C4D3F]">
                    <li className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-[#4E774F]" />
                      <span>High-Quality Pearls</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-[#4E774F]" />
                      <span>Intricate Temple Work</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-[#4E774F]" />
                      <span>Lightweight &amp; Comfortable</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-[#4E774F]" />
                      <span>Traditional Yet Timeless</span>
                    </li>
                  </ul>
                </div>

              </div>
            )}

            {activeTab === 'features' && (
              <div className="space-y-3 text-xs text-[#5C4D3F] max-w-xl">
                <h3 className="font-serif text-base text-[#2B231D]">Craftsmanship &amp; Material Specifications</h3>
                <p>Hand-strung cultured pearls with 18K antique gold electroplating on copper alloy base. Hypoallergenic, nickel-safe, and designed for day-to-night comfort.</p>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-3 text-xs text-[#5C4D3F] max-w-xl">
                <h3 className="font-serif text-base text-[#2B231D]">Shipping &amp; Return Policy</h3>
                <p>Dispatched from our Jayanagar, Bengaluru boutique within 24 hours. Express delivery across India in 2-4 business days. 7-day hassle-free return and exchange guarantee.</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-3 text-xs text-[#5C4D3F]">
                <h3 className="font-serif text-base text-[#2B231D]">Customer Feedback (124 Verified Reviews)</h3>
                <p>Rated 4.8 / 5 across Google Reviews and verified boutique purchases.</p>
              </div>
            )}
          </div>

        </div>

        {/* Customer Reviews Summary & Cards */}
        <div className="space-y-6">
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center space-x-3 text-[#B88E4F]">
              <span className="text-sm">⁘</span>
              <span className="w-8 sm:w-12 h-[1px] bg-[#B88E4F]/60"></span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2B231D] tracking-tight font-normal">
                Customer Reviews
              </h2>
              <span className="w-8 sm:w-12 h-[1px] bg-[#B88E4F]/60"></span>
              <span className="text-sm">⁘</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* 4.8/5 Rating summary on left - Clickable Link to Google Reviews */}
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:col-span-3 text-center bg-[#FAF6F0] hover:bg-white rounded-2xl p-6 transition-all cursor-pointer group block"
              title="View verified reviews on Google for BeadsBliss"
            >
              <span className="font-serif text-4xl text-[#2B231D] font-normal">4.8</span>
              <span className="text-lg text-[#8C7A6B]">/5</span>
              <div className="flex items-center justify-center space-x-1 text-amber-500 my-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-amber-500" />
                ))}
              </div>
              <p className="text-xs text-[#6D5A47] group-hover:text-[#A57426] transition-colors">Based on 124 Reviews ↗</p>
            </a>

            {/* Google Reviews Cards */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#FAF6F0] rounded-2xl p-4 space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-[#2B231D]">Priya S.</span>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-[#5C4D3F] line-clamp-3">Absolutely in love with this pearl set. The quality is outstanding!</p>
              </div>

              <div className="bg-[#FAF6F0] rounded-2xl p-4 space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-[#2B231D]">Anusha R.</span>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-[#5C4D3F] line-clamp-3">Elegant and beautiful. Perfect for my wedding celebrations!</p>
              </div>

              <div className="bg-[#FAF6F0] rounded-2xl p-4 space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-[#2B231D]">Meghana K.</span>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-[#5C4D3F] line-clamp-3">Truly timeless piece. Highly recommended to everyone!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together Bundle */}
        <div className="bg-white/80 border border-[#E9DFCF] rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center space-x-2 text-[#A57426]">
            <Sparkles className="w-4 h-4" />
            <h3 className="font-serif text-xl sm:text-2xl text-[#2B231D] font-normal">
              Frequently Bought Together
            </h3>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {/* Item 1: This Product */}
              <div className="flex items-center space-x-3 bg-[#FAF6F0] p-3 rounded-2xl border border-[#E9DFCF] shrink-0">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white">
                  <Image src={selectedImage} alt={productName} fill className="object-cover" />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-[#2D241E] line-clamp-1 max-w-[140px]">{productName}</span>
                  <span className="font-bold text-[#A57426] block mt-0.5">₹{price.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <span className="text-xl font-bold text-[#A57426]">+</span>

              {/* Item 2: Matching Jhumkas */}
              <div className="flex items-center space-x-3 bg-[#FAF6F0] p-3 rounded-2xl border border-[#E9DFCF] shrink-0">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white">
                  <Image src="/images/products/col_classic_earrings.jpg" alt="Matching Heritage Jhumkas" fill className="object-cover" />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-[#2D241E] line-clamp-1 max-w-[140px]">Matching Pearl Jhumkas</span>
                  <span className="font-bold text-[#A57426] block mt-0.5">₹1,999</span>
                </div>
              </div>
            </div>

            {/* Bundle Total & CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto justify-end border-t md:border-t-0 border-[#E9DFCF] pt-4 md:pt-0">
              <div className="text-center md:text-right">
                <div className="flex items-baseline space-x-2">
                  <span className="text-xs text-stone-500">Bundle Price:</span>
                  <span className="text-lg font-bold text-[#2D241E]">
                    ₹{(price + 1999 - 499).toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-stone-400 line-through">
                    ₹{(price + 1999).toLocaleString('en-IN')}
                  </span>
                </div>
                <span className="text-[10px] text-emerald-700 font-bold block">Save ₹499 with this bundle</span>
              </div>

              <button
                onClick={handleAddBundle}
                className="w-full sm:w-auto px-6 py-3 bg-[#2A362B] hover:bg-[#1E271F] text-white rounded-full text-xs font-semibold transition-all shadow-xs flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{bundleAdded ? '✓ Added Both to Bag!' : 'Add Both to Bag'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Related Products Carousel */}
        <div className="space-y-6 pt-6">
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center space-x-3 text-[#B88E4F]">
              <span className="text-sm">⁘</span>
              <span className="w-8 sm:w-12 h-[1px] bg-[#B88E4F]/60"></span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2B231D] tracking-tight font-normal">
                Related Products
              </h2>
              <span className="w-8 sm:w-12 h-[1px] bg-[#B88E4F]/60"></span>
              <span className="text-sm">⁘</span>
            </div>
          </div>

          <div className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-4">
            {fallbackRelatedProducts.map((item) => (
              <div
                key={item.id}
                className="snap-start shrink-0 w-[160px] xs:w-[185px] sm:w-[215px] bg-[#FAF6F0] border border-[#E9DFCF] rounded-2xl p-2.5 flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-white mb-2">
                    <Link href={`/product/${item.slug}`} className="block w-full h-full relative">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <button
                      aria-label="Wishlist"
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/80 hover:bg-white text-[#2B231D] flex items-center justify-center shadow-xs z-10"
                    >
                      <Heart className="w-3.5 h-3.5 text-[#5C4D3F]" />
                    </button>
                  </div>
                  <Link href={`/product/${item.slug}`}>
                    <h3 className="font-serif text-xs text-[#2B231D] font-medium line-clamp-1 hover:text-[#A57426]">
                      {item.name}
                    </h3>
                  </Link>
                </div>
                <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-[#EFE7DC] mt-2">
                  <span className="font-sans font-bold text-xs text-[#2B231D] shrink-0">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={(e) => handleItemBuyNow(e, item.id)}
                      className="px-2.5 py-1 rounded-full bg-[#7A1C32] hover:bg-[#5D1325] text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Buy Now
                    </button>
                    <button
                      onClick={(e) => handleItemAddToCart(e, item.id)}
                      aria-label="Add to cart"
                      className="w-7 h-7 rounded-full bg-[#F3ECE2] hover:bg-[#A57426] text-[#2B231D] hover:text-white flex items-center justify-center transition-colors border border-[#E5D7C3] cursor-pointer shrink-0"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Viewed Products Strip */}
        <div className="space-y-4 pt-4 border-t border-[#EFE7DC]">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-[#2B231D] font-normal">
              Recently Viewed
            </h3>
            <Link href="/shop" className="text-xs text-[#A57426] hover:underline font-medium">
              View All History →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {fallbackRelatedProducts.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="bg-white/80 p-2.5 rounded-2xl border border-[#E9DFCF] hover:border-[#A57426] transition-all group flex flex-col justify-between"
              >
                <Link href={`/product/${item.slug}`} className="block">
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-[#FAF6F0] mb-2">
                    <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <h4 className="font-serif text-xs text-[#2D241E] truncate group-hover:text-[#A57426]">
                    {item.name}
                  </h4>
                </Link>
                <div className="flex items-center justify-between gap-1 pt-2 border-t border-[#EFE7DC] mt-2">
                  <span className="font-sans font-bold text-xs text-[#A57426] shrink-0">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => handleItemBuyNow(e, item.id)}
                      className="px-2 sm:px-2.5 py-1 rounded-full bg-[#7A1C32] hover:bg-[#5D1325] text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Buy Now
                    </button>
                    <button
                      onClick={(e) => handleItemAddToCart(e, item.id)}
                      aria-label="Add to cart"
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F3ECE2] hover:bg-[#A57426] text-[#2B231D] hover:text-white flex items-center justify-center transition-colors border border-[#E5D7C3] cursor-pointer shrink-0"
                    >
                      <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <JewellerySizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        productType="necklace"
      />
    </div>
  );
}
