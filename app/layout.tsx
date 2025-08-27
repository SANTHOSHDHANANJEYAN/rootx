import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'RootX - Revolutionary Vending Machine Solutions',
    template: '%s | RootX'
  },
  description: 'Leading provider of innovative vending machines with smart technology, contactless payments, and real-time analytics.',
  keywords: 'vending machines, smart vending, contactless payment, inventory management, automated retail',
  authors: [{ name: 'RootX' }],
  creator: 'RootX',
  publisher: 'RootX',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://rootx.com',
    siteName: 'RootX',
    title: 'RootX - Revolutionary Vending Machine Solutions',
    description: 'Leading provider of innovative vending machines with smart technology, contactless payments, and real-time analytics.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'RootX Vending Machines',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RootX - Revolutionary Vending Machine Solutions',
    description: 'Leading provider of innovative vending machines with smart technology, contactless payments, and real-time analytics.',
    creator: '@rootx',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}