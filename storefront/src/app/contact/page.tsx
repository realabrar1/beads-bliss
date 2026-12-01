import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, Mail, Globe, MessageSquare, Package, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact BeadsBliss | Customer Support',
  description: "Contact BeadsBliss for assistance with jewellery orders, sizing, care instructions, shipping, returns, and customer enquiries.",
  alternates: {
    canonical: 'https://beadsbliss.com/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center text-xs font-bold text-neutral-500 hover:text-[#B38548] gap-1 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Page Header */}
        <div className="text-center space-y-3 border-b border-[#EFE6D8] pb-8">
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#B38548] uppercase">
            GET IN TOUCH
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-neutral-900">
            Contact BeadsBliss
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
            We're here to help. Whether you have a question about our jewellery pieces, need assistance with an order, or wish to visit our Bengaluru boutique, our team is delighted to assist you.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-[#EFE6D8] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF4EB] text-[#B38548] flex items-center justify-center border border-[#EFE5D5]">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-medium text-neutral-900">Email Support</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Send us an email anytime and we will respond within 24 business hours. Please include your order number for faster resolution.
              </p>
            </div>
            <div className="pt-2">
              <a
                href="mailto:info.beadsbliss@gmail.com"
                className="inline-flex items-center text-xs font-bold text-[#B38548] hover:underline break-all"
              >
                info.beadsbliss@gmail.com
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EFE6D8] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF4EB] text-[#B38548] flex items-center justify-center border border-[#EFE5D5]">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-medium text-neutral-900">Store Address</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                156, 30th cross road, 6th Main Rd, 4th Block, Jayanagar, Bengaluru, Karnataka 560011
              </p>
            </div>
            <div className="pt-2">
              <span className="text-xs font-bold text-neutral-900">Jayanagar, Bengaluru</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EFE6D8] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF4EB] text-[#B38548] flex items-center justify-center border border-[#EFE5D5]">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-medium text-neutral-900">Instagram</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Follow our official page for live styling reels, customer looks, and daily new launch previews.
              </p>
            </div>
            <div className="pt-2">
              <a
                href="https://www.instagram.com/beadsblissofficial/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-xs font-bold text-[#B38548] hover:underline"
              >
                @beadsblissofficial
              </a>
            </div>
          </div>
        </div>

        {/* How Can We Help Grid */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#EFE6D8] shadow-xs space-y-6">
          <h2 className="font-serif text-2xl font-medium text-neutral-900 text-center border-b border-[#F5EFE6] pb-4">
            How Can We Help?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div className="p-5 rounded-2xl bg-[#FAF6F0] space-y-2 border border-[#EFE6D8]">
              <div className="flex items-center space-x-2 font-bold text-neutral-900 text-sm">
                <Package className="w-4 h-4 text-[#B38548]" />
                <span>Order Support</span>
              </div>
              <p className="text-neutral-600 leading-relaxed">
                Need help with an existing order? Contact us with your order number so we can assist you faster.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF6F0] space-y-2 border border-[#EFE6D8]">
              <div className="flex items-center space-x-2 font-bold text-neutral-900 text-sm">
                <MessageSquare className="w-4 h-4 text-[#B38548]" />
                <span>Product Enquiries</span>
              </div>
              <p className="text-neutral-600 leading-relaxed">
                Have questions about jewellery materials, anti-tarnish care, finishes or availability? Send us your enquiry.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
