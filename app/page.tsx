import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import Benefits from '@/components/Benefits';
import Testimonials from '@/components/Testimonials';

export const metadata = {
  title: 'RootX - Revolutionary Vending Machine Solutions',
  description: 'Leading provider of innovative vending machines with smart technology, contactless payments, and real-time analytics. Transform your business with RootX.',
  keywords: 'vending machines, smart vending, contactless payment, inventory management, automated retail',
  openGraph: {
    title: 'RootX - Revolutionary Vending Machine Solutions',
    description: 'Leading provider of innovative vending machines with smart technology, contactless payments, and real-time analytics.',
    type: 'website',
    url: 'https://rootx.com',
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Benefits />
      <Testimonials />
    </>
  );
}