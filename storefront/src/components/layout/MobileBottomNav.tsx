'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutGrid, Heart, User, ShoppingBag } from 'lucide-react';
import { cartService } from '@/services/cartService';
import { wishlistService } from '@/services/wishlistService';
import { authService } from '@/services/authService';

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const update = async () => {
      try {
        const res = await cartService.getCart();
        if (res.success && res.data) {
          setCartCount(res.data.item_count || 0);
        }
      } catch {}
      setWishlistCount(wishlistService.getWishlist().length);
      setIsLoggedIn(!!authService.getStoredToken());
    };

    update();
    window.addEventListener('storage', update);
    window.addEventListener('beadsbliss-wishlist-updated', update);
    window.addEventListener('beadsbliss-cart-updated', update);
    window.addEventListener('beadsbliss-auth-updated', update);

    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('beadsbliss-wishlist-updated', update);
      window.removeEventListener('beadsbliss-cart-updated', update);
      window.removeEventListener('beadsbliss-auth-updated', update);
    };
  }, []);

  const navs = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/collections', label: 'Categories', icon: LayoutGrid },
    { href: '/wishlist', label: 'Wishlist', icon: Heart, badge: wishlistCount },
    { href: isLoggedIn ? '/account' : '/login', label: 'Account', icon: User },
    { href: '/cart', label: 'Cart', icon: ShoppingBag, badge: cartCount },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-md border-t border-[#EFE7DC] px-1 py-1.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] grid grid-cols-5 items-center w-full max-w-full shadow-lg">
      {navs.map((n) => {
        const Icon = n.icon;
        const isActive = pathname === n.href || (n.href === '/collections' && pathname.startsWith('/collections'));
        return (
          <Link
            key={n.label}
            href={n.href}
            className={`flex flex-col items-center justify-center py-1 w-full relative transition-colors ${
              isActive ? 'text-[#A57426] font-bold' : 'text-[#5C4D3F] hover:text-[#2D241E]'
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {n.badge !== undefined && n.badge > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 bg-[#A57426] text-white font-bold text-[9px] rounded-full flex items-center justify-center shadow-xs">
                  {n.badge}
                </span>
              )}
            </div>
            <span className="text-[10px] tracking-tight mt-0.5 text-center truncate w-full px-0.5">
              {n.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};
