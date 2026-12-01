import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { VisitorTracker } from '@/components/layout/VisitorTracker';
import { TabTitleHandler } from '@/components/layout/TabTitleHandler';
import { JsonLd } from '@/components/ui/JsonLd';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BeadsBliss — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery',
  description: 'Discover BeadsBliss — modern Indian jewellery designed for everyday wear, celebrations and every version of you. Explore gold-plated, anti-tarnish, kundan and statement jewellery.',
  metadataBase: new URL('https://beadsbliss.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    shortcut: '/favicon.svg',
    apple: [
      { url: '/favicon.svg', sizes: '180x180', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    title: 'BeadsBliss — Modern Indian Jewellery',
    description: 'Modern Indian jewellery designed for everyday moments, celebrations and every version of you.',
    type: 'website',
    url: 'https://beadsbliss.com',
    siteName: 'BeadsBliss',
    images: [
      {
        url: 'https://beadsbliss.com/logo.png',
        width: 1200,
        height: 630,
        alt: 'BeadsBliss - Modern Indian Jewellery',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BeadsBliss — Modern Indian Jewellery',
    description: 'Modern Indian jewellery designed for everyday moments, celebrations and every version of you. BeadsBliss.',
    images: ['https://beadsbliss.com/logo.png'],
  },
  verification: {
    other: {
      'p:domain_verify': 'eac7e6d6b0859b4055a5c532daddb477',
    },
  },
};

import { AnalyticsTrackerProvider } from '@/components/analytics/AnalyticsTrackerProvider';
import { LanguageProvider } from '@/context/LanguageContext';
import { Suspense } from 'react';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${playfair.variable} ${jakarta.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover" />
        <link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cardo:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Kannada:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <meta name="p:domain_verify" content="eac7e6d6b0859b4055a5c532daddb477" />
        <link rel="alternate" hrefLang="en" href="https://beadsbliss.com" />
        <link rel="alternate" hrefLang="kn" href="https://beadsbliss.com/kn" />
        <link rel="alternate" hrefLang="ml" href="https://beadsbliss.com/ml" />
      </head>
      <body className="flex flex-col min-h-screen bg-[#FDFBF7] text-neutral-900 antialiased selection:bg-[#B38548] selection:text-white font-sans max-w-full w-full overflow-x-hidden">
        <Suspense fallback={null}>
          <LanguageProvider>
            <AnalyticsTrackerProvider>
              <VisitorTracker />
              <TabTitleHandler />
              <JsonLd type="Organization" />
              <JsonLd type="WebSite" />
              <Header />
              <main className="flex-1 min-w-0 max-w-full overflow-x-hidden">{children}</main>
              <Footer />
              <MobileBottomNav />
            </AnalyticsTrackerProvider>
          </LanguageProvider>
        </Suspense>
      </body>
    </html>
  );
}

