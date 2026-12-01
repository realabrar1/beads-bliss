'use client';

import React, { useState } from 'react';
import { apiClient } from '@/services/apiClient';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubmitting(true);
    setMessage(null);
    try {
      const res = await apiClient<{ coupon_code: string }>('/newsletter/subscribe', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim() }),
      });
      if (res.success) {
        setMessage('Thank you for subscribing to BeadsBliss!');
        setEmail('');
      } else {
        setMessage(res.message || 'Subscription received!');
      }
    } catch {
      setMessage('Thank you for joining our jewellery journey!');
      setEmail('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-[#FAF6F0] pt-4 sm:pt-8 pb-1 sm:pb-6 px-4 sm:px-8 select-none">
      {/* Outer Rounded Container with rgb(242, 213, 184) Background */}
      <div className="max-w-7xl mx-auto bg-[rgb(242,213,184)] border border-[#DFBF9F] rounded-2xl sm:rounded-3xl lg:rounded-full p-4 sm:p-5 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 shadow-xs">
        
        {/* Left: Leaf Motif + Headings */}
        <div className="flex items-center space-x-3.5 text-center lg:text-left">
          {/* Delicate Ornamental Leaf Motif in Warm Tone */}
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E5C3A1] flex items-center justify-center shrink-0 text-[#855B24] shadow-2xs">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
            </svg>
          </div>
          <div>
            <h3 className="cardo-regular italic text-xl sm:text-2xl text-[#2D241E] font-normal tracking-wide">
              Join Our Jewellery Journey
            </h3>
            <p className="text-xs text-[#6B5645] font-sans mt-0.5 font-light">
              Be the first to know about new collections, offers &amp; more!
            </p>
          </div>
        </div>

        {/* Center: Subscription Form */}
        <div className="w-full lg:max-w-md">
          <form onSubmit={handleSubmit} className="flex items-center bg-white/95 rounded-full p-1.5 shadow-xs border border-[#DFBF9F]">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 bg-transparent px-4 py-2 text-xs text-[#2B231D] placeholder-[#8C7A6B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#A57426] hover:bg-[#8F621D] text-white px-6 py-2 rounded-full text-xs font-sans font-medium tracking-wide transition-all duration-300 shrink-0 shadow-xs"
            >
              {submitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
          {message && (
            <p className="text-[11px] text-[#7A4E1B] text-center mt-1.5 font-medium">{message}</p>
          )}
        </div>

        {/* Right: Social Follow Icons with vertical divider (Hidden on mobile devices) */}
        <div className="hidden sm:flex items-center space-x-3 text-center lg:text-right lg:pl-4 lg:border-l lg:border-[#DFBF9F]">
          <a
            href="https://www.instagram.com/beadsblissofficial/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-8 h-8 rounded-full bg-[#E5C3A1] hover:bg-[#A57426] text-[#4A392C] hover:text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a
            href="https://www.youtube.com/@beadsblissofficial"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="w-8 h-8 rounded-full bg-[#E5C3A1] hover:bg-[#A57426] text-[#4A392C] hover:text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
          <a
            href="https://www.pinterest.com/beadsblissofficial"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pinterest"
            className="w-8 h-8 rounded-full bg-[#E5C3A1] hover:bg-[#A57426] text-[#4A392C] hover:text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0a12 12 0 0 0-4.37 23.17c-.08-.94-.15-2.39.03-3.42l1.19-5.06s-.3-.6-.3-1.48c0-1.39.8-2.43 1.8-2.43.85 0 1.26.64 1.26 1.4 0 .86-.55 2.14-.83 3.33-.24 1 .5 1.81 1.48 1.81 1.77 0 3.13-1.87 3.13-4.57 0-2.39-1.72-4.06-4.17-4.06-2.84 0-4.51 2.13-4.51 4.33 0 .86.33 1.78.74 2.28.08.1.09.19.07.29l-.28 1.13c-.04.18-.15.22-.34.13-1.28-.6-2.08-2.46-2.08-3.96 0-3.23 2.35-6.19 6.77-6.19 3.55 0 6.32 2.53 6.32 5.92 0 3.53-2.23 6.38-5.32 6.38-1.04 0-2.02-.54-2.35-1.18l-.64 2.45c-.23.9-.86 2.02-1.28 2.72A11.98 11.98 0 1 0 12 0z" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
};
