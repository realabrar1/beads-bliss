import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shopping Bag | BEADSBLISS',
  description: 'View items in your shopping bag at BeadsBliss.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
