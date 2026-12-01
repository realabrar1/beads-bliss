import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Account | BEADSBLISS',
  description: 'Manage your profile and orders at BeadsBliss.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
