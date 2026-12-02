'use client';

import React from 'react';
import { Globe } from 'lucide-react';

interface LanguageSelectorProps {
  compact?: boolean;
  className?: string;
  dropUp?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ className = '' }) => {
  return (
    <div className={`relative inline-block text-left select-none ${className}`}>
      <div className="flex items-center space-x-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-xs font-medium border bg-[#FAF7F2]/80 border-[#EFEAE1] text-[#4A453E]">
        <Globe className="w-3.5 h-3.5 text-[#B38548] shrink-0" />
        <span className="font-sans font-bold tracking-wide">English</span>
      </div>
    </div>
  );
};
