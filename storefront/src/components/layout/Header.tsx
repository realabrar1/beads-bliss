'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  Menu,
  Search,
  Heart,
  ShoppingBag,
  User as UserIcon,
  ChevronDown,
  X
} from 'lucide-react';
import { Category, User } from '@/types';
import { categoryService } from '@/services/categoryService';
import { authService } from '@/services/authService';
import { cartService } from '@/services/cartService';
import { wishlistService } from '@/services/wishlistService';
import { productService, SearchSuggestion } from '@/services/productService';
import { MobileNavDrawer } from './MobileNavDrawer';
import { CartDrawer } from './CartDrawer';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useLanguage } from '@/context/LanguageContext';

export const Header: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { t, getLocalizedPath } = useLanguage();

  const [categories, setCategories] = useState<Category[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);

  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [collectionsDropdownOpen, setCollectionsDropdownOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  useEffect(() => {
    setIsMounted(true);
    updateCounts();
    updateAuthUser();

    categoryService.getCategories().then((res) => {
      if (res.success && Array.isArray(res.data)) {
        setCategories(res.data);
      }
    });

    const updateAuthUserHandler = () => updateAuthUser();
    const updateCountsHandler = () => updateCounts();

    window.addEventListener('storage', updateCountsHandler);
    window.addEventListener('storage', updateAuthUserHandler);
    window.addEventListener('beadsbliss-cart-updated', updateCountsHandler);
    window.addEventListener('beadsbliss-wishlist-updated', updateCountsHandler);
    window.addEventListener('beadsbliss-auth-updated', updateAuthUserHandler);

    return () => {
      window.removeEventListener('storage', updateCountsHandler);
      window.removeEventListener('storage', updateAuthUserHandler);
      window.removeEventListener('beadsbliss-cart-updated', updateCountsHandler);
      window.removeEventListener('beadsbliss-wishlist-updated', updateCountsHandler);
      window.removeEventListener('beadsbliss-auth-updated', updateAuthUserHandler);
    };
  }, []);

  const updateAuthUser = () => {
    const stored = authService.getStoredUser();
    setUser(stored);
  };

  const updateCounts = async () => {
    try {
      const res = await cartService.getCart();
      if (res.success && res.data) {
        setCartCount(res.data.item_count);
      }
    } catch { }
    setWishlistCount(wishlistService.getWishlist().length);
  };

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await productService.getSearchSuggestions(searchQuery);
        if (res.success && res.data) {
          setSuggestions(res.data);
        }
      } catch {
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(getLocalizedPath(`/shop?search=${encodeURIComponent(searchQuery.trim())}`));
      setIsSearchOpen(false);
      setSuggestions([]);
    }
  };

  const handleSelectSuggestion = (slug: string) => {
    router.push(getLocalizedPath(`/product/${slug}`));
    setIsSearchOpen(false);
    setSearchQuery('');
    setSuggestions([]);
  };

  const isHomeActive = pathname === '/' || pathname === '';

  return (
    <>
      {/* 1. Top Announcement Bar */}
      {isAnnouncementVisible && (
        <div className="bg-[#96b4a3] border-b border-[#82a391] text-white text-[11px] sm:text-xs py-2 px-3 sm:px-8 relative z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Left Message */}
            <div className="flex items-center space-x-1.5 sm:space-x-2 text-center sm:text-left flex-1 justify-center sm:justify-start text-white pr-7 sm:pr-0">
              <span className="text-white text-[10px] sm:text-xs">✦</span>
              <span className="font-sans font-medium tracking-wide text-white">Free Shipping on orders above ₹899</span>
              <span className="text-white/60 hidden sm:inline">|</span>
              <span className="font-sans text-white/90 hidden sm:inline">Discover timeless elegance</span>
              <span className="text-white text-[10px] sm:text-xs">✦</span>
            </div>

            {/* Right Social Links (Desktop) */}
            <div className="hidden sm:flex items-center space-x-3 text-xs shrink-0 text-white">
              <span className="text-white font-medium">Follow us:</span>
              <a
                href="https://www.instagram.com/beadsblissofficial/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-white hover:text-white/80 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@beadsblissofficial"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="text-white hover:text-white/80 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.pinterest.com/beadsblissofficial"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="text-white hover:text-white/80 transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0a12 12 0 0 0-4.37 23.17c-.08-.94-.15-2.39.03-3.42l1.19-5.06s-.3-.6-.3-1.48c0-1.39.8-2.43 1.8-2.43.85 0 1.26.64 1.26 1.4 0 .86-.55 2.14-.83 3.33-.24 1 .5 1.81 1.48 1.81 1.77 0 3.13-1.87 3.13-4.57 0-2.39-1.72-4.06-4.17-4.06-2.84 0-4.51 2.13-4.51 4.33 0 .86.33 1.78.74 2.28.08.1.09.19.07.29l-.28 1.13c-.04.18-.15.22-.34.13-1.28-.6-2.08-2.46-2.08-3.96 0-3.23 2.35-6.19 6.77-6.19 3.55 0 6.32 2.53 6.32 5.92 0 3.53-2.23 6.38-5.32 6.38-1.04 0-2.02-.54-2.35-1.18l-.64 2.45c-.23.9-.86 2.02-1.28 2.72A11.98 11.98 0 1 0 12 0z" />
                </svg>
              </a>
              <button
                onClick={() => setIsAnnouncementVisible(false)}
                className="text-white hover:text-white/80 ml-2 p-0.5 transition-opacity"
                aria-label="Dismiss bar"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Close Button on Mobile Devices */}
            <button
              onClick={() => setIsAnnouncementVisible(false)}
              className="sm:hidden absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-white hover:opacity-80 active:scale-95 transition-all"
              aria-label="Close announcement bar"
            >
              <X className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Main Luxury Header */}
      <header className="sticky top-0 z-40 bg-[#FAF6F0] border-b border-[#EBE1D3] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-18 sm:h-22 flex items-center justify-between">

          {/* Left: Mobile Drawer Trigger + Brand Logo */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsMobileDrawerOpen(true)}
              className="lg:hidden p-1.5 text-[#2D241E] hover:bg-[#F3ECE2] rounded-lg transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <BrandLogo variant="header" />
          </div>

          {/* Center: Luxury Desktop Nav Bar */}
          <nav className="hidden lg:flex items-center space-x-1.5 xl:space-x-2">

            {/* Home Link (Pill style if active) */}
            <Link
              href="/"
              className={`px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-200 ${isHomeActive
                ? 'bg-[#EFE7DA] text-[#2D241E] shadow-2xs'
                : 'text-[#5C4D3F] hover:text-[#2D241E] hover:bg-[#F5EFE6]'
                }`}
            >
              Home
            </Link>

            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShopDropdownOpen(true)}
              onMouseLeave={() => setShopDropdownOpen(false)}
            >
              <Link
                href="/shop"
                className="px-3.5 py-1.5 rounded-full text-xs font-sans font-medium text-[#5C4D3F] hover:text-[#2D241E] hover:bg-[#F5EFE6] transition-colors inline-flex items-center space-x-1"
              >
                <span>Shop</span>
                <ChevronDown className="w-3 h-3 text-[#8C7A6B]" />
              </Link>

              {shopDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-[#FAF6F0] border border-[#E9DFCF] rounded-2xl p-3 shadow-xl z-50 space-y-1">
                  <Link
                    href="/category/necklaces"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Necklaces &amp; Chokers
                  </Link>
                  <Link
                    href="/category/earrings"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Earrings &amp; Jhumkas
                  </Link>
                  <Link
                    href="/category/bangles"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Bangles &amp; Kadas
                  </Link>
                  <Link
                    href="/category/bracelets"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Beaded Jewellery
                  </Link>
                  <Link
                    href="/category/kundan-festive"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Temple Jewellery
                  </Link>
                  <Link
                    href="/category/everyday-jewellery"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Everyday Anti-Tarnish
                  </Link>
                </div>
              )}
            </div>

            {/* Collections Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCollectionsDropdownOpen(true)}
              onMouseLeave={() => setCollectionsDropdownOpen(false)}
            >
              <Link
                href="/collections"
                className="px-3.5 py-1.5 rounded-full text-xs font-sans font-medium text-[#5C4D3F] hover:text-[#2D241E] hover:bg-[#F5EFE6] transition-colors inline-flex items-center space-x-1"
              >
                <span>Collections</span>
                <ChevronDown className="w-3 h-3 text-[#8C7A6B]" />
              </Link>

              {collectionsDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-[#FAF6F0] border border-[#E9DFCF] rounded-2xl p-3 shadow-xl z-50 space-y-1">
                  <Link
                    href="/collections/pearl-elegance"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Pearl Elegance Edit
                  </Link>
                  <Link
                    href="/collections/kundan-festive"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Royal Kundan &amp; Bridal
                  </Link>
                  <Link
                    href="/collections/beadsbliss-favourite"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    BeadsBliss Curated Favourites
                  </Link>
                  <Link
                    href="/collections/beaded-charm-collection"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Beaded Charm Collection
                  </Link>
                  <Link
                    href="/collections/exclusive-999"
                    className="block px-3 py-1.5 text-xs text-[#2D241E] hover:bg-[#F3ECE2] rounded-xl transition-colors"
                  >
                    Under ₹999 Luxury Edit
                  </Link>
                </div>
              )}
            </div>

            {/* About */}
            <Link
              href="/about"
              className="px-3.5 py-1.5 rounded-full text-xs font-sans font-medium text-[#5C4D3F] hover:text-[#2D241E] hover:bg-[#F5EFE6] transition-colors"
            >
              About
            </Link>

            {/* Visit Us */}
            <Link
              href="/contact"
              className="px-3.5 py-1.5 rounded-full text-xs font-sans font-medium text-[#5C4D3F] hover:text-[#2D241E] hover:bg-[#F5EFE6] transition-colors"
            >
              Visit Us
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className="px-3.5 py-1.5 rounded-full text-xs font-sans font-medium text-[#5C4D3F] hover:text-[#2D241E] hover:bg-[#F5EFE6] transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-1.5 sm:space-x-4">

            {/* Search Trigger */}
            <button
              onClick={() => {
                setIsSearchOpen((prev) => {
                  const next = !prev;
                  if (next) {
                    setTimeout(() => searchInputRef.current?.focus(), 60);
                  }
                  return next;
                });
              }}
              aria-label="Search store"
              aria-expanded={isSearchOpen}
              className={`p-2 rounded-full transition-colors cursor-pointer ${isSearchOpen
                  ? 'text-[#A57426] bg-[#F3ECE2]'
                  : 'text-[#2D241E] hover:text-[#A57426] hover:bg-[#F3ECE2]'
                }`}
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
            </button>

            {/* User / Account */}
            <Link
              href={isMounted && user ? '/account' : '/login'}
              aria-label="User account"
              className="p-2 text-[#2D241E] hover:text-[#A57426] hover:bg-[#F3ECE2] rounded-full transition-colors relative"
            >
              <UserIcon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
              {isMounted && user && (
                <span className="absolute bottom-1 right-1 w-2 h-2 bg-emerald-500 rounded-full border border-white" />
              )}
            </Link>

            {/* Wishlist Heart with Counter Badge */}
            <Link
              href="/wishlist"
              aria-label="View wishlist"
              className="p-2 text-[#2D241E] hover:text-[#A57426] hover:bg-[#F3ECE2] rounded-full transition-colors relative"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
              <span className="absolute top-0.5 -right-0.5 min-w-4 h-4 px-1 bg-[#A57426] text-white font-sans font-bold text-[9px] rounded-full flex items-center justify-center shadow-xs">
                {wishlistCount}
              </span>
            </Link>

            {/* Shopping Bag with Counter Badge */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label="View shopping bag"
              className="p-2 text-[#2D241E] hover:text-[#A57426] hover:bg-[#F3ECE2] rounded-full transition-colors relative"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
              <span className="absolute top-0.5 -right-0.5 min-w-4 h-4 px-1 bg-[#2D241E] text-white font-sans font-bold text-[9px] rounded-full flex items-center justify-center shadow-xs">
                {cartCount}
              </span>
            </button>
          </div>

        </div>

        {/* Floating Search Bar Overlay Directly Below Main Navbar (Zero Layout Shift) */}
        <div
          ref={searchRef}
          aria-hidden={!isSearchOpen}
          className={`absolute left-0 right-0 top-full z-50 px-4 pt-2.5 transition-all duration-200 ease-out pointer-events-none ${
            isSearchOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
        >
          <div
            className={`max-w-[700px] w-full mx-auto relative ${
              isSearchOpen ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center gap-2 bg-[#FAF6F0]/95 backdrop-blur-md rounded-full px-3 py-1.5 border border-[#E9DFCF] shadow-lg"
            >
              <div className="relative flex-1 flex items-center">
                <Search className="w-4 h-4 text-[#A57426] ml-2 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by necklace, earrings, Kundan, pearl..."
                  tabIndex={isSearchOpen ? 0 : -1}
                  className="w-full px-3 py-1.5 bg-transparent text-xs sm:text-sm text-[#2B231D] placeholder:text-[#8C7A6B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                aria-label="Submit search"
                tabIndex={isSearchOpen ? 0 : -1}
                className="px-3.5 py-1.5 rounded-full bg-[#A57426] hover:bg-[#8E621E] text-white text-xs font-medium transition-colors cursor-pointer shrink-0"
              >
                Search
              </button>

              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                tabIndex={isSearchOpen ? 0 : -1}
                className="p-1.5 rounded-full text-[#5C4D3F] hover:bg-[#EFE5D5] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            {/* Live Search Suggestions Dropdown */}
            {isSearchOpen && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-[#FAF6F0] rounded-2xl border border-[#E9DFCF] shadow-xl p-2 space-y-1 max-h-64 overflow-y-auto z-50">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSuggestion(item.slug)}
                    className="w-full text-left px-3.5 py-2 hover:bg-white rounded-xl flex items-center justify-between transition-colors text-xs text-[#2B231D] cursor-pointer"
                  >
                    <span className="font-medium">{item.name}</span>
                    <span className="font-bold text-[#A57426]">₹{Number(item.price).toLocaleString('en-IN')}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Slide-out Drawers */}
      <MobileNavDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        categories={categories}
      />

      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
      />
    </>
  );
};
