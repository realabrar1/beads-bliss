import React from 'react';
import { PromoPopupModal } from '@/components/home/PromoPopupModal';
import { HeroBannerFullMobile } from '@/components/home/HeroBannerFullMobile';
import { CircularCategories } from '@/components/home/CircularCategories';
import { ShopByCollection } from '@/components/home/ShopByCollection';
import { WhyShopWithUs } from '@/components/home/WhyShopWithUs';
import { NewArrivalsSection } from '@/components/home/NewArrivalsSection';
import { ZodiacGemstoneSection } from '@/components/home/ZodiacGemstoneSection';
import { SpiritualCollectionsSection } from '@/components/home/SpiritualCollectionsSection';
import { HealingBannerSection } from '@/components/home/HealingBannerSection';
import { FeaturedProductsSection } from '@/components/home/FeaturedProductsSection';
import { LifestyleCarousel } from '@/components/home/LifestyleCarousel';
import { WatchAndShopSection } from '@/components/home/WatchAndShopSection';
import { CustomerReviewsSection } from '@/components/home/CustomerReviewsSection';
import { NewsletterSection } from '@/components/home/NewsletterSection';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function PreviewMobileHeroPage() {
  return (
    <div className="w-full bg-[#FAF6F0] min-h-screen">
      {/* Promotional Welcome Modal */}
      <PromoPopupModal />

      {/* 1. Full-Screen Mobile Hero Banner Preview */}
      <HeroBannerFullMobile />

      {/* 2. Circular Jewellery Category Navigation (8 Badges) */}
      <CircularCategories />

      {/* 3. Shop by Collection (Curated Showcase Cards with Discount Badges) */}
      <ShopByCollection />

      {/* 4. Why Shop With Us Benefits Strip (4 Pillars + Peacock Feather Flourish) */}
      <WhyShopWithUs />

      {/* 5. New Arrivals (Responsive Grid + Stay in Style Lifestyle Banner) */}
      <NewArrivalsSection />

      {/* 6. Zodiac Gemstone Discovery Section (Rotatable 360° Astrological Wheel) */}
      <ZodiacGemstoneSection />

      {/* 7. Our Collections (Spiritual Gemstones & Healing Crystals Showcase) */}
      <SpiritualCollectionsSection />

      {/* 8. Nature's Healing Banner (100% Full-Width Panoramic Banner) */}
      <HealingBannerSection />

      {/* 9. Featured Products Section (Spiritual Crystals & Healing Items) */}
      <FeaturedProductsSection />

      {/* 10. For Every You Section (Curated Lifestyle Occasion Carousel) */}
      <LifestyleCarousel />

      {/* 11. Watch & Shop Reels Section */}
      <WatchAndShopSection />

      {/* 12. Customer Reviews / Google Reviews (4.8/5 Rating & Verified Testimonials) */}
      <CustomerReviewsSection />

      {/* 12. Newsletter Subscription (Join Our Jewellery Journey) */}
      <NewsletterSection />
    </div>
  );
}
