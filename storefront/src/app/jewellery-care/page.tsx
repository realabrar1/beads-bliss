'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Droplets, Sun, ChevronLeft, Heart, Layers, HelpCircle } from 'lucide-react';

export default function JewelleryCarePage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Navigation Back Link */}
        <Link href="/" className="inline-flex items-center text-xs font-bold text-neutral-500 hover:text-[#B38548] gap-1 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#1A1A1A] via-[#2A241D] to-[#1A1A1A] text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-xl border border-[#3D3328]">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#B38548]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B38548]/20 border border-[#B38548]/30 text-[#D4AF37] text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BEADSBLISS CARE GUIDE</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAF6F0] mb-4">
            Live in Your Jewelry
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto leading-relaxed">
            Shower, swim, and sweat with confidence. Learn how to keep your anti-tarnish, gold-plated BEADSBLISS pieces shining effortlessly every day.
          </p>
        </div>

        {/* Core Product Promise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#EFE6D8] shadow-xs hover:border-[#B38548]/40 transition-all">
            <div className="w-12 h-12 bg-[#FAF6F0] rounded-xl flex items-center justify-center text-[#B38548] mb-4">
              <Droplets className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-neutral-900 mb-2">100% Waterproof</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Our 18k gold PVD plated pieces are crafted to withstand daily showers, ocean dips, and workouts without fading.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#EFE6D8] shadow-xs hover:border-[#B38548]/40 transition-all">
            <div className="w-12 h-12 bg-[#FAF6F0] rounded-xl flex items-center justify-center text-[#B38548] mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-neutral-900 mb-2">Anti-Tarnish Coating</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Shielded with protective nano-coating to prevent oxidation, discoloration, and skin irritation for sensitive skin.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#EFE6D8] shadow-xs hover:border-[#B38548]/40 transition-all">
            <div className="w-12 h-12 bg-[#FAF6F0] rounded-xl flex items-center justify-center text-[#B38548] mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-neutral-900 mb-2">Hypoallergenic</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Lead-free, nickel-free stainless steel and brass bases engineered for comfort during all-day wear.
            </p>
          </div>
        </div>

        {/* Detailed Care Steps */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EFE6D8] shadow-sm space-y-8">
          <div className="border-b border-neutral-100 pb-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#B38548]">CARE INSTRUCTIONS</span>
            <h2 className="font-serif text-2xl font-bold text-neutral-900 mt-1">Simple Daily Maintenance Tips</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-neutral-700">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#B38548] text-white font-bold text-xs flex items-center justify-center">1</span>
                <h4 className="font-semibold text-neutral-900 text-sm">Storage & Pouches</h4>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed pl-10">
                When not wearing your pieces, store them individually in your soft BEADSBLISS microfiber pouch to prevent scratches and chain tangling.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#B38548] text-white font-bold text-xs flex items-center justify-center">2</span>
                <h4 className="font-semibold text-neutral-900 text-sm">Perfume & Chemicals</h4>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed pl-10">
                Apply perfumes, hairsprays, and lotions first, allowing them to absorb before putting on delicate Kundan or pearl jewellery.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#B38548] text-white font-bold text-xs flex items-center justify-center">3</span>
                <h4 className="font-semibold text-neutral-900 text-sm">Gentle Cleaning</h4>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed pl-10">
                Wipe your jewellery gently with a soft dry cloth after a day out to remove accumulated skin oils or dust particles.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#B38548] text-white font-bold text-xs flex items-center justify-center">4</span>
                <h4 className="font-semibold text-neutral-900 text-sm">Bridal & Kundan Special Care</h4>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed pl-10">
                For traditional handcrafted Kundan, Tikka, and Nath pieces, keep them away from direct moisture to protect foil backings.
              </p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EFE6D8] shadow-sm space-y-6">
          <div className="flex items-center gap-2 border-b border-neutral-100 pb-4">
            <HelpCircle className="w-5 h-5 text-[#B38548]" />
            <h2 className="font-serif text-2xl font-bold text-neutral-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6 divide-y divide-neutral-100">
            <div className="pt-4 space-y-1">
              <h3 className="font-semibold text-sm text-neutral-900">Can I wear BEADSBLISS jewellery while showering or working out?</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Yes! Our waterproof stainless steel and 18k gold PVD plated chains, rings, and bracelets are specifically designed for continuous daily wear.
              </p>
            </div>

            <div className="pt-4 space-y-1">
              <h3 className="font-semibold text-sm text-neutral-900">What should I do if my jewellery gets exposed to salt water?</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Rinse your piece thoroughly with fresh tap water to remove salt residue, then dry completely with a clean cloth.
              </p>
            </div>

            <div className="pt-4 space-y-1">
              <h3 className="font-semibold text-sm text-neutral-900">How should I store Kundan or Statement sets after an event?</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Wrap handcrafted festive sets in soft cotton tissue before placing them in airtight boxes to maintain their golden luster.
              </p>
            </div>
          </div>
        </div>

        {/* Need Help CTA */}
        <div className="text-center bg-[#FAF6F0] rounded-2xl p-6 border border-[#EFE6D8]">
          <p className="text-xs text-neutral-600 mb-2">Have specific care questions for a product you purchased?</p>
          <Link href="/contact" className="inline-block bg-[#1A1A1A] hover:bg-neutral-800 text-white font-semibold text-xs py-2.5 px-6 rounded-full transition-all">
            Contact Concierge Support
          </Link>
        </div>

      </div>
    </div>
  );
}
