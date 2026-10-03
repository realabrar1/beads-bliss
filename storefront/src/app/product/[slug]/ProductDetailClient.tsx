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
  Bell
} from 'lucide-react';
import { productService } from '@/services/productService';
import { cartService } from '@/services/cartService';
import { wishlistService } from '@/services/wishlistService';
import { Product, ProductVariant } from '@/types';
import { ProductGrid } from '@/components/ui/ProductGrid';
import { ProductReviewsSection } from '@/components/product/ProductReviewsSection';
import { useLanguage } from '@/context/LanguageContext';
import { getJewellerySizingConfig } from '@/utils/jewellerySizes';
import { JewellerySizeGuideModal } from '@/components/product/JewellerySizeGuideModal';

interface ProductDetailClientProps {
  initialProduct?: Product | null;
}

export default function ProductDetailClient({ initialProduct }: ProductDetailClientProps) {
  const params = useParams();
  const router = useRouter();
  const { t, tProduct, tCategory, getLocalizedPath } = useLanguage();
  const slug = (params.slug as string) || initialProduct?.slug || '';

  const [product, setProduct] = useState<Product | null>(initialProduct || null);
  const [loading, setLoading] = useState(!initialProduct);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(initialProduct?.variants?.[0] || null);
  const [selectedImage, setSelectedImage] = useState<string>(initialProduct?.images?.[0]?.image_url || '');
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'size_fit' | 'shipping' | 'reviews'>('description');
  const [isWishlisted, setIsWishlisted] = useState(initialProduct ? wishlistService.isInWishlist(initialProduct.id) : false);
  const [addedToast, setAddedToast] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [hoveredColorImage, setHoveredColorImage] = useState<string | null>(null);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [isSubmittingNotify, setIsSubmittingNotify] = useState(false);
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  // Interactive Mouse Hover Zoom State
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - left) / width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - top) / height) * 100));
    setZoomPos({ x, y });
  };

  const handleNotifySubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail || !product) return;
    setIsSubmittingNotify(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${apiUrl}/api/v1/back-in-stock/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: notifyEmail,
          product_id: product.id,
          variant_id: selectedVariant?.id,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setNotifySubmitted(true);
      } else {
        alert(data.message || 'Subscription failed');
      }
    } catch {
      alert('Network error. Please try again.');
    } finally {
      setIsSubmittingNotify(false);
    }
  };

  useEffect(() => {
    if (!slug) return;

    productService.getProducts({ page: 1 }).then((catRes) => {
      if (catRes.success && catRes.data) {
        const filtered = catRes.data.filter((p) => p.slug !== slug);
        setRelatedProducts(filtered.slice(0, 4));
      }
    });

    if (!initialProduct) {
      setLoading(true);
      productService.getProductBySlug(slug).then(async (res) => {
        setLoading(false);
        if (res.success && res.data) {
          setProduct(res.data);
          const defaultVar = res.data.variants?.[0] || null;
          setSelectedVariant(defaultVar);
          const mainImg = res.data.images?.[0]?.image_url || '';
          setSelectedImage(mainImg);
          setIsWishlisted(wishlistService.isInWishlist(res.data.id));
        } else {
          const catalogRes = await productService.getProducts({ page: 1, search: slug.replace(/-/g, ' ') });
          const allProductsRes = catalogRes.data?.length ? catalogRes : await productService.getProducts({ page: 1 });
          
          const matchedProd = allProductsRes.data?.find((p: any) => 
            p.slug === slug || 
            String(p.id) === String(slug) || 
            p.slug?.includes(slug) || 
            slug.includes(p.slug) ||
            p.name?.toLowerCase().includes(slug.replace(/-/g, ' ').toLowerCase())
          ) || allProductsRes.data?.[0];

          if (matchedProd) {
            setProduct(matchedProd);
            setSelectedVariant(matchedProd.variants?.[0] || null);
            const mainImg = matchedProd.images?.[0]?.image_url || '';
            setSelectedImage(mainImg);
            setIsWishlisted(wishlistService.isInWishlist(matchedProd.id));
          }
        }
      }).catch(() => {
        setLoading(false);
      });
    }
  }, [slug, initialProduct]);

  // Color options derived from product variants & images
  const colorOptions = React.useMemo(() => {
    const allColorNames = new Set<string>();

    if (product?.variants && product.variants.length > 0) {
      product.variants.forEach((v) => {
        if (v.color) allColorNames.add(v.color.trim());
      });
    }

    if (product?.images && product.images.length > 0) {
      product.images.forEach((img) => {
        if (img.color_name) allColorNames.add(img.color_name.trim());
      });
    }

    if (allColorNames.size === 0) {
      const defaultImg = product?.images?.[0]?.image_url || '';
      return [{ name: 'Standard', code: '#B38548', image: defaultImg, price: Number(product?.price || 2199), mrp: Number(product?.mrp || 2999) }];
    }

    const hasAnyTaggedImages = product?.images?.some((img) => Boolean(img.color_name && img.color_name.trim()));

    const colorList: { name: string; code: string; image: string; price: number; mrp: number }[] = [];

    Array.from(allColorNames).forEach((colorName) => {
      const cleanColor = colorName.trim().toLowerCase();

      const matchingVariant = product?.variants?.find((v) => v.color && v.color.trim().toLowerCase() === cleanColor);

      const hex = matchingVariant?.color_code || (
        cleanColor === 'beige' ? '#E6D7C3' :
        cleanColor === 'black' ? '#222222' :
        cleanColor === 'white' ? '#FFFFFF' :
        cleanColor === 'peach' ? '#FFDAB9' :
        cleanColor === 'pink' ? '#FFC0CB' :
        cleanColor === 'ruby red' || cleanColor === 'red' ? '#E0115F' :
        cleanColor === 'royal blue' || cleanColor === 'blue' ? '#002366' :
        cleanColor === 'green' || cleanColor === 'emerald' ? '#50C878' :
        cleanColor === 'yellow' || cleanColor === 'mustard' ? '#FFDB58' :
        cleanColor === 'purple' || cleanColor === 'lavender' ? '#E6E6FA' :
        '#B38548'
      );

      let colorImg = product?.images?.find((img) => 
        img.color_name && img.color_name.trim().toLowerCase() === cleanColor && img.is_primary
      )?.image_url;

      if (!colorImg && product?.images) {
        colorImg = product.images.find((img) => 
          img.color_name && img.color_name.trim().toLowerCase() === cleanColor
        )?.image_url;
      }

      if (!colorImg && product?.images) {
        colorImg = product.images.find((img) => 
          img.image_url && img.image_url.toLowerCase().includes(cleanColor)
        )?.image_url;
      }

      if (!colorImg && !hasAnyTaggedImages && product?.images && product.images.length > 0) {
        const colorArray = Array.from(allColorNames);
        const colorIndex = colorArray.findIndex((c) => c.trim().toLowerCase() === cleanColor);
        if (colorIndex !== -1) {
          const totalImages = product.images.length;
          const totalColors = colorArray.length;
          const itemsPerColor = Math.max(1, Math.floor(totalImages / totalColors));
          const startIndex = Math.min(colorIndex * itemsPerColor, totalImages - 1);
          colorImg = product.images[startIndex]?.image_url;
        }
      }

      const price = Number(matchingVariant?.price || product?.price || 2199);
      const mrp = Number(matchingVariant?.mrp || product?.mrp || 2999);

      colorList.push({
        name: colorName,
        code: hex,
        image: colorImg || '',
        price,
        mrp,
      });
    });

    return colorList;
  }, [product?.variants, product?.images, product?.price, product?.mrp]);

  useEffect(() => {
    if (colorOptions.length > 0 && (!selectedColor || !colorOptions.some(c => c.name === selectedColor))) {
      setSelectedColor(colorOptions[0].name);
    }
  }, [colorOptions]);

  const colorSpecificImages = React.useMemo(() => {
    if (!product?.images || product.images.length === 0) {
      return [];
    }
    const cleanSelected = (selectedColor || '').trim().toLowerCase();

    const colorSectionMatches = product.images.filter((img) => 
      img.color_name && img.color_name.trim().toLowerCase() === cleanSelected
    );
    if (colorSectionMatches.length > 0) {
      return colorSectionMatches.map((img) => img.image_url);
    }

    const urlMatches = product.images.filter((img) => 
      img.image_url && img.image_url.toLowerCase().includes(cleanSelected)
    );
    if (urlMatches.length > 0) {
      return urlMatches.map((img) => img.image_url);
    }

    const hasAnyTagged = product.images.some((img) => Boolean(img.color_name && img.color_name.trim()));
    const allVariantColors = Array.from(new Set(product.variants?.map((v) => v.color?.trim()).filter(Boolean) || []));

    if (!hasAnyTagged && allVariantColors.length > 0 && product.images.length > 0) {
      const colorIndex = allVariantColors.findIndex((c) => c.toLowerCase() === cleanSelected);
      if (colorIndex !== -1) {
        const totalImages = product.images.length;
        const totalColors = allVariantColors.length;
        const itemsPerColor = Math.max(1, Math.floor(totalImages / totalColors));
        const startIndex = Math.min(colorIndex * itemsPerColor, totalImages - 1);
        const endIndex = colorIndex === totalColors - 1 ? totalImages : Math.min(startIndex + itemsPerColor, totalImages);

        const sliced = product.images.slice(startIndex, endIndex);
        if (sliced.length > 0) {
          return sliced.map((img) => img.image_url);
        }
      }
    }

    const activeColorCard = colorOptions.find((c) => c.name.trim().toLowerCase() === cleanSelected);
    if (activeColorCard?.image) {
      return [activeColorCard.image];
    }

    const untaggedImages = product.images.filter((img) => !img.color_name || !img.color_name.trim());
    if (untaggedImages.length > 0) {
      return untaggedImages.map((img) => img.image_url);
    }

    return [product.images[0].image_url];
  }, [product?.images, product?.variants, selectedColor, colorOptions]);

  const displayImages = React.useMemo(() => {
    if (!product?.images || product.images.length === 0) return [];

    const matchedUrls = colorSpecificImages;
    const remainingUrls = product.images
      .map((img) => img.image_url)
      .filter((url) => !matchedUrls.includes(url));

    return [...matchedUrls, ...remainingUrls];
  }, [product?.images, colorSpecificImages]);

  useEffect(() => {
    if (selectedColor && colorOptions.length > 0) {
      const activeCard = colorOptions.find((c) => c.name.trim().toLowerCase() === selectedColor.trim().toLowerCase());
      if (activeCard?.image) {
        setSelectedImage(activeCard.image);
      } else if (displayImages.length > 0) {
        setSelectedImage(displayImages[0]);
      }
    }
  }, [selectedColor, colorOptions, displayImages]);

  const availableSizes = React.useMemo(() => {
    if (!product?.variants || product.variants.length === 0) return ['One Size'];
    const matchingVars = product.variants.filter((v) => v.color === selectedColor);
    if (matchingVars.length === 0) {
      return Array.from(new Set(product.variants.map((v) => v.size)));
    }
    return Array.from(new Set(matchingVars.map((v) => v.size)));
  }, [product?.variants, selectedColor]);

  const sizingConfig = React.useMemo(() => {
    return getJewellerySizingConfig(product?.product_type, product?.name, availableSizes);
  }, [product?.product_type, product?.name, availableSizes]);

  useEffect(() => {
    if (sizingConfig.sizeType === 'one_size') {
      setSelectedSize('One Size');
    } else if (availableSizes.length === 1) {
      setSelectedSize(availableSizes[0]);
    } else if (availableSizes.length > 0 && selectedSize && !availableSizes.includes(selectedSize)) {
      setSelectedSize(availableSizes[0]);
    }
  }, [availableSizes, sizingConfig]);

  const activeVariant = React.useMemo(() => {
    if (!product?.variants) return null;
    return (
      product.variants.find((v) => v.color === selectedColor && v.size === selectedSize) ||
      product.variants.find((v) => v.color === selectedColor) ||
      product.variants[0]
    );
  }, [product?.variants, selectedColor, selectedSize]);

  const price = Number(activeVariant?.price || product?.variants?.[0]?.price || product?.price || 2199);
  const mrp = Number(activeVariant?.mrp || product?.variants?.[0]?.mrp || product?.mrp || 2999);
  const isOutOfStock = activeVariant ? activeVariant.stock <= 0 : false;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center py-20">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#B38548] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-semibold text-neutral-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] py-20 px-4 text-center">
        <h1 className="font-serif text-2xl font-bold text-neutral-900 mb-2">Product Not Found</h1>
        <p className="text-xs text-neutral-500 mb-6">The requested product does not exist or has been moved.</p>
        <Link href="/shop" className="px-6 py-2.5 bg-[#B38548] text-white text-xs font-bold rounded-xl">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = async () => {
    if (sizingConfig.sizeType !== 'one_size' && availableSizes.length > 1 && !selectedSize) {
      alert(sizingConfig.validationError);
      return;
    }
    if (!activeVariant?.id) return;
    if (isOutOfStock) {
      alert('Sorry, this variant is currently out of stock.');
      return;
    }

    const res = await cartService.addItem(activeVariant.id, 1);
    if (res.success) {
      window.dispatchEvent(new Event('arilha-cart-updated'));
      window.dispatchEvent(new Event('femmeera-cart-updated'));
      setAddedToast(true);
      setTimeout(() => setAddedToast(false), 3000);
    } else {
      alert(res.message || 'Failed to add item to bag.');
    }
  };

  const handleBuyNow = async () => {
    if (sizingConfig.sizeType !== 'one_size' && availableSizes.length > 1 && !selectedSize) {
      alert(sizingConfig.validationError);
      return;
    }
    if (!activeVariant?.id) return;
    if (isOutOfStock) {
      alert('Sorry, this variant is currently out of stock.');
      return;
    }

    try {
      const currentCart = await cartService.getCart();
      if (currentCart.success && currentCart.data?.items?.length) {
        for (const item of currentCart.data.items) {
          await cartService.removeItem(item.cart_item_id);
        }
      }
    } catch {
      // Ignore
    }

    const res = await cartService.addItem(activeVariant.id, 1);
    if (res.success) {
      window.dispatchEvent(new Event('arilha-cart-updated'));
      window.dispatchEvent(new Event('femmeera-cart-updated'));
      router.push('/checkout');
    } else {
      alert(res.message || 'Failed to process Buy Now.');
    }
  };

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const shareData = {
      title: product?.name || 'ARILHA Jewellery',
      text: `Check out ${product?.name || 'this piece'} on ARILHA!`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // Ignored
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setShareToast(true);
        setTimeout(() => setShareToast(false), 3000);
      } catch (err) {
        alert('Product link copied to clipboard!');
      }
    }
  };

  const locProduct = product ? tProduct(product) : null;
  const productName = locProduct?.name || product?.name || '';
  const productDescription = locProduct?.description || locProduct?.short_description || product?.description || product?.short_description || '';
  const categoryName = product?.category ? tCategory(product.category.name) : '';

  return (
    <div className="min-h-screen bg-[#FDFBF7] py-4 px-3 sm:px-6 lg:px-8 space-y-8 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="text-[11px] text-neutral-500 flex items-center space-x-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
          <Link href={getLocalizedPath('/')} className="hover:text-[#B38548]">{t('nav.home', 'Home')}</Link>
          <span>/</span>
          <Link href={getLocalizedPath('/shop')} className="hover:text-[#B38548]">{t('nav.shop', 'Shop')}</Link>
          {product?.category?.name && (
            <>
              <span>/</span>
              <Link href={getLocalizedPath(`/women/${product.category.slug}`)} className="hover:text-[#B38548]">
                {categoryName}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="font-semibold text-neutral-900">{productName}</span>
        </nav>

        {/* Product Viewer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
          
          <div className="lg:col-span-6 flex flex-col sm:flex-row gap-3 sm:gap-4 items-start w-full">
            <div
              className="relative w-full order-1 sm:order-2 flex-1 max-w-md sm:max-w-lg aspect-4/5 max-h-[460px] sm:max-h-[500px] bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EFE6D8] shadow-xs group mx-auto sm:mx-0 cursor-zoom-in"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <Image
                src={hoveredColorImage || selectedImage || displayImages[0]}
                alt={`${productName} - ${selectedColor || 'Main View'}`}
                fill
                priority
                className={`object-cover transition-transform duration-150 ease-out origin-center pointer-events-none ${
                  isZoomed ? 'scale-[2.4] cursor-crosshair' : 'scale-100'
                }`}
                style={
                  isZoomed
                    ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      }
                    : undefined
                }
              />

              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-neutral-900 text-white text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider z-10 pointer-events-none">
                NEW
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const res = wishlistService.toggleWishlist(product);
                  setIsWishlisted(res.isWishlisted);
                }}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2.5 bg-white/90 hover:bg-white text-neutral-700 hover:text-rose-600 rounded-full shadow-sm transition-all z-20"
                title="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
              </button>

              {/* Hover Zoom Indicator Hint */}
              <span className="absolute bottom-3 right-3 bg-neutral-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1 opacity-90 group-hover:opacity-0 transition-opacity pointer-events-none z-10 shadow-xs">
                <span>🔍 Hover to Zoom</span>
              </span>
            </div>

            <div className="order-2 sm:order-1 flex flex-row sm:flex-col gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-y-auto shrink-0 w-full sm:w-auto max-h-none sm:max-h-[500px] py-1 px-0.5 scrollbar-thin">
              {displayImages.map((img, idx) => {
                const isSelected = (selectedImage || displayImages[0]) === img;
                const isColorMatched = colorSpecificImages.includes(img);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    onMouseEnter={() => setSelectedImage(img)}
                    className={`relative w-14 h-18 sm:w-16 sm:h-22 rounded-xl sm:rounded-2xl overflow-hidden border-2 transition-all shrink-0 bg-neutral-100 shadow-2xs ${
                      isSelected
                        ? 'border-[#B38548] ring-2 ring-[#B38548]/30 scale-102 shadow-sm'
                        : isColorMatched
                        ? 'border-neutral-300 opacity-90 hover:opacity-100 hover:border-neutral-500'
                        : 'border-[#EFE6D8] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt={`${product.name} detail view ${idx + 1}`} fill className="object-cover" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 max-w-xl space-y-5 sm:space-y-6">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-medium tracking-tight">
                {productName}
              </h1>

              {product.rating !== undefined && Number(product.rating) > 0 && (
                <div className="flex items-center space-x-3 mt-2 text-xs text-neutral-600">
                  <div className="flex items-center text-amber-500">
                    <Star className="w-4 h-4 fill-amber-500" />
                    <span className="font-bold text-neutral-900 ml-1">{Number(product.rating).toFixed(1)}</span>
                    <span className="text-neutral-400 ml-1">({product.review_count || 0} Reviews)</span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2 border-b border-neutral-200 pb-4">
              <div className="flex items-baseline space-x-2">
                {mrp > price && (
                  <span className="text-rose-600 font-extrabold text-xl sm:text-2xl">
                    -{Math.round(((mrp - price) / mrp) * 100)}%
                  </span>
                )}
                <span className="font-sans font-black text-2xl sm:text-3xl text-neutral-900">
                  ₹{price.toLocaleString('en-IN')}
                </span>
              </div>

              {mrp > price && (
                <div className="text-xs text-neutral-500 font-medium">
                  M.R.P.: <span className="line-through text-neutral-400">₹{mrp.toLocaleString('en-IN')}</span>
                </div>
              )}

              <p className="text-xs font-semibold text-neutral-700">Inclusive of all taxes</p>

              <div>
                <div className="inline-flex items-center space-x-2 bg-[#FAF3E7] border border-[#E8DEC8] rounded-xl px-3.5 py-2.5 text-xs text-[#7A6240] mt-2 max-w-full">
                  <Sparkles className="w-4 h-4 text-[#B38548] shrink-0" />
                  <span>Get it for <strong>₹{Math.round(price * 0.9).toLocaleString('en-IN')}</strong> with 10% Off On Prepaid Orders</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-neutral-900 block uppercase tracking-wider">
                  Colour: <span className="text-neutral-900 font-extrabold">{selectedColor}</span>
                </label>
              </div>

              <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
                {colorOptions.map((c) => {
                  const isSelected = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        setSelectedColor(c.name);
                        if (c.image) setSelectedImage(c.image);
                        setHoveredColorImage(null);
                      }}
                      onMouseEnter={() => {
                        if (c.image) setHoveredColorImage(c.image);
                      }}
                      onMouseLeave={() => setHoveredColorImage(null)}
                      className={`relative shrink-0 w-20 sm:w-24 flex flex-col items-center bg-white rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-neutral-900 ring-1 ring-neutral-900 shadow-sm'
                          : 'border-neutral-300 hover:border-neutral-500'
                      }`}
                    >
                      <div className="relative w-full aspect-3/4 bg-neutral-100 overflow-hidden">
                        {c.image ? (
                          <Image
                            src={c.image}
                            alt={`${product.name} in ${c.name}`}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-neutral-200 text-neutral-500 text-[10px] font-bold p-1 text-center">
                            {c.name}
                          </div>
                        )}
                        <span
                          className="absolute top-1 right-1 w-3 h-3 rounded-full border border-white shadow-xs"
                          style={{ backgroundColor: c.code }}
                          title={c.name}
                        />
                      </div>

                      <div className="p-1.5 flex flex-col items-center w-full bg-white text-center border-t border-neutral-100 leading-tight">
                        <span className="text-[11px] font-extrabold text-neutral-900">
                          ₹{c.price.toLocaleString('en-IN')}
                        </span>
                        {c.mrp > c.price && (
                          <span className="text-[9px] text-neutral-400 line-through">
                            ₹{c.mrp.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-neutral-900">
                  {sizingConfig.label}: {selectedSize && <span className="text-[#B38548] font-bold">{selectedSize}</span>}
                </label>
                {sizingConfig.hasSizeGuide && (
                  <button
                    type="button"
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-[#B38548] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>What&apos;s My Size?</span>
                  </button>
                )}
              </div>

              {sizingConfig.sizeType === 'one_size' || (availableSizes.length === 1 && (availableSizes[0] === 'One Size' || availableSizes[0] === 'Free Size')) ? (
                <div className="py-2.5 px-4 bg-[#FAF3E7] border border-[#EFE6D8] rounded-xl text-xs font-bold text-[#B38548] inline-block shadow-2xs">
                  One Size (Standard)
                </div>
              ) : (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {availableSizes.map((s) => {
                  const matchingVar = product.variants?.find((v) => v.color === selectedColor && v.size === s);
                  const isSelected = selectedSize === s;
                  const varOutOfStock = matchingVar ? matchingVar.stock <= 0 : false;

                    return (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`relative py-2.5 text-xs font-bold rounded-xl border transition-all ${
                          isSelected
                            ? 'border-[#B38548] bg-[#FAF3E7] text-[#B38548] shadow-xs'
                            : varOutOfStock
                            ? 'border-neutral-200 bg-neutral-100 text-neutral-400 opacity-70 line-through'
                            : 'border-[#EFE6D8] bg-white text-neutral-700 hover:border-neutral-400'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              )}

              {isOutOfStock && (
                <div className="space-y-3 pt-1">
                  <p className="text-xs font-bold text-rose-600">
                    ⚠️ This Color ({selectedColor}) and Size ({selectedSize}) combination is currently Out of Stock.
                  </p>
                  
                  <div className="bg-[#FAF4EB] border border-[#EFE6D8] rounded-2xl p-4 space-y-3">
                    <div className="flex items-center space-x-2 text-neutral-900">
                      <Bell className="w-4 h-4 text-[#B38548] shrink-0" />
                      <span className="font-bold text-xs">Notify Me When Available</span>
                    </div>
                    <p className="text-[11px] text-neutral-600">
                      Enter your email address and we&apos;ll notify you immediately when this jewellery piece is restocked.
                    </p>
                    {notifySubmitted ? (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold text-center">
                        ✓ Subscription received! We&apos;ll alert you as soon as it is back in stock.
                      </div>
                    ) : (
                      <form onSubmit={handleNotifySubscribe} className="flex gap-2">
                        <input
                          type="email"
                          required
                          value={notifyEmail}
                          onChange={(e) => setNotifyEmail(e.target.value)}
                          placeholder="your.email@example.com"
                          className="flex-1 px-3 py-2 border border-[#E8DEC8] rounded-xl text-xs bg-white focus:outline-none focus:border-[#B38548]"
                        />
                        <button
                          type="submit"
                          disabled={isSubmittingNotify}
                          className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs rounded-xl shrink-0"
                        >
                          {isSubmittingNotify ? 'Submitting...' : 'Notify Me'}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white border border-[#EFE6D8] rounded-2xl p-4 space-y-2 text-xs text-neutral-600">
              <div className="flex items-center space-x-2">
                <Truck className="w-4 h-4 text-[#B38548]" />
                <span>Estimated Delivery: <strong>24 - 48 Hours | Free Delivery Above ₹2,000</strong></span>
              </div>
              <div className="flex items-center space-x-2">
                <RotateCcw className="w-4 h-4 text-[#B38548]" />
                <span>7-day hassle-free return & exchange policy</span>
              </div>
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-[#B38548]" />
                <span>Prepaid & Cash on Delivery Available</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`py-3.5 px-4 font-sans font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 ${
                    isOutOfStock
                      ? 'bg-neutral-300 text-neutral-500 cursor-not-allowed shadow-none'
                      : 'bg-[#B38548] hover:bg-[#966C32] text-white'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isOutOfStock ? t('product.out_of_stock', 'OUT OF STOCK') : t('product.add_to_cart', 'ADD TO BAG')}</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className={`py-3.5 px-4 font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all ${
                    isOutOfStock
                      ? 'bg-neutral-100 border border-neutral-300 text-neutral-400 cursor-not-allowed'
                      : 'bg-white border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white'
                  }`}
                >
                  {t('product.buy_now', 'BUY NOW')}
                </button>
              </div>

              <div className="flex justify-center space-x-6 text-xs text-neutral-500 pt-2">
                <button
                  onClick={() => {
                    const res = wishlistService.toggleWishlist(product);
                    setIsWishlisted(res.isWishlisted);
                  }}
                  className={`flex items-center space-x-1 hover:text-neutral-900 transition-colors ${
                    isWishlisted ? 'text-rose-600 font-bold' : ''
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
                  <span>{isWishlisted ? t('product.saved_wishlist', 'Saved in Wishlist') : t('nav.wishlist', 'Add to Wishlist')}</span>
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center space-x-1 hover:text-neutral-900 transition-colors"
                >
                  <Share2 className="w-4 h-4 text-neutral-700" />
                  <span>{t('product.share', 'Share')}</span>
                </button>
              </div>
            </div>

            {addedToast && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{t('product.added_to_cart', 'Added to your bag successfully!')}</span>
              </div>
            )}

            {shareToast && (
              <div className="bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>Product link copied to clipboard!</span>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-[#EFE6D8] pt-10 space-y-8">
          <div className="flex border-b border-[#EFE6D8] space-x-8 text-xs font-bold uppercase tracking-wider text-neutral-500 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === 'description' ? 'border-[#B38548] text-[#B38548]' : 'border-transparent hover:text-neutral-800'}`}
            >
              {t('product.description', 'DESCRIPTION')}
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === 'details' ? 'border-[#B38548] text-[#B38548]' : 'border-transparent hover:text-neutral-800'}`}
            >
              {t('product.specifications', 'DETAILS')}
            </button>
            <button
              onClick={() => setActiveTab('size_fit')}
              className={`pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === 'size_fit' ? 'border-[#B38548] text-[#B38548]' : 'border-transparent hover:text-neutral-800'}`}
            >
              {t('product.size_guide', 'SIZE & FIT')}
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === 'shipping' ? 'border-[#B38548] text-[#B38548]' : 'border-transparent hover:text-neutral-800'}`}
            >
              {t('product.free_shipping', 'SHIPPING & RETURNS')}
            </button>
            <button
              onClick={() => {
                setActiveTab('reviews');
                document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === 'reviews' ? 'border-[#B38548] text-[#B38548]' : 'border-transparent hover:text-neutral-800'}`}
            >
              {t('product.reviews_title', 'REVIEWS')} ({product.review_count || 0})
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-neutral-700 leading-relaxed">
            <div>
              {activeTab === 'description' && (
                <div className="space-y-4">
                  <p>
                    {productDescription || `Elevate your wardrobe with our signature ${productName}. Handcrafted anti-tarnish premium jewellery for timeless elegance.`}
                  </p>
                  <ul className="space-y-2 list-disc list-inside font-medium text-neutral-800">
                    <li>{t('product.bullet_craftsmanship', 'Authentic ARILHA Craftsmanship & Design')}</li>
                    <li>{t('product.bullet_anti_tarnish', 'Premium Anti-Tarnish & Waterproof Quality')}</li>
                    <li>{t('product.bullet_occasions', 'Designed for Celebrations, Festive & Everyday Wear')}</li>
                    <li>{t('product.bullet_durable', 'Durable Plating & Intricate Handcrafted Finish')}</li>
                  </ul>
                </div>
              )}

              {activeTab === 'details' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 p-3 bg-white border border-[#EFE6D8] rounded-2xl text-xs">
                    <span className="font-bold text-neutral-400 uppercase text-[10px]">Product Code / SKU</span>
                    <span className="font-bold text-neutral-900">{product.sku || `ARL-${product.id}`}</span>

                    <span className="font-bold text-neutral-400 uppercase text-[10px]">Brand</span>
                    <span className="font-bold text-neutral-900">ARILHA</span>

                    <span className="font-bold text-neutral-400 uppercase text-[10px]">Category</span>
                    <span className="font-bold text-neutral-900">{categoryName || 'Jewellery'}</span>

                    <span className="font-bold text-neutral-400 uppercase text-[10px]">{t('product.care', 'Care')}</span>
                    <span className="font-bold text-neutral-900">{t('product.care_detail', 'Anti-Tarnish | Wipe with soft cloth')}</span>

                    <span className="font-bold text-neutral-400 uppercase text-[10px]">Country of Origin</span>
                    <span className="font-bold text-neutral-900">India</span>
                  </div>
                </div>
              )}

              {activeTab === 'size_fit' && (
                <div className="space-y-3">
                  <p className="font-semibold text-neutral-800 text-xs">
                    Sizing System: <span className="font-bold text-[#B38548]">{sizingConfig.label}</span>
                  </p>
                  <div className="p-4 bg-white border border-[#EFE6D8] rounded-2xl space-y-3">
                    <span className="font-bold text-neutral-900 text-xs block">ARILHA Jewellery Size &amp; Fit Guidance</span>
                    <p className="text-xs text-neutral-600">
                      Crafted for comfort and elegance. If you are unsure of your ring, bracelet, or chain measurement, use our official Jewellery Size Guide.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSizeGuideOpen(true)}
                      className="px-4 py-2 bg-[#FAF3E7] hover:bg-[#F5E8D4] text-[#B38548] font-bold text-xs rounded-xl border border-[#EFE6D8] transition-colors flex items-center space-x-2"
                    >
                      <Ruler className="w-4 h-4" />
                      <span>Open Sizing Guide Chart</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-3">
                  <div className="p-3.5 bg-[#FAF4EB] border border-[#EFE6D8] rounded-2xl space-y-2 text-xs">
                    <div className="flex items-center space-x-2 text-neutral-900 font-bold">
                      <Truck className="w-4 h-4 text-[#B38548]" />
                      <span>{t('product.free_shipping', 'Dispatch & Delivery')}</span>
                    </div>
                    <p className="text-neutral-600">{t('product.cod_available', 'Dispatched within 24-48 hours across India.')}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dedicated Product Reviews & Ratings Section */}
        <ProductReviewsSection productId={product.id} productName={productName} />

        {relatedProducts.length > 0 && (
          <div className="border-t border-[#EFE6D8] pt-10 space-y-6">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900">
              {t('product.related_products', 'You May Also Like')}
            </h2>
            <ProductGrid products={relatedProducts} />
          </div>
        )}

      </div>

      <JewellerySizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        productType={sizingConfig.productType}
      />
    </div>
  );
}
