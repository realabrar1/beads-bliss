'use client';

import React from 'react';
import { X, Ruler, Sparkles } from 'lucide-react';

interface JewellerySizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  productType?: string;
}

export const JewellerySizeGuideModal: React.FC<JewellerySizeGuideModalProps> = ({ isOpen, onClose, productType = 'ring' }) => {
  if (!isOpen) return null;

  const type = productType.toLowerCase();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FFFDF9] border border-[#EFE6D8] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl space-y-0">
        {/* Header */}
        <div className="bg-[#FAF3E7] p-5 border-b border-[#EFE6D8] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-[#B38548] text-white flex items-center justify-center">
              <Ruler className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-neutral-900">
                {type === 'ring' ? 'BEADSBLISS Ring Sizing Guide' : type === 'bracelet' ? 'BEADSBLISS Bracelet Sizing Guide' : 'BEADSBLISS Chain & Necklace Guide'}
              </h3>
              <p className="text-[11px] text-neutral-500 font-medium">Find your perfect fit for comfortable everyday wear</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-neutral-200 text-neutral-600 hover:text-black flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs text-neutral-700">
          {type === 'ring' && (
            <div className="space-y-4">
              <p className="text-neutral-600 leading-relaxed">
                Our rings use standard Indian / US sizing. If you are between sizes, we recommend selecting the larger size or choosing an <strong>Adjustable</strong> ring.
              </p>

              <div className="border border-[#EFE6D8] rounded-2xl overflow-hidden bg-white shadow-2xs">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="bg-[#FAF3E7] text-neutral-900 font-bold border-b border-[#EFE6D8]">
                      <th className="p-3">Ring Size</th>
                      <th className="p-3">Inside Diameter (mm)</th>
                      <th className="p-3">Circumference (mm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    <tr><td className="p-3 font-bold text-[#B38548]">Size 5</td><td className="p-3">15.7 mm</td><td className="p-3">49.3 mm</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">Size 6</td><td className="p-3">16.5 mm</td><td className="p-3">51.8 mm</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">Size 7</td><td className="p-3">17.3 mm</td><td className="p-3">54.4 mm</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">Size 8</td><td className="p-3">18.2 mm</td><td className="p-3">57.0 mm</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">Size 9</td><td className="p-3">19.0 mm</td><td className="p-3">59.5 mm</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">Size 10</td><td className="p-3">19.8 mm</td><td className="p-3">62.1 mm</td></tr>
                    <tr className="bg-amber-50/50"><td className="p-3 font-bold text-[#B38548]">Adjustable</td><td className="p-3" colSpan={2}>Open-back band fits sizes 6 to 9 comfortably</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-[#FAF6F0] border border-[#B38548]/30 rounded-2xl p-4 space-y-2">
                <span className="font-bold text-neutral-900 flex items-center gap-1.5 text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#B38548]" />
                  How to Measure Finger Size at Home:
                </span>
                <ol className="list-decimal list-inside space-y-1 text-[11px] text-neutral-600 leading-relaxed">
                  <li>Wrap a strip of paper tightly around the base of your finger.</li>
                  <li>Mark the point where the paper meets and measure the length in millimetres with a ruler.</li>
                  <li>Match the circumference in mm to the size chart table above.</li>
                </ol>
              </div>
            </div>
          )}

          {type === 'bracelet' && (
            <div className="space-y-4">
              <p className="text-neutral-600 leading-relaxed">
                BEADSBLISS bracelets and bangles are designed for a comfortable wrist drop. Measure your wrist snugly and add 0.5 inches for a perfect fit.
              </p>

              <div className="border border-[#EFE6D8] rounded-2xl overflow-hidden bg-white shadow-2xs">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="bg-[#FAF3E7] text-neutral-900 font-bold border-b border-[#EFE6D8]">
                      <th className="p-3">Bracelet Size</th>
                      <th className="p-3">Wrist Circumference (Inches)</th>
                      <th className="p-3">Wrist Circumference (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    <tr><td className="p-3 font-bold text-[#B38548]">6.5&quot;</td><td className="p-3">5.8&quot; – 6.2&quot;</td><td className="p-3">15 cm – 16 cm</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">7.0&quot;</td><td className="p-3">6.3&quot; – 6.7&quot;</td><td className="p-3">16.5 cm – 17 cm</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">7.5&quot;</td><td className="p-3">6.8&quot; – 7.2&quot;</td><td className="p-3">17.5 cm – 18.5 cm</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">8.0&quot;</td><td className="p-3">7.3&quot; – 7.8&quot;</td><td className="p-3">19 cm – 20 cm</td></tr>
                    <tr className="bg-amber-50/50"><td className="p-3 font-bold text-[#B38548]">Adjustable</td><td className="p-3" colSpan={2}>Extension chain fits wrists from 6.0&quot; to 8.0&quot;</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-[#FAF6F0] border border-[#B38548]/30 rounded-2xl p-4 space-y-2">
                <span className="font-bold text-neutral-900 flex items-center gap-1.5 text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#B38548]" />
                  Wrist Measurement Tips:
                </span>
                <p className="text-[11px] text-neutral-600 leading-relaxed">
                  Use a flexible measuring tape around your wrist bone. Add 0.5 inches for a standard comfortable drape, or choose an adjustable chain bracelet.
                </p>
              </div>
            </div>
          )}

          {(type === 'necklace' || type === 'chain' || type === 'choker' || type === 'anklet') && (
            <div className="space-y-4">
              <p className="text-neutral-600 leading-relaxed">
                Refer to standard BEADSBLISS chain lengths below to choose your desired drop position.
              </p>

              <div className="border border-[#EFE6D8] rounded-2xl overflow-hidden bg-white shadow-2xs">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="bg-[#FAF3E7] text-neutral-900 font-bold border-b border-[#EFE6D8]">
                      <th className="p-3">Length</th>
                      <th className="p-3">Position</th>
                      <th className="p-3">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    <tr><td className="p-3 font-bold text-[#B38548]">14&quot;</td><td className="p-3">Choker</td><td className="p-3">Sits snug around the base of the neck</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">16&quot;</td><td className="p-3">Collar</td><td className="p-3">Rests gracefully at the collarbone</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">18&quot;</td><td className="p-3">Princess (Standard)</td><td className="p-3">Rests just below the collarbone</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">20&quot;</td><td className="p-3">Matinee</td><td className="p-3">Falls comfortably above the bustline</td></tr>
                    <tr><td className="p-3 font-bold text-[#B38548]">22&quot;</td><td className="p-3">Extended</td><td className="p-3">Elegant long drop necklace length</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#FAF3E7] p-4 border-t border-[#EFE6D8] text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs rounded-xl transition-colors"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
