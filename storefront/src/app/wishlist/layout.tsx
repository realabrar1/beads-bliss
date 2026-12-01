import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Wishlist | BEADSBLISS',
  description: 'Saved wishlist items at BeadsBliss.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
