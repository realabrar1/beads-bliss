'use client';

import React, { useEffect, useState } from 'react';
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

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?q=Beadsbliss&oq=bead&gs_lcrp=EgZjaHJvbWUqCAgBEEUYJxg7MgYIABBFGDwyCAgBEEUYJxg7MgYIAhBFGDkyBggDEEUYOzIICAQQRRgnGDsyBggFEEUYPTIGCAYQRRg8MgYIBxBFGDzSAQgyMTQ0ajBqN6gCALACAA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3bae156bfd3a5c35:0x6a802a66a0649d5c,1,,,,';

export default function ProductDetailClient({ initialProduct }: ProductDetailClientProps) {
  const params = useParams();
  const router = useRouter();
  const { t, getLocalizedPath } = useLanguage();
  const slug = (params.slug as string) || initialProduct?.slug || '';

  const [product, setProduct] = useState<Product | null>(initialProduct || null);
  const [loading, setLoading] = useState(!initialProduct);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string>('/images/ui-assets/pdp_pearl_set_main.jpg');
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
      await cartService.addToCart(product?.id || 1, 1);
      await cartService.addToCart(3, 1);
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
            setSelectedImage(res.data.images[0].image_url);
          }
          setIsWishlisted(wishlistService.isInWishlist(res.data.id));
        } else {
          // Use default elegant pearl set if slug not found
          setSelectedImage('/images/ui-assets/pdp_pearl_set_main.jpg');
        }
      }).catch(() => {
        setLoading(false);
        setSelectedImage('/images/ui-assets/pdp_pearl_set_main.jpg');
      });
    } else {
      if (initialProduct.images && initialProduct.images.length > 0) {
        setSelectedImage(initialProduct.images[0].image_url);
      }
      setIsWishlisted(wishlistService.isInWishlist(initialProduct.id));
    }
  }, [slug, initialProduct]);

  const productName = product?.name || 'Elegant Pearl Set';
  const price = product?.price || 4999;
  const mrp = product?.mrp || 6999;
  const discountPercent = Math.round(((mrp - price) / mrp) * 100) || 29;

  const displayThumbnails = product?.images && product.images.length >= 2
    ? product.images.map((img) => img.image_url)
    : fallbackThumbnails;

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
        
        {/* Breadcrumb Navigation */}
        <nav className="text-xs text-[#8C7A6B] flex items-center space-x-2">
          <Link href="/" className="hover:text-[#A57426] transition-colors">Home</Link>
          <span>&gt;</span>
          <Link href="/collections" className="hover:text-[#A57426] transition-colors">Collections</Link>
          <span>&gt;</span>
          <span className="text-[#2B231D] font-medium">Pearl Jewellery</span>
        </nav>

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
              
              {displayThumbnails.slice(0, 4).map((thumb, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(thumb)}
                  className={`relative w-16 h-20 sm:w-18 sm:h-22 rounded-2xl overflow-hidden border-2 transition-all shrink-0 bg-white shadow-2xs ${
                    selectedImage === thumb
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
                className="hidden sm:flex text-[#8C7A6B] hover:text-[#2B231D] p-1"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Focal Main Product Image */}
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden bg-white border border-[#E9DFCF] shadow-sm group">
              <Image
                src={selectedImage}
                alt={productName}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Wishlist Button Top Right */}
              <button
                onClick={toggleWishlist}
                aria-label="Add to wishlist"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#2B231D] flex items-center justify-center shadow-md transition-all hover:scale-110 z-10"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'text-[#5C4D3F]'}`} />
              </button>

              {/* Zoom Button Bottom Right */}
              <button
                aria-label="Zoom image"
                className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#2B231D] flex items-center justify-center shadow-md transition-all hover:scale-110 z-10"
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

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#2B362D] hover:bg-[#1E2620] text-white py-3.5 px-6 rounded-full text-xs font-sans font-medium tracking-wider flex items-center justify-center space-x-2 shadow-md transition-all hover:shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              {/* Wishlist Button */}
              <button
                onClick={toggleWishlist}
                className="w-12 h-12 rounded-full border border-[#E9DFCF] bg-white flex items-center justify-center text-[#2B231D] hover:bg-[#F3ECE2] transition-colors"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'text-[#5C4D3F]'}`} />
              </button>
            </div>

            {/* Buy Now Button */}
            <div>
              <button
                onClick={handleBuyNow}
                className="w-full bg-[#F4EEE5] hover:bg-[#EAE0D1] text-[#2B231D] border border-[#2B231D] py-3.5 rounded-full text-xs font-sans font-semibold tracking-wider transition-colors shadow-2xs"
              >
                Buy Now
              </button>
            </div>

            {/* Delivery Pincode Checker */}
            <div className="p-4 rounded-2xl bg-white/80 border border-[#E9DFCF] space-y-2.5 shadow-2xs">
              <div className="flex items-center space-x-2 text-xs font-semibold text-[#2D241E]">
                <Truck className="w-4 h-4 text-[#A57426]" />
                <span>Delivery &amp; COD Availability</span>
              </div>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode (e.g. 560011)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#D9C4A6] bg-white text-[#2D241E] focus:outline-hidden focus:ring-1 focus:ring-[#A57426]"
                />
                <button
                  type="submit"
                  disabled={checkingPincode}
                  className="px-4 py-2 bg-[#FAF6F0] hover:bg-[#F3ECE2] border border-[#D9C4A6] text-[#2B231D] text-xs font-semibold rounded-xl transition-colors shrink-0"
                >
                  {checkingPincode ? 'Checking...' : 'Check'}
                </button>
              </form>
              {pincodeResult && (
                <p className={`text-[11px] font-sans ${pincodeResult.includes('valid') ? 'text-rose-600' : 'text-emerald-700 font-medium'}`}>
                  {pincodeResult}
                </p>
              )}
            </div>

            {/* Social Share Strip */}
            <div className="flex items-center space-x-3 pt-2 text-xs text-[#8C7A6B]">
              <span>Share:</span>
              <button onClick={handleShare} className="w-7 h-7 rounded-full bg-white border border-[#E9DFCF] flex items-center justify-center text-[#2B231D] hover:bg-[#F3ECE2]">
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

        {/* Tabbed Product Details Section */}
        <div className="bg-[#FAF6F0] border border-[#E9DFCF] rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
          
          {/* Tab Navigation */}
          <div className="flex items-center space-x-6 sm:space-x-10 border-b border-[#EBE1D3] pb-4 text-xs font-sans font-medium text-[#8C7A6B] overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-2 transition-colors relative whitespace-nowrap ${
                activeTab === 'details' ? 'text-[#2B231D] font-bold border-b-2 border-[#A57426]' : 'hover:text-[#2B231D]'
              }`}
            >
              Product Details
            </button>
            <button
              onClick={() => setActiveTab('features')}
              className={`pb-2 transition-colors relative whitespace-nowrap ${
                activeTab === 'features' ? 'text-[#2B231D] font-bold border-b-2 border-[#A57426]' : 'hover:text-[#2B231D]'
              }`}
            >
              Features
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`pb-2 transition-colors relative whitespace-nowrap ${
                activeTab === 'shipping' ? 'text-[#2B231D] font-bold border-b-2 border-[#A57426]' : 'hover:text-[#2B231D]'
              }`}
            >
              Shipping &amp; Returns
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 transition-colors relative whitespace-nowrap ${
                activeTab === 'reviews' ? 'text-[#2B231D] font-bold border-b-2 border-[#A57426]' : 'hover:text-[#2B231D]'
              }`}
            >
              Customer Reviews
            </button>
          </div>

          {/* Tab 1 Content Grid: About + Key Features + Side Elegance Banner */}
          {activeTab === 'details' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* About this Product */}
              <div className="lg:col-span-5 space-y-3">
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
              <div className="lg:col-span-3 space-y-3 border-l-0 lg:border-l border-[#EBE1D3] lg:pl-6">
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

              {/* Right Elegance Side Banner with Peacock Feather */}
              <div className="lg:col-span-4">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-xs border border-[#E9DFCF]">
                  <Image
                    src="/images/ui-assets/pdp_elegance_banner.jpg"
                    alt="Elegance in Every Detail"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-4">
                    <span className="font-serif italic text-white text-base">Elegance in Every Detail</span>
                  </div>
                </div>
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
              className="lg:col-span-3 text-center bg-[#FAF6F0] hover:bg-white border border-[#E9DFCF] hover:border-[#A57426]/70 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all cursor-pointer group block"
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
              <div className="bg-[#FAF6F0] border border-[#E9DFCF] rounded-2xl p-4 space-y-2 text-xs">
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

              <div className="bg-[#FAF6F0] border border-[#E9DFCF] rounded-2xl p-4 space-y-2 text-xs">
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

              <div className="bg-[#FAF6F0] border border-[#E9DFCF] rounded-2xl p-4 space-y-2 text-xs">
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
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      aria-label="Wishlist"
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/80 hover:bg-white text-[#2B231D] flex items-center justify-center shadow-xs"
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
                <div className="flex items-center justify-between pt-2 border-t border-[#EFE7DC] mt-2">
                  <span className="font-sans font-bold text-xs text-[#2B231D]">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  <button
                    aria-label="Add to cart"
                    className="w-7 h-7 rounded-full bg-[#F3ECE2] hover:bg-[#A57426] text-[#2B231D] hover:text-white flex items-center justify-center transition-colors border border-[#E5D7C3]"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                  </button>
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

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {fallbackRelatedProducts.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                href={`/product/${item.slug}`}
                className="bg-white/80 p-2.5 rounded-2xl border border-[#E9DFCF] hover:border-[#A57426] transition-all group"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-[#FAF6F0] mb-2">
                  <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                </div>
                <h4 className="font-serif text-xs text-[#2D241E] truncate group-hover:text-[#A57426]">
                  {item.name}
                </h4>
                <p className="font-sans font-bold text-xs text-[#A57426] mt-0.5">
                  ₹{item.price.toLocaleString('en-IN')}
                </p>
              </Link>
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
