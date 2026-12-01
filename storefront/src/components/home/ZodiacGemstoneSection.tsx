'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  RotateCw,
  ShoppingBag,
  ArrowRight,
  Heart,
  CheckCircle2,
  Gem,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import zodiacData from '@/data/zodiacData.json';
import { ZodiacWheelSvg } from './ZodiacWheelSvg';

// Vedic Astrology & Metaphysical Metadata for Deeper Stone Analysis
const ZODIAC_METAPHYSICAL: Record<
  string,
  { vedic: string; chakra: string; planetHindi: string; metal: string }
> = {
  aries: {
    vedic: 'Mesha (मेष)',
    chakra: 'Crown & Third Eye',
    planetHindi: 'Mangal (Mars)',
    metal: 'Yellow Gold / Copper',
  },
  taurus: {
    vedic: 'Vrishabha (वृषभ)',
    chakra: 'Heart (Anahata)',
    planetHindi: 'Shukra (Venus)',
    metal: 'Yellow Gold / Silver',
  },
  gemini: {
    vedic: 'Mithuna (मिथुन)',
    chakra: 'Throat & Sacral',
    planetHindi: 'Budha (Mercury)',
    metal: 'White Gold / Silver',
  },
  cancer: {
    vedic: 'Karka (कर्क)',
    chakra: 'Heart & Solar Plexus',
    planetHindi: 'Chandra (Moon)',
    metal: 'Silver / Platinum',
  },
  leo: {
    vedic: 'Simha (सिंह)',
    chakra: 'Solar Plexus (Manipura)',
    planetHindi: 'Surya (Sun)',
    metal: 'Yellow Gold',
  },
  virgo: {
    vedic: 'Kanya (कन्या)',
    chakra: 'Throat & Crown',
    planetHindi: 'Budha (Mercury)',
    metal: 'White Gold / Gold',
  },
  libra: {
    vedic: 'Tula (तुला)',
    chakra: 'Heart & Sacral',
    planetHindi: 'Shukra (Venus)',
    metal: 'Rose Gold / Platinum',
  },
  scorpio: {
    vedic: 'Vrishchika (वृश्चिक)',
    chakra: 'Solar Plexus & Root',
    planetHindi: 'Mangal & Ketu',
    metal: 'Yellow Gold / Copper',
  },
  sagittarius: {
    vedic: 'Dhanu (धनु)',
    chakra: 'Third Eye & Throat',
    planetHindi: 'Guru (Jupiter)',
    metal: 'Yellow Gold / Brass',
  },
  capricorn: {
    vedic: 'Makara (मकर)',
    chakra: 'Root (Muladhara)',
    planetHindi: 'Shani (Saturn)',
    metal: 'White Gold / Silver',
  },
  aquarius: {
    vedic: 'Kumbha (कुंभ)',
    chakra: 'Throat (Vishuddha)',
    planetHindi: 'Shani & Rahu',
    metal: 'Platinum / Silver',
  },
  pisces: {
    vedic: 'Meena (मीन)',
    chakra: 'Crown & Heart',
    planetHindi: 'Guru (Jupiter)',
    metal: 'Yellow Gold / Silver',
  },
};

