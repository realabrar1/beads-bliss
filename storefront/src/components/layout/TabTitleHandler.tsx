'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const LEAVE_TITLES = [
  'You left this… 💖',
  'Come Back! ✨',
];

export function TabTitleHandler() {
  const pathname = usePathname();
  const originalTitleRef = useRef<string>('');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Track title when page changes while visible
    if (!document.hidden && document.title && !LEAVE_TITLES.includes(document.title)) {
      originalTitleRef.current = document.title;
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!document.hidden && document.title && !LEAVE_TITLES.includes(document.title)) {
      originalTitleRef.current = document.title;
    }

    const startTitleAnimation = () => {
      let index = 0;
      document.title = LEAVE_TITLES[0];

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      intervalRef.current = setInterval(() => {
        index = (index + 1) % LEAVE_TITLES.length;
        document.title = LEAVE_TITLES[index];
      }, 1500);
    };

    const stopTitleAnimation = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (originalTitleRef.current) {
        document.title = originalTitleRef.current;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (document.title && !LEAVE_TITLES.includes(document.title)) {
          originalTitleRef.current = document.title;
        }
        startTitleAnimation();
      } else {
        stopTitleAnimation();
      }
    };

    // Use MutationObserver to capture title changes dynamically made by Next.js metadata
    const targetNode = document.querySelector('title');
    let observer: MutationObserver | null = null;

    if (targetNode) {
      observer = new MutationObserver(() => {
        if (!document.hidden && document.title && !LEAVE_TITLES.includes(document.title)) {
          originalTitleRef.current = document.title;
        }
      });
      observer.observe(targetNode, { childList: true, characterData: true, subtree: true });
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopTitleAnimation();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (observer) observer.disconnect();
    };
  }, []);

  return null;
}
