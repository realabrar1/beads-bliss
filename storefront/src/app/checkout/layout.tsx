import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Checkout | BEADSBLISS',
  description: 'Secure checkout page for BeadsBliss.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
