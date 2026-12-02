'use client';

import React from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ArrowUpDown } from 'lucide-react';

interface CollectionFilterControlsProps {
  slug: string;
  productCount: number;
  currentSort: string;
  currentSearch: string;
  currentGender: string;
}

export const CollectionFilterControls: React.FC<CollectionFilterControlsProps> = ({
  currentSort,
  currentGender,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete('page');
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="w-full flex items-center justify-between gap-2 overflow-x-auto no-scrollbar py-1">
      {/* Gender Filter Chips */}
      <div className="flex items-center space-x-1.5 shrink-0">
        {['', 'WOMEN', 'UNISEX'].map((g) => {
          const isActive = currentGender === g;
          return (
            <button
              key={g || 'ALL'}
              type="button"
              onClick={() => updateQueryParams('gender', g)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg font-bold text-[10px] sm:text-[11px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-neutral-900 text-white shadow-xs'
                  : 'bg-white text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {g || 'ALL'}
            </button>
          );
        })}
      </div>

      {/* Sorting Dropdown */}
      <div className="flex items-center space-x-1.5 bg-white px-2.5 sm:px-3 py-1.5 rounded-xl shrink-0">
        <ArrowUpDown className="w-3.5 h-3.5 text-[#B38548] shrink-0" />
        <span className="font-bold text-[11px] uppercase tracking-wider text-neutral-500 hidden sm:inline">
          SORT:
        </span>
        <select
          value={currentSort}
          onChange={(e) => updateQueryParams('sort', e.target.value)}
          className="bg-transparent text-[11px] sm:text-xs font-bold text-neutral-900 focus:outline-none cursor-pointer"
        >
          <option value="newest">Latest Arrivals</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="best_seller">Best Sellers</option>
          <option value="featured">Featured Items</option>
        </select>
      </div>
    </div>
  );
};
