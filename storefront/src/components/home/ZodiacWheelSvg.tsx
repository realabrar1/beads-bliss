'use client';

import React from 'react';
import Image from 'next/image';

export interface WheelSignItem {
  id: string;
  name: string;
  symbol: string;
  gemstone: string;
  gemstoneFileName: string;
  glowColor?: string;
}

interface ZodiacWheelSvgProps {
  signs: WheelSignItem[];
  selectedIndex: number;
  rotationAngle: number;
  isDragging: boolean;
  tappedStoneEffect: number | null;
  onSelectSign: (idx: number) => void;
  size?: number;
  isMobile?: boolean;
}

export const ZodiacWheelSvg: React.FC<ZodiacWheelSvgProps> = ({
  signs,
  selectedIndex,
  rotationAngle,
  isDragging,
  tappedStoneEffect,
  onSelectSign,
  size = 400,
  isMobile = false,
}) => {
  // Exact radial center of the 12 trapezoidal pockets on zodiac_wheel_forest_gold.png
  const gemRadiusPct = 30.9;
  const gemBoxSize = isMobile ? Math.round(size * 0.115) : 42;
  const activeSign = signs[selectedIndex] || signs[0];

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Top 12 o'clock Golden Pointer */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-30 pointer-events-none drop-shadow-md"
        style={{ top: isMobile ? -8 : -10 }}
      >
        <svg
          width={isMobile ? 22 : 28}
          height={isMobile ? 24 : 30}
          viewBox="0 0 30 32"
          fill="none"
        >
          <path
            d="M15 2C10.5817 2 7 5.58172 7 10C7 14.8 14 26 15 29C16 26 23 14.8 23 10C23 5.58172 19.4183 2 15 2Z"
            fill="url(#beadsGoldPointer)"
            stroke="#7A5A22"
            strokeWidth="1.2"
          />
          <circle cx="15" cy="10" r="4.2" fill="#FBF8EE" stroke="#8C6527" strokeWidth="1" />
          <defs>
            <linearGradient id="beadsGoldPointer" x1="7" y1="2" x2="23" y2="29" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFF0BA" />
              <stop offset="0.5" stopColor="#D4AF37" />
              <stop offset="1" stopColor="#8E6723" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Stationary Center Hub Displaying the Active Selected Gemstone */}
      {activeSign && (
        <div
          onClick={() => onSelectSign(selectedIndex)}
          title={`Active Stone: ${activeSign.gemstone} (${activeSign.name})`}
          className="absolute z-20 w-[26.5%] h-[26.5%] rounded-full flex items-center justify-center cursor-pointer border border-[#D4AF37]/60 shadow-inner transition-transform duration-300 hover:scale-105"
          style={{
            background: 'radial-gradient(circle, #FFFFFF 0%, #FAF5E6 70%, #EFE6CE 100%)',
          }}
        >
          <div
            className="relative w-[68%] h-[68%] flex items-center justify-center transition-all duration-500"
            style={{
              filter: `drop-shadow(0 4px 12px ${activeSign.glowColor || 'rgba(212,175,55,0.55)'})`,
            }}
          >
            <Image
              src={`/images/zodiac/gems_clean/${activeSign.gemstoneFileName}`}
              alt={activeSign.gemstone}
              fill
              className="object-contain"
              sizes="90px"
              priority
            />
          </div>
        </div>
      )}

      {/* Rotating Wheel Container */}
      <div
        className="relative w-full h-full flex items-center justify-center pointer-events-none"
        style={{
          transform: `rotate(${rotationAngle}deg)`,
          transition: isDragging ? 'none' : 'transform 0.75s cubic-bezier(0.18, 0.9, 0.22, 1)',
        }}
        suppressHydrationWarning
      >
        {/* Soft Ivory/Cream Backing behind transparent wheel compartments */}
        <div
          className="absolute inset-[4.5%] rounded-full shadow-[0_12px_32px_rgba(34,57,40,0.16)]"
          style={{
            background: 'radial-gradient(circle, #FFFDF8 0%, #FAF5E6 65%, #EFE6CE 100%)',
          }}
        />

        {/* Exact Ornate Forest Green & Gold Astrolabe Wheel Image */}
        <Image
          src="/images/zodiac/zodiac_wheel_forest_gold.png"
          alt="Explore the Zodiac Wheel"
          fill
          priority
          className="object-contain relative z-10"
          sizes="(max-width: 768px) 300px, 420px"
        />

        {/* 12 Interactive Real Gemstone Specimens Positioned Inside the 12 Compartments */}
        {signs.map((sign, idx) => {
          const angleDeg = idx * 30;
          const angleRad = ((angleDeg - 90) * Math.PI) / 180;
          const leftPct = 50 + gemRadiusPct * Math.cos(angleRad);
          const topPct = 50 + gemRadiusPct * Math.sin(angleRad);
          const isSelected = selectedIndex === idx;
          const isTapped = tappedStoneEffect === idx;

          return (
            <button
              key={sign.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectSign(idx);
              }}
              title={`${sign.name} — ${sign.gemstone}`}
              aria-label={`Select ${sign.name} (${sign.gemstone})`}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center pointer-events-auto cursor-pointer group/gem focus:outline-none"
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                width: gemBoxSize,
                height: gemBoxSize,
              }}
              suppressHydrationWarning
            >
              {/* Counter-rotated gemstone so it stays upright */}
              <div
                className={`relative w-full h-full transition-transform duration-300 ${
                  isSelected ? 'scale-115' : 'group-hover/gem:scale-115'
                }`}
                style={{
                  transform: `rotate(${-rotationAngle}deg)`,
                  filter: isSelected
                    ? `drop-shadow(0 0 8px ${sign.glowColor || 'rgba(212,175,55,0.75)'})`
                    : 'drop-shadow(0 2px 4px rgba(0,0,0,0.28))',
                }}
              >
                <Image
                  src={`/images/zodiac/gems_clean/${sign.gemstoneFileName}`}
                  alt={sign.gemstone}
                  fill
                  className="object-contain"
                  sizes="60px"
                />
              </div>

              {/* Active Golden Selection Halo */}
              {isSelected && (
                <span className="absolute -inset-1 rounded-full border-2 border-[#D4AF37] ring-2 ring-[#D4AF37]/35 animate-pulse pointer-events-none" />
              )}

              {/* Tap Ripple */}
              {isTapped && (
                <span className="absolute -inset-2 rounded-full bg-amber-400/40 ring-4 ring-amber-300/40 animate-ping pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
