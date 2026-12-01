import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In | BEADSBLISS',
  description: 'Sign in to your BEADSBLISS account.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