export const ZodiacGemstoneSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0); // Default to Aries (index 0)
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [wishlistItems, setWishlistItems] = useState<Set<string>>(new Set());
  const [tappedStoneEffect, setTappedStoneEffect] = useState<number | null>(null);
  const [cardTransition, setCardTransition] = useState(false);

  // References
  const wheelRefDesktop = useRef<HTMLDivElement>(null);
  const wheelRefMobile = useRef<HTMLDivElement>(null);
  const detailsCardRef = useRef<HTMLDivElement>(null);
  const jewelleryScrollDesktopRef = useRef<HTMLDivElement>(null);
  const jewelleryScrollMobileRef = useRef<HTMLDivElement>(null);
  const pillsContainerRef = useRef<HTMLDivElement>(null);
  const activePillRef = useRef<HTMLButtonElement>(null);

  // Pointer drag tracking refs to distinguish true drag from tap/click
  const pointerStateRef = useRef<{
    startX: number;
    startY: number;
    startTime: number;
    startAngle: number;
    startRotation: number;
    hasMoved: boolean;
  }>({
    startX: 0,
    startY: 0,
    startTime: 0,
    startAngle: 0,
    startRotation: 0,
    hasMoved: false,
  });

  const currentSign = zodiacData[selectedIndex] || zodiacData[0];
  const metaphysical = ZODIAC_METAPHYSICAL[currentSign.id] || {
    vedic: currentSign.name,
    chakra: 'Crown',
    planetHindi: currentSign.planet,
    metal: 'Yellow Gold',
  };

  // Smoothly rotate to a specific zodiac sign taking the shortest circular path
  const selectSign = useCallback((index: number, triggeredByTap = false) => {
    setSelectedIndex(index);
    setCardTransition(true);
    setTimeout(() => setCardTransition(false), 300);

    if (triggeredByTap) {
      setTappedStoneEffect(index);
      setTimeout(() => setTappedStoneEffect(null), 800);
    }

    // Target angle for sign index to be at 12 o'clock (0 deg)
    const desiredBase = -index * 30;
    setRotationAngle((currentRot) => {
      const diff = (((desiredBase - currentRot) % 360) + 540) % 360 - 180;
      return currentRot + diff;
    });
  }, []);

  // Auto-scroll the active pill into view smoothly when selection changes
  useEffect(() => {
    if (activePillRef.current && pillsContainerRef.current) {
      activePillRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [selectedIndex]);

  const handleNext = useCallback(() => {
    const nextIdx = (selectedIndex + 1) % zodiacData.length;
    selectSign(nextIdx, true);
  }, [selectedIndex, selectSign]);

  const handlePrev = useCallback(() => {
    const prevIdx = (selectedIndex - 1 + zodiacData.length) % zodiacData.length;
    selectSign(prevIdx, true);
  }, [selectedIndex, selectSign]);

  // Pointer / Touch drag handling for the celestial wheel
  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    isMobile: boolean
  ) => {
    const el = isMobile ? wheelRefMobile.current : wheelRefDesktop.current;
    if (!el) return;

    el.setPointerCapture(e.pointerId);
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const angleRad = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    const angleDeg = angleRad * (180 / Math.PI);

    pointerStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startTime: Date.now(),
      startAngle: angleDeg,
      startRotation: rotationAngle,
      hasMoved: false,
    };
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>,
    isMobile: boolean
  ) => {
    const state = pointerStateRef.current;
    if (state.startTime === 0) return;

    const el = isMobile ? wheelRefMobile.current : wheelRefDesktop.current;
    if (!el) return;

    const moveDist = Math.hypot(e.clientX - state.startX, e.clientY - state.startY);

    if (moveDist > 7) {
      if (!isDragging) setIsDragging(true);
      state.hasMoved = true;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const angleRad = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      const angleDeg = angleRad * (180 / Math.PI);

      const delta = angleDeg - state.startAngle;
      setRotationAngle(state.startRotation + delta);
    }
  };

  const handlePointerUp = (
    e: React.PointerEvent<HTMLDivElement>,
    isMobile: boolean
  ) => {
    const state = pointerStateRef.current;
    const el = isMobile ? wheelRefMobile.current : wheelRefDesktop.current;

    if (el) {
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // Pointer was already released
      }
    }

    const duration = Date.now() - state.startTime;
    const moveDist = Math.hypot(e.clientX - state.startX, e.clientY - state.startY);

    if (!state.hasMoved && moveDist < 8 && duration < 500 && el) {
      setIsDragging(false);
      state.startTime = 0;

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const distFromCenter = Math.hypot(e.clientX - cx, e.clientY - cy);

      if (distFromCenter > 25) {
        const angleRad = Math.atan2(e.clientY - cy, e.clientX - cx);
        const angleDeg = angleRad * (180 / Math.PI);
        const clockAngle = (angleDeg + 90 + 360) % 360;
        const wheelAngle = (clockAngle - (rotationAngle % 360) + 360) % 360;
        const tappedIdx = Math.round(wheelAngle / 30) % 12;

        selectSign(tappedIdx, true);

        if (isMobile && detailsCardRef.current) {
          detailsCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return;
      }
    }

    if (state.hasMoved) {
      setIsDragging(false);
      state.startTime = 0;

      setRotationAngle((currentRot) => {
        const snapped = Math.round(currentRot / 30) * 30;
        const normalized = ((-snapped / 30) % 12 + 12) % 12;
        const targetIdx = Math.round(normalized) % 12;
        setSelectedIndex(targetIdx);
        return snapped;
      });
    }

    state.startTime = 0;
  };

  // Smooth scroll helper for Associated Jewellery cards
  const scrollJewellery = (direction: 'left' | 'right', isMobile: boolean) => {
    const container = isMobile
      ? jewelleryScrollMobileRef.current
      : jewelleryScrollDesktopRef.current;
    if (!container) return;

    const scrollAmount = isMobile ? 160 : 220;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  // Toggle wishlist for jewellery item
  const toggleWishlist = (e: React.MouseEvent, item: { id: string; name: string }) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlistItems((prev) => {
      const next = new Set(prev);
      if (next.has(item.id)) {
        next.delete(item.id);
        setToastMessage(`Removed ${item.name} from wishlist`);
      } else {
        next.add(item.id);
        setToastMessage(`Saved ${item.name} to wishlist! ❤️`);
      }
      return next;
    });
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <section className="relative w-full bg-[#F4F3EA] pt-8 sm:pt-12 pb-12 sm:pb-16 overflow-hidden select-none">
      {/* Desktop Celestial Background Image */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <Image
          src="/images/zodiac/zodiac_bg_desktop.jpg"
          alt="Celestial Zodiac Background"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Mobile Celestial Background Image */}
      <div className="lg:hidden absolute inset-0 pointer-events-none">
        <Image
          src="/images/zodiac/zodiac_bg_mobile.jpg"
          alt="Celestial Zodiac Background"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-20 sm:bottom-8 right-4 sm:right-8 z-50 bg-[#243E29] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-2.5 text-xs font-medium border border-[#D4AF37]/60 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Section Header */}
        <div className="text-center space-y-1.5 mb-7 sm:mb-10">
          <div className="flex items-center justify-center space-x-3 text-[#4A5E4D]">
            <span className="w-8 sm:w-16 h-[1px] bg-[#C5A96C]/60" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-sans font-semibold text-[#3C5340]">
              DISCOVER YOUR COSMIC GEM
            </span>
            <span className="w-8 sm:w-16 h-[1px] bg-[#C5A96C]/60" />
          </div>

          <h2 className="cardo-regular text-3xl sm:text-4xl lg:text-[42px] text-[#223928] tracking-tight font-normal leading-tight">
            Explore the Zodiac Wheel
          </h2>
          <p className="text-xs sm:text-sm text-[#4F5D4E] font-sans max-w-xl mx-auto leading-relaxed">
            Rotate, tap any gemstone to reveal your cosmic birthstone and its celestial powers.
          </p>
        </div>

        {/* =========================================================================
            DESKTOP 3-COLUMN LAYOUT (Forest Green & Gold Celestial Theme)
           ========================================================================= */}
        <div className="hidden lg:grid grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* LEFT COLUMN: 3 Framed Guidance Cards */}
          <div className="col-span-3 flex flex-col gap-4 pt-6">
            {/* Card 1: Rotate the Wheel */}
            <div className="relative bg-[#FBF9F2]/95 rounded-2xl border border-[#DFD2B8] p-5 shadow-xs hover:border-[#C5A96C] transition-all">
              <div className="w-9 h-9 rounded-full bg-[#F4F1E5] border border-[#DFD2B8] flex items-center justify-center text-[#2E4D34] mb-3">
                <RotateCw className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-[15px] font-semibold text-[#223928] mb-1">
                Rotate the Wheel
              </h3>
              <p className="text-xs text-[#5B6859] leading-relaxed">
                Swipe, drag, or tap any sign to explore the celestial signs.
              </p>
            </div>

            {/* Card 2: Discover Your Stone */}
            <div className="relative bg-[#FBF9F2]/95 rounded-2xl border border-[#DFD2B8] p-5 shadow-xs hover:border-[#C5A96C] transition-all">
              <div className="w-9 h-9 rounded-full bg-[#F4F1E5] border border-[#DFD2B8] flex items-center justify-center text-[#2E4D34] mb-3">
                <Gem className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-[15px] font-semibold text-[#223928] mb-1">
                Discover Your Stone
              </h3>
              <p className="text-xs text-[#5B6859] leading-relaxed">
                Learn about your ruling Vedic planet, chakra, and birthstone.
              </p>
            </div>

            {/* Card 3: Shop the Collection */}
            <div className="relative bg-[#FBF9F2]/95 rounded-2xl border border-[#DFD2B8] p-5 shadow-xs hover:border-[#C5A96C] transition-all">
              <div className="w-9 h-9 rounded-full bg-[#F4F1E5] border border-[#DFD2B8] flex items-center justify-center text-[#2E4D34] mb-3">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-[15px] font-semibold text-[#223928] mb-1">
                Shop the Collection
              </h3>
              <p className="text-xs text-[#5B6859] leading-relaxed">
                Find handcrafted jewellery inspired by your zodiac gemstone.
              </p>
            </div>
          </div>

          {/* CENTER COLUMN: Forest Green & Gold Astrolabe Wheel + Controls */}
          <div className="col-span-5 flex flex-col items-center justify-center">
            <div
              ref={wheelRefDesktop}
              onPointerDown={(e) => handlePointerDown(e, false)}
              onPointerMove={(e) => handlePointerMove(e, false)}
              onPointerUp={(e) => handlePointerUp(e, false)}
              onPointerCancel={(e) => handlePointerUp(e, false)}
              className="relative flex items-center justify-center cursor-grab active:cursor-grabbing touch-none select-none"
            >
              <ZodiacWheelSvg
                signs={zodiacData}
                selectedIndex={selectedIndex}
                rotationAngle={rotationAngle}
                isDragging={isDragging}
                tappedStoneEffect={tappedStoneEffect}
                onSelectSign={(idx) => selectSign(idx, true)}
                size={400}
                isMobile={false}
              />
            </div>

            {/* Wheel Control Strip: < [ 🔄 Tap or Drag to Rotate ] > */}
            <div className="flex items-center space-x-2.5 mt-4">
              <button
                onClick={handlePrev}
                className="w-7 h-7 rounded-full bg-[#FBF9F2] border border-[#DFD2B8] hover:border-[#2E4D34] text-[#2E4D34] flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
                title="Previous Sign"
                aria-label="Previous Sign"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={handleNext}
                className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-[#2E4D34] hover:bg-[#233D28] text-white text-xs font-medium shadow-sm transition-all hover:scale-105 cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5 text-[#E8D08C]" />
                <span>Tap or Drag to Rotate</span>
              </button>

              <button
                onClick={handleNext}
                className="w-7 h-7 rounded-full bg-[#FBF9F2] border border-[#DFD2B8] hover:border-[#2E4D34] text-[#2E4D34] flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
                title="Next Sign"
                aria-label="Next Sign"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* 12 Zodiac Sign Pill Chips */}
            <div
              ref={pillsContainerRef}
              className="mt-4 flex flex-wrap items-center justify-center gap-1.5 max-w-md py-1"
            >
              {zodiacData.map((sign, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <button
                    key={sign.id}
                    ref={isSelected ? activePillRef : null}
                    onClick={() => selectSign(idx, true)}
                    className={`px-2.5 py-1 rounded-full text-[11px] transition-all flex items-center space-x-1 border shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#2E4D34] text-white border-[#2E4D34] shadow-xs scale-105'
                        : 'bg-[#F8F3E4] text-[#2E4032] border-[#DFD2B8] hover:bg-[#EFE7D1] hover:border-[#B89B5E]'
                    }`}
                  >
                    <span className="text-xs">{sign.symbol}</span>
                    <span className="font-medium">{sign.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Dynamic Gemstone Discovery Card */}
          <div className="col-span-4" ref={detailsCardRef}>
            <div
              className={`bg-[#FBF9F2]/95 backdrop-blur-md rounded-3xl border border-[#DFD2B8] p-5 shadow-md relative flex flex-col justify-between transition-opacity duration-300 ${
                cardTransition ? 'opacity-80' : 'opacity-100'
              }`}
            >
              {/* Inner Decorative Gold Hairline Frame */}
              <div className="absolute inset-2 rounded-[20px] border border-[#E8DEC7] pointer-events-none" />

              <div className="relative z-10">
                {/* Top Row: Vedic Name & Element Pill */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-serif italic text-[#4F5D4E] font-medium">
                    {metaphysical.vedic}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-[#EFECE0] border border-[#D4C8AA] text-[11px] font-semibold text-[#2E4D34] flex items-center space-x-1">
                    <span className="text-[#B8903D]">★</span>
                    <span>{currentSign.element} Element</span>
                  </span>
                </div>

                {/* Large Centered Floating Gemstone Specimen */}
                <div className="flex justify-center my-2">
                  <div
                    className="relative w-36 h-28 flex items-center justify-center transition-all duration-500"
                    style={{
                      filter: `drop-shadow(0 10px 18px ${currentSign.glowColor || 'rgba(46,77,52,0.28)'})`,
                    }}
                  >
                    <Image
                      src={`/images/zodiac/gems_clean/${currentSign.gemstoneFileName}`}
                      alt={currentSign.gemstone}
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                {/* Sign Glyph Box + Name + Dates */}
                <div className="flex items-center justify-center space-x-3 mt-1 mb-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F2EFE2] border border-[#DFD2B8] flex items-center justify-center text-2xl text-[#2E4D34] shrink-0">
                    {currentSign.symbol}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl xl:text-[28px] font-normal text-[#223928] leading-none">
                      {currentSign.name}
                    </h3>
                    <span className="text-[11px] text-[#647062] font-sans tracking-wide mt-1 block">
                      {currentSign.dates}
                    </span>
                  </div>
                </div>

                {/* Personality Aura Sentence */}
                <p className="text-xs text-[#4A5749] leading-relaxed text-center px-1">
                  {currentSign.personality}
                </p>

                {/* 2x2 Info Grid: Gemstone | Qualities / Ruling Planet | Chakra */}
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="bg-[#F4F0E2] border border-[#E3D8BE] rounded-xl px-3 py-2 flex items-center space-x-1.5">
                    <Gem className="w-3.5 h-3.5 text-[#2E4D34] shrink-0" />
                    <span className="text-xs font-semibold text-[#223928] truncate">
                      {currentSign.gemstone}
                    </span>
                  </div>
                  <div className="bg-[#F4F0E2] border border-[#E3D8BE] rounded-xl px-3 py-2 flex items-center justify-center">
                    <span className="text-[10px] text-[#4E5B4D] font-medium truncate">
                      {currentSign.qualities}
                    </span>
                  </div>
                  <div className="bg-[#F7F4E9] border border-[#E6DEC8] rounded-xl px-3 py-2">
                    <span className="text-[#788274] uppercase tracking-wider block font-bold text-[9px]">
                      RULING PLANET
                    </span>
                    <span className="text-[11px] font-semibold text-[#223928] line-clamp-1">
                      {metaphysical.planetHindi}
                    </span>
                  </div>
                  <div className="bg-[#F7F4E9] border border-[#E6DEC8] rounded-xl px-3 py-2">
                    <span className="text-[#788274] uppercase tracking-wider block font-bold text-[9px]">
                      CHAKRA RESONANCE
                    </span>
                    <span className="text-[11px] font-semibold text-[#2E4D34] line-clamp-1">
                      {metaphysical.chakra}
                    </span>
                  </div>
                </div>

                {/* WHY THIS STONE? */}
                <div className="mt-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#3B5940] block mb-0.5">
                    WHY THIS STONE?
                  </span>
                  <p className="text-[11px] text-[#525F50] leading-relaxed line-clamp-3">
                    {currentSign.whyThisStone}
                  </p>
                </div>

                {/* Associated Jewellery Section */}
                <div className="mt-3.5 pt-3 border-t border-[#E6DEC8]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif text-xs font-bold text-[#223928]">
                      Associated Jewellery
                    </span>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => scrollJewellery('left', false)}
                          className="p-1 rounded-full border border-[#DFD2B8] hover:bg-[#EFE7D1] text-[#2E4D34] transition-colors cursor-pointer"
                          title="Scroll Left"
                          aria-label="Scroll Left"
                        >
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => scrollJewellery('right', false)}
                          className="p-1 rounded-full border border-[#DFD2B8] hover:bg-[#EFE7D1] text-[#2E4D34] transition-colors cursor-pointer"
                          title="Scroll Right"
                          aria-label="Scroll Right"
                        >
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>

                      <Link
                        href={`/shop?gemstone=${encodeURIComponent(currentSign.gemstone)}`}
                        className="text-xs text-[#2E4D34] font-semibold hover:underline flex items-center space-x-0.5 ml-1"
                      >
                        <span>View All</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>

                  {/* 3 Product Cards Strip */}
                  <div
                    ref={jewelleryScrollDesktopRef}
                    className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-0.5"
                  >
                    {currentSign.jewellery.map((item) => {
                      const isWishlisted = wishlistItems.has(item.id);
                      return (
                        <Link
                          href={`/shop?gemstone=${encodeURIComponent(currentSign.gemstone)}`}
                          key={item.id}
                          className="group relative bg-[#F5F2E6] border border-[#E6DEC8] rounded-2xl p-2 flex flex-col items-center hover:border-[#B89B5E] hover:shadow-xs transition-all shrink-0 w-[104px] snap-start"
                        >
                          <button
                            onClick={(e) => toggleWishlist(e, item)}
                            className="absolute top-1.5 right-1.5 z-10 w-5 h-5 rounded-full bg-white/90 border border-[#E6DEC8] shadow-2xs flex items-center justify-center transition-transform hover:scale-110"
                            title="Save to Wishlist"
                            aria-label="Save to Wishlist"
                          >
                            <Heart
                              className={`w-3 h-3 ${
                                isWishlisted ? 'fill-red-500 text-red-500' : 'text-stone-400'
                              }`}
                            />
                          </button>

                          <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-1.5 bg-white">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>

                          <span className="text-[10px] font-serif font-medium text-[#223928] text-center line-clamp-1 w-full">
                            {item.title}
                          </span>
                          <span className="text-[10px] font-sans font-bold text-[#2E4D34] mt-0.5">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Explore Collection CTA Button */}
                <div className="mt-3.5">
                  <Link
                    href={`/shop?gemstone=${encodeURIComponent(currentSign.gemstone)}`}
                    className="w-full inline-flex items-center justify-center space-x-2 py-2.5 rounded-full bg-[#2E4D34] hover:bg-[#223B27] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-sm hover:shadow-md"
                  >
                    <span>Explore {currentSign.gemstone} Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            MOBILE DEVICE LAYOUT (Side-by-Side Wheel + Card matching reference)
           ========================================================================= */}
        <div className="lg:hidden flex flex-col gap-4">
          {/* Middle Row: Wheel on Left (col-span-5), Discovery Card on Right (col-span-7) */}
          <div className="grid grid-cols-12 gap-2.5 items-center">
            {/* Wheel Column on Mobile */}
            <div className="col-span-5 flex flex-col items-center justify-center">
              <div
                ref={wheelRefMobile}
                onPointerDown={(e) => handlePointerDown(e, true)}
                onPointerMove={(e) => handlePointerMove(e, true)}
                onPointerUp={(e) => handlePointerUp(e, true)}
                onPointerCancel={(e) => handlePointerUp(e, true)}
                className="relative flex items-center justify-center cursor-grab active:cursor-grabbing touch-none select-none"
              >
                <ZodiacWheelSvg
                  signs={zodiacData}
                  selectedIndex={selectedIndex}
                  rotationAngle={rotationAngle}
                  isDragging={isDragging}
                  tappedStoneEffect={tappedStoneEffect}
                  onSelectSign={(idx) => selectSign(idx, true)}
                  size={165}
                  isMobile={true}
                />
              </div>

              {/* Mobile Controls: < [ 🔄 Tap or Drag ] > */}
              <div className="flex items-center space-x-1 mt-2.5">
                <button
                  onClick={handlePrev}
                  className="p-1 rounded-full text-[#2E4D34]"
                  title="Previous Sign"
                  aria-label="Previous Sign"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={handleNext}
                  className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-[#2E4D34] text-white text-[9px] font-medium shadow-2xs"
                >
                  <RotateCw className="w-2.5 h-2.5 text-[#E8D08C]" />
                  <span>Tap or Drag</span>
                </button>

                <button
                  onClick={handleNext}
                  className="p-1 rounded-full text-[#2E4D34]"
                  title="Next Sign"
                  aria-label="Next Sign"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Column on Mobile: Compact Discovery Card */}
            <div className="col-span-7" ref={detailsCardRef}>
              <div
                className={`bg-[#FBF9F2]/95 rounded-2xl border border-[#DFD2B8] p-3 shadow-sm relative flex flex-col justify-between transition-opacity duration-300 ${
                  cardTransition ? 'opacity-80' : 'opacity-100'
                }`}
              >
                {/* Top Row: Vedic Name & Element Badge */}
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-serif italic text-[#4F5D4E] font-medium">
                    {metaphysical.vedic.split(' ')[0]}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#EFECE0] border border-[#D4C8AA] text-[9px] font-semibold text-[#2E4D34] flex items-center space-x-0.5">
                    <span className="text-[#B8903D]">★</span>
                    <span>{currentSign.element}</span>
                  </span>
                </div>

                {/* Glowing Gem + Symbol + Sign Name */}
                <div className="flex items-center space-x-2 mb-1">
                  <div
                    className="relative w-11 h-9 shrink-0 flex items-center justify-center"
                    style={{
                      filter: `drop-shadow(0 3px 8px ${currentSign.glowColor || 'rgba(46,77,52,0.25)'})`,
                    }}
                  >
                    <Image
                      src={`/images/zodiac/gems_clean/${currentSign.gemstoneFileName}`}
                      alt={currentSign.gemstone}
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div>
                    <div className="text-xl text-[#2E4D34] font-light leading-none">
                      {currentSign.symbol}
                    </div>
                    <h3 className="font-serif text-base font-normal text-[#223928] leading-tight">
                      {currentSign.name}
                    </h3>
                  </div>
                </div>

                {/* Dates */}
                <div className="text-[9px] text-[#647062] font-sans tracking-wide mb-1">
                  {currentSign.dates}
                </div>

                {/* Personality Sentence */}
                <p className="text-[9px] text-[#4A5749] leading-tight line-clamp-2 mb-1.5">
                  {currentSign.personality}
                </p>

                {/* Gemstone Tag Strip */}
                <div className="bg-[#F4F0E2] border border-[#E3D8BE] rounded-lg px-2 py-1 flex items-center justify-between text-[9px] mb-1.5">
                  <div className="flex items-center space-x-1 font-semibold text-[#223928]">
                    <Gem className="w-2.5 h-2.5 text-[#2E4D34] shrink-0" />
                    <span className="truncate max-w-[65px]">{currentSign.gemstone}</span>
                  </div>
                  <span className="text-[8px] text-[#4E5B4D] truncate max-w-[60px]">
                    {currentSign.qualities.split('•')[0]}
                  </span>
                </div>

                {/* WHY THIS STONE? */}
                <div>
                  <span className="text-[8px] uppercase font-bold tracking-wider text-[#3B5940] block">
                    WHY THIS STONE?
                  </span>
                  <p className="text-[9px] text-[#525F50] leading-tight line-clamp-3">
                    {currentSign.whyThisStone}
                  </p>
                </div>

                {/* View All link */}
                <div className="mt-1.5 flex justify-end">
                  <Link
                    href={`/shop?gemstone=${encodeURIComponent(currentSign.gemstone)}`}
                    className="text-[9px] text-[#2E4D34] font-semibold hover:underline flex items-center space-x-0.5"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section: 3 Associated Jewellery Cards with Left/Right Scroll Arrows */}
          <div className="w-full relative">
            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => scrollJewellery('left', true)}
                className="p-1 rounded-full bg-[#FBF9F2] border border-[#DFD2B8] text-[#2E4D34] shadow-2xs shrink-0"
                title="Previous Jewellery"
                aria-label="Previous Jewellery"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div
                ref={jewelleryScrollMobileRef}
                className="flex items-center gap-2 flex-1 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-1"
              >
                {currentSign.jewellery.map((item) => {
                  const isWishlisted = wishlistItems.has(item.id);
                  return (
                    <Link
                      href={`/shop?gemstone=${encodeURIComponent(currentSign.gemstone)}`}
                      key={item.id}
                      className="relative bg-[#FBF9F2] border border-[#DFD2B8] rounded-2xl p-2 flex flex-col items-center shadow-2xs shrink-0 w-[100px] sm:w-[110px] snap-start"
                    >
                      <button
                        onClick={(e) => toggleWishlist(e, item)}
                        className="absolute top-1.5 right-1.5 z-10 w-5 h-5 rounded-full bg-white/90 border border-[#E6DEC8] shadow-2xs flex items-center justify-center"
                        title="Save to Wishlist"
                        aria-label="Save to Wishlist"
                      >
                        <Heart
                          className={`w-3 h-3 ${
                            isWishlisted ? 'fill-red-500 text-red-500' : 'text-stone-400'
                          }`}
                        />
                      </button>

                      <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-1 bg-white">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain p-1"
                        />
                      </div>

                      <span className="text-[9px] font-serif font-medium text-[#223928] text-center line-clamp-1 w-full">
                        {item.title}
                      </span>
                      <span className="text-[9px] font-sans font-bold text-[#2E4D34]">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <button
                onClick={() => scrollJewellery('right', true)}
                className="p-1 rounded-full bg-[#FBF9F2] border border-[#DFD2B8] text-[#2E4D34] shadow-2xs shrink-0"
                title="Next Jewellery"
                aria-label="Next Jewellery"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Full-Width Button: Explore {Sign} Collection -> */}
          <div className="w-full">
            <Link
              href={`/shop?gemstone=${encodeURIComponent(currentSign.gemstone)}`}
              className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded-full bg-[#2E4D34] text-white text-xs font-semibold tracking-wide shadow-sm hover:bg-[#223B27] transition-all"
            >
              <span>Explore {currentSign.name} Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
