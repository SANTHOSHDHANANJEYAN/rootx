'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingCartIcon, StarIcon } from '@heroicons/react/24/solid';
import { Product } from '@/lib/store';
import { useCartStore } from '@/lib/store';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative"
    >
      <div className="relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all duration-200 hover:shadow-lg hover:ring-slate-300">
        <div className="aspect-[4/3] overflow-hidden bg-slate-100">
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={300}
            className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/10"></div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200">
            <Link href={`/products/${product.id}`}>
              <span aria-hidden="true" className="absolute inset-0"></span>
              {product.name}
            </Link>
          </h3>

          <p className="mt-3 text-sm text-slate-600 line-clamp-2">
            {product.description}
          </p>

          <div className="mt-4 flex items-center">
            <div className="flex items-center gap-1">
              <StarIcon className="h-4 w-4 text-amber-400" />
              <span className="text-sm font-medium text-slate-900">4.8</span>
            </div>
            <span className="ml-2 text-sm text-slate-500">(128 reviews)</span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between p-6 pt-0">
          <p className="text-2xl font-bold text-slate-900">
            ${product.price.toLocaleString()}
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <ShoppingCartIcon className="h-4 w-4" />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
