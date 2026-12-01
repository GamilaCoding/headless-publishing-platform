import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Beverage & Bar Magazine',
  description: 'Life Is an Experience. Pour It Well. A bar magazine dedicated to discovering joy through travel, taste, and human connection.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
