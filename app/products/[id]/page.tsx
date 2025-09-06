import { useState } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ShoppingCartIcon,
  CheckIcon,
  TruckIcon,
  ShieldCheckIcon,
  CogIcon
} from '@heroicons/react/24/outline';
import { getProductById } from '@/lib/products';
import { useCartStore } from '@/lib/store';

// Generate static params for all products
export async function generateStaticParams() {
  const { products } = await import('@/lib/products');

  return products.map((product) => ({
    id: product.id,
  }));
}

interface PageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: PageProps) {
  const [activeTab, setActiveTab] = useState('description');
  const product = getProductById(params.id);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addItem(product);
  };

  const tabs = [
    { id: 'description', name: 'Description' },
    { id: 'features', name: 'Features' },
    { id: 'specifications', name: 'Specifications' }
  ];

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-96 lg:h-[600px] rounded-lg overflow-hidden shadow-xl"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-3xl font-bold text-[#627d6a]">${product.price.toLocaleString()}</p>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>

            {/* Add to Cart Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="w-full bg-[#627d6a] text-white py-4 px-8 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 hover:bg-[#4a5d52] transition-colors"
            >
              <ShoppingCartIcon className="h-6 w-6" />
              <span>Add to Cart</span>
            </motion.button>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <TruckIcon className="h-8 w-8 text-[#627d6a] mx-auto mb-2" />
                <p className="text-sm text-gray-600">Free Shipping</p>
              </div>
              <div className="text-center">
                <ShieldCheckIcon className="h-8 w-8 text-[#627d6a] mx-auto mb-2" />
                <p className="text-sm text-gray-600">2-3 Year Warranty</p>
              </div>
              <div className="text-center">
                <CogIcon className="h-8 w-8 text-[#627d6a] mx-auto mb-2" />
                <p className="text-sm text-gray-600">Expert Support</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Information Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-[#627d6a] text-[#627d6a]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-8">
            {activeTab === 'description' && (
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckIcon className="h-5 w-5 text-[#627d6a] mt-1 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="border-b border-gray-200 pb-3">
                    <dt className="font-medium text-gray-900">{key}</dt>
                    <dd className="text-gray-600">{value}</dd>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
