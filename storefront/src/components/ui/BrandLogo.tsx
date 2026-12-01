'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface BrandLogoProps {
  className?: string;
  variant?: 'header' | 'footer' | 'compact';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  variant = 'header',
  size,
  href = '/',
}) => {
  const isCompact = variant === 'compact' || size === 'sm';
  const isFooter = variant === 'footer';

  const content = (
    <div className={`flex items-center justify-center group cursor-pointer select-none ${className}`}>
      {/* Official BeadsBliss Wordmark Graphic */}
      <div
        className={`relative ${
          isCompact
            ? 'h-6 w-24'
            : isFooter
            ? 'h-8 sm:h-10 w-36 sm:w-48'
            : 'h-7 sm:h-8 md:h-9 w-32 sm:w-40 md:w-44'
        }`}
      >
        <Image
          src="/images/logo.png"
          alt="BeadsBliss"
          fill
          priority
          className="object-contain transition-opacity group-hover:opacity-85"
          sizes="(max-width: 640px) 140px, 200px"
        />
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
};
