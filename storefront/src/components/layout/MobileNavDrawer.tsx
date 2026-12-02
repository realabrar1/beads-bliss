'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, ChevronRight, User as UserIcon, Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { Category } from '@/types';
import { settingService } from '@/services/settingService';
import { authService } from '@/services/authService';
import { BrandLogo } from '@/components/ui/BrandLogo';

import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  isOpen,
  onClose,
  categories,
}) => {
  const { t, getLocalizedPath } = useLanguage();
  const [logoUrl, setLogoUrl] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!authService.getStoredToken());
    settingService.getSettings().then((res) => {
      if (res.success) {
        setLogoUrl(res.data?.store_logo || '');
      }
    });
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 max-w-full flex">
        <div className="w-screen max-w-xs bg-[#FAF6F0] text-[#2D241E] shadow-2xl flex flex-col border-r border-[#E8DFD3]">
          {/* Top Drawer Header */}
          <div className="p-4 border-b border-[#EFE7DC] flex items-center justify-between bg-white/70">
            <Link href={getLocalizedPath('/')} onClick={onClose}>
              <BrandLogo size="sm" href="" />
            </Link>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto p-5 space-y-1 text-sm font-medium text-stone-800">
            <Link
              href={getLocalizedPath('/')}
              onClick={onClose}
              className="block py-2.5 px-3 rounded-lg hover:bg-amber-100/40 text-stone-900 font-semibold"
            >
              Home
            </Link>

            <Link
              href={getLocalizedPath('/shop')}
              onClick={onClose}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-amber-100/40 text-[#A57426] font-semibold"
            >
              <span>Shop All</span>
              <ChevronRight className="w-4 h-4 text-[#A57426]" />
            </Link>

            <Link
              href={getLocalizedPath('/collections')}
              onClick={onClose}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-amber-100/40"
            >
              <span>Collections</span>
              <ChevronRight className="w-4 h-4 text-stone-400" />
            </Link>

            <Link
              href={getLocalizedPath('/collections/necklaces')}
              onClick={onClose}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-amber-100/40 text-stone-600"
            >
              <span className="pl-2">Necklaces</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            </Link>

            <Link
              href={getLocalizedPath('/collections/earrings')}
              onClick={onClose}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-amber-100/40 text-stone-600"
            >
              <span className="pl-2">Earrings</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            </Link>

            <Link
              href={getLocalizedPath('/collections/bangles')}
              onClick={onClose}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-amber-100/40 text-stone-600"
            >
              <span className="pl-2">Bangles</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            </Link>

            <Link
              href={getLocalizedPath('/about')}
              onClick={onClose}
              className="block py-2.5 px-3 rounded-lg hover:bg-amber-100/40"
            >
              About Us
            </Link>

            <Link
              href={getLocalizedPath('/visit-us')}
              onClick={onClose}
              className="block py-2.5 px-3 rounded-lg hover:bg-amber-100/40"
            >
              Visit Store (Jayanagar)
            </Link>

            <Link
              href={getLocalizedPath('/contact')}
              onClick={onClose}
              className="block py-2.5 px-3 rounded-lg hover:bg-amber-100/40"
            >
              Contact
            </Link>
          </div>

          {/* Drawer Footer Actions */}
          <div className="p-5 border-t border-[#EFE7DC] bg-white/80 space-y-3">
            <div className="flex items-center justify-between border-b border-stone-200/80 pb-3">
              <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Language</span>
              <LanguageSelector compact dropUp />
            </div>

            <Link
              href={getLocalizedPath(isLoggedIn ? "/account" : "/login")}
              onClick={onClose}
              className="flex items-center justify-center space-x-2 w-full py-2.5 bg-[#2A362B] text-white rounded-full text-xs font-semibold hover:bg-[#1E271F] transition-colors shadow-sm"
            >
              <UserIcon className="w-4 h-4 text-amber-200" />
              <span>{isLoggedIn ? t('account.my_orders') : t('account.sign_in')}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
