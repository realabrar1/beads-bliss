'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage, SUPPORTED_LANGUAGES, Language } from '@/context/LanguageContext';
import { Globe, ChevronDown, Check } from 'lucide-react';

interface LanguageSelectorProps {
  compact?: boolean;
  className?: string;
  dropUp?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ compact = false, className = '', dropUp = false }) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentOption = SUPPORTED_LANGUAGES.find((opt) => opt.code === language) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className={`relative inline-block text-left select-none ${className}`}>
      {/* Main Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className={`flex items-center space-x-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
          isOpen
            ? 'bg-[#FAF7F2] border-[#C59B58] text-[#B38548] shadow-2xs'
            : 'bg-[#FAF7F2]/80 hover:bg-[#FAF7F2] border-[#EFEAE1] hover:border-[#C59B58] text-[#4A453E] hover:text-[#B38548]'
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#B38548] shrink-0" />
        <span className="font-sans font-bold tracking-wide">
          {compact ? currentOption.nativeName : `${currentOption.nativeName} (${currentOption.name})`}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-[#5C5449] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`absolute right-0 ${
            dropUp ? 'bottom-full mb-2' : 'top-full mt-2 sm:right-auto sm:left-0'
          } w-48 bg-white border border-[#EFEAE1] shadow-2xl rounded-2xl py-1.5 z-[100] animate-in fade-in zoom-in-95 duration-150`}
        >
          <div className="px-3 py-1.5 border-b border-[#F5F1EA] text-[10px] font-bold text-[#8C8375] uppercase tracking-wider">
            Select Language
          </div>
          {SUPPORTED_LANGUAGES.map((option) => {
            const isSelected = option.code === language;
            return (
              <button
                key={option.code}
                type="button"
                onClick={() => handleSelect(option.code)}
                className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
                  isSelected
                    ? 'bg-[#FAF7F2] text-[#B38548] font-bold'
                    : 'text-[#4A453E] hover:bg-[#FAF7F2] hover:text-[#B38548]'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-serif font-bold">{option.nativeName}</span>
                  {option.code !== 'en' && <span className="text-[10px] text-neutral-400 font-sans">({option.name})</span>}
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#B38548] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
