'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Sparkles, User } from 'lucide-react';

const ZodiacNavIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Concentric Zodiac Rings */}
    <circle cx="12" cy="12" r="9.2" />
    <circle cx="12" cy="12" r="6.8" />
    <circle cx="12" cy="12" r="3.4" />
    {/* Center Sun */}
    <circle cx="12" cy="12" r="1.2" />
    {/* Radial Spokes */}
    <path d="M12 2.8V8.6M12 15.4V21.2M2.8 12H8.6M15.4 12H21.2" />
    <path d="M5.5 5.5L9.6 9.6M14.4 14.4L18.5 18.5M18.5 5.5L14.4 9.6M9.6 14.4L5.5 18.5" />
    {/* Corner Stars / Crescents */}
    <circle cx="2.5" cy="3.5" r="0.6" fill="currentColor" stroke="none" />
    <circle cx="21.5" cy="3.5" r="0.6" fill="currentColor" stroke="none" />
    <circle cx="2.5" cy="20.5" r="0.6" fill="currentColor" stroke="none" />
    <circle cx="21.5" cy="20.5" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

const CollectionsStackIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="8" width="13" height="13" rx="2.2" />
    <path d="M5.5 8V7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H16" />
    <path d="M8 5V4.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-.5" />
  </svg>
);

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();

  const navs = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/shop', label: 'Shop', icon: Sparkles },
    { href: '/collections', label: 'Collections', icon: CollectionsStackIcon },
    { href: '/zodiac', label: 'Zodiac', icon: ZodiacNavIcon },
    { href: '/account', label: 'Profile', icon: User },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-md border-t border-[#EFE7DC] px-1 py-1.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] grid grid-cols-5 items-center w-full max-w-full shadow-lg">
      {navs.map((n) => {
        const Icon = n.icon;
        const baseHref = n.href.split('?')[0];
        const isActive =
          n.href === '/'
            ? pathname === '/'
            : pathname === n.href || (baseHref !== '/shop' && pathname.startsWith(baseHref));

        return (
          <Link
            key={n.label}
            href={n.href}
            className={`flex flex-col items-center justify-center py-1 w-full relative transition-colors ${isActive ? 'text-[#A57426] font-bold' : 'text-[#5C4D3F] hover:text-[#2D241E]'
              }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] tracking-tight mt-0.5 text-center truncate w-full px-0.5">
              {n.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};
